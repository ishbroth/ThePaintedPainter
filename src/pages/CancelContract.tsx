import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { supabaseAnonKey, supabaseUrl } from '../lib/supabase';

const money = (cents: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);

interface Reason { id: string; label: string }

/**
 * "Contract cancelled?" from the customer's emails and dashboard: a popup where they say what happened. It goes to the owner, who decides;
 * nothing is refunded from here. Separate from leaving a review (that stays open to them either way).
 */
export default function CancelContract() {
  const [params] = useSearchParams();
  const token = params.get('token');
  const [state, setState] = useState<'loading' | 'ready' | 'blocked' | 'sent'>('loading');
  const [message, setMessage] = useState('');
  const [company, setCompany] = useState<string | null>(null);
  const [deposit, setDeposit] = useState(0);
  const [reasons, setReasons] = useState<Reason[]>([]);
  const [reason, setReason] = useState('');
  const [remarks, setRemarks] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const call = async (body: Record<string, unknown>) => {
    const res = await fetch(`${supabaseUrl}/functions/v1/request-refund`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: supabaseAnonKey, Authorization: `Bearer ${supabaseAnonKey}` },
      body: JSON.stringify({ token, ...body }),
    });
    return { ok: res.ok, json: (await res.json().catch(() => ({}))) as Record<string, unknown> };
  };

  useEffect(() => {
    if (!token) {
      setMessage('This link is not valid.');
      setState('blocked');
      return;
    }
    call({ preview: true }).then(({ ok, json }) => {
      if (!ok) {
        setMessage(String(json.error ?? 'This link is not valid.'));
        setState('blocked');
        return;
      }
      setCompany((json.companyName as string) ?? null);
      setDeposit(Number(json.depositCents) || 0);
      setReasons((json.reasons as Reason[]) ?? []);
      const blocked = json.blocked as { message: string } | null;
      if (blocked) {
        setMessage(blocked.message);
        setState('blocked');
      } else {
        setState('ready');
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const send = async () => {
    setError('');
    if (!reason) return setError('Please choose what happened.');
    if (remarks.trim().length < 5) return setError('Please tell us a little about what happened.');
    setBusy(true);
    const { ok, json } = await call({ reason, remarks });
    setBusy(false);
    if (!ok) {
      setError(String(json.error ?? 'We could not send that. Please try again.'));
      if (json.code === 'already_requested' || json.code === 'already_resolved' || json.code === 'declined') {
        setMessage(String(json.error));
        setState('blocked');
      }
      return;
    }
    setState('sent');
  };

  const text: React.CSSProperties = { color: 'var(--text-secondary)' };
  const card: React.CSSProperties = {
    maxWidth: 560, margin: '24px auto', padding: 24, borderRadius: 14, background: 'var(--bg-surface)', border: '1px solid var(--border-strong)',
    boxShadow: '0 20px 50px rgba(0,0,0,0.35)',
  };

  return (
    <div style={{ minHeight: '70vh', padding: '8px 14px 40px', background: 'rgba(0,0,0,0.25)' }}>
      <div style={card} role="dialog" aria-modal="true" aria-label="Contract cancelled?">
        <h1 style={{ color: 'var(--text-primary)', fontSize: '1.4rem', fontWeight: 700, margin: '0 0 6px' }}>Contract cancelled?</h1>
        {state === 'loading' && <p style={text}>Loading…</p>}
        {state === 'blocked' && <p style={text}>{message}</p>}
        {state === 'sent' && (
          <>
            <p style={{ color: 'var(--text-primary)' }}>Thank you. We have your request and will look at it. You will get an email as soon as we have an answer.</p>
            <p style={text}>You can still leave a review for your painter. That is separate from this request.</p>
          </>
        )}
        {state === 'ready' && (
          <>
            <p style={text}>
              Tell us what happened with your job{company ? ` with ${company}` : ''}{deposit ? ` (deposit ${money(deposit)})` : ''}. We will look at it and email you.
            </p>
            <fieldset style={{ border: 'none', padding: 0, margin: '14px 0' }}>
              <legend style={{ color: 'var(--text-primary)', fontWeight: 600, marginBottom: 8 }}>What happened?</legend>
              {reasons.map((r) => (
                <label key={r.id} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: '9px 10px', marginBottom: 6, borderRadius: 8, cursor: 'pointer', border: `1px solid ${reason === r.id ? 'var(--accent)' : 'var(--border)'}`, color: 'var(--text-primary)' }}>
                  <input type="radio" name="reason" value={r.id} checked={reason === r.id} onChange={() => setReason(r.id)} style={{ marginTop: 4 }} />
                  <span>{r.label}</span>
                </label>
              ))}
            </fieldset>
            <label style={{ display: 'block', color: 'var(--text-primary)', fontWeight: 600, marginBottom: 6 }} htmlFor="remarks">Remarks</label>
            <textarea
              id="remarks"
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              rows={5}
              maxLength={2000}
              placeholder="Describe what happened with the job."
              style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid var(--border-strong)', background: 'var(--bg-primary, transparent)', color: 'var(--text-primary)', fontFamily: 'inherit' }}
            />
            <p style={{ ...text, fontSize: '0.8rem', margin: '10px 0 0' }}>
              If your request is approved you choose how to settle it: a refund of 90% of your deposit to your card, Painter Credit worth 110% of your deposit, or re-booking the same job at the same price.
            </p>
            {error && <p style={{ color: 'var(--danger)', margin: '10px 0 0' }}>{error}</p>}
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 16 }}>
              <button
                onClick={send}
                disabled={busy}
                style={{ padding: '12px 22px', borderRadius: 8, border: 'none', background: 'var(--accent-blue, #2563eb)', color: '#fff', fontWeight: 700, cursor: busy ? 'not-allowed' : 'pointer' }}
              >
                {busy ? 'Sending…' : 'Send'}
              </button>
              <Link to="/customer/dashboard" style={{ padding: '12px 22px', borderRadius: 8, border: '1px solid var(--border-strong)', color: 'var(--text-secondary)', fontWeight: 600, textDecoration: 'none' }}>
                Close
              </Link>
            </div>
          </>
        )}
        <p style={{ marginTop: 20, marginBottom: 0 }}><Link to="/" style={{ color: 'var(--accent-blue)' }}>Back to The Painted Painter</Link></p>
      </div>
    </div>
  );
}
