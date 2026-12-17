import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { supabaseAnonKey, supabaseUrl } from '../lib/supabase';

const money = (cents: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
const day = (iso: string | null) => (iso ? new Date(iso).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : '');

type Choice = 'refund' | 'credit' | 'rebook';

interface Offer {
  status: string;
  answered: boolean;
  expired: boolean;
  companyName: string | null;
  expiresAt: string | null;
  ownerMessage: string | null;
  approvedCents: number;
  /** Credit and re-booking are held on an account; a job without one is offered the card refund only. */
  accountOptions: boolean;
  refund: { available: boolean; cardCents: number; creditBackCents: number };
  credit: { creditCents: number };
  rebook: { creditCents: number };
}

/**
 * The page behind the three buttons in the "your request was approved" email. Each button opens it with that choice picked; one confirming click
 * carries it out (so an email scanner opening the link cannot settle anything). It can only be answered once.
 */
export default function RefundOptions() {
  const [params] = useSearchParams();
  const token = params.get('token');
  const preselected = params.get('choice') as Choice | null;
  const [offer, setOffer] = useState<Offer | null>(null);
  const [choice, setChoice] = useState<Choice | null>(preselected && ['refund', 'credit', 'rebook'].includes(preselected) ? preselected : null);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState<{ choice: Choice; refundCents?: number; creditCents?: number; creditBackCents?: number; resumeUrl?: string; expiresAt?: string } | null>(null);

  const call = async (body: Record<string, unknown>) => {
    const res = await fetch(`${supabaseUrl}/functions/v1/refund-options`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: supabaseAnonKey, Authorization: `Bearer ${supabaseAnonKey}` },
      body: JSON.stringify({ token, ...body }),
    });
    return { ok: res.ok, json: (await res.json().catch(() => ({}))) as Record<string, unknown> };
  };

  useEffect(() => {
    if (!token) {
      setMessage('This link is not valid.');
      return;
    }
    call({}).then(({ ok, json }) => {
      if (!ok) return setMessage(String(json.error ?? 'This link is not valid.'));
      setOffer(json as unknown as Offer);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const confirm = async () => {
    if (!choice) return;
    setBusy(true);
    setError('');
    const { ok, json } = await call({ choice });
    setBusy(false);
    if (!ok) {
      setError(String(json.error ?? 'We could not complete that. Please try again.'));
      if (json.code === 'already_answered' || json.code === 'expired') setOffer((o) => (o ? { ...o, answered: json.code === 'already_answered', expired: json.code === 'expired' } : o));
      return;
    }
    setDone(json as unknown as typeof done);
  };

  const text: React.CSSProperties = { color: 'var(--text-secondary)' };
  const heading: React.CSSProperties = { color: 'var(--text-primary)', fontSize: '1.5rem', fontWeight: 700, margin: '0 0 12px' };
  const option = (id: Choice): React.CSSProperties => ({
    display: 'block', width: '100%', textAlign: 'left', padding: 14, marginBottom: 10, borderRadius: 10, cursor: 'pointer', fontFamily: 'inherit',
    border: `2px solid ${choice === id ? 'var(--accent)' : 'var(--border)'}`, background: 'var(--bg-surface)', color: 'var(--text-primary)',
  });

  return (
    <div className="max-w-xl mx-auto p-4 sm:p-6" style={{ minHeight: '60vh' }}>
      <h1 style={heading}>Your deposit</h1>
      {!offer && !message && <p style={text}>Loading…</p>}
      {message && <p style={text}>{message}</p>}

      {offer && done && (
        <>
          {done.choice === 'refund' && (
            <p style={{ color: 'var(--text-primary)' }}>
              Your refund of <strong>{money(done.refundCents ?? 0)}</strong> is on its way to your card (usually 5 to 10 business days).
              {(done.creditBackCents ?? 0) > 0 && <> The {money(done.creditBackCents ?? 0)} of your deposit that was Painter Credit is back on your account.</>}
            </p>
          )}
          {done.choice === 'credit' && (
            <p style={{ color: 'var(--text-primary)' }}><strong>{money(done.creditCents ?? 0)}</strong> of Painter Credit is on your account. It is applied to your deposits automatically, job after job, until it is used up.</p>
          )}
          {done.choice === 'rebook' && (
            <>
              <p style={{ color: 'var(--text-primary)' }}>
                Your job is open to new painters at the same price until {day(done.expiresAt ?? null)}. Your <strong>{money(done.creditCents ?? 0)}</strong> deposit is kept and will be applied in full to your next painter.
              </p>
              {done.resumeUrl && (
                <a href={done.resumeUrl} style={{ display: 'inline-block', padding: '12px 22px', borderRadius: 8, background: 'var(--accent-blue, #2563eb)', color: '#fff', fontWeight: 700, textDecoration: 'none' }}>
                  Choose a new painter
                </a>
              )}
            </>
          )}
          <p style={{ ...text, marginTop: 16 }}>A confirmation is on its way to your email.</p>
        </>
      )}

      {offer && !done && (offer.answered || offer.expired) && (
        <p style={text}>{offer.answered ? 'This offer has already been answered.' : 'This offer has expired. Reply to our email if you would like us to take another look.'}</p>
      )}

      {offer && !done && !offer.answered && !offer.expired && (
        <>
          <p style={text}>
            We are sorry the job{offer.companyName ? ` with ${offer.companyName}` : ''} did not work out. Based on a deposit of <strong>{money(offer.approvedCents)}</strong>, choose how you would like it settled. You can choose once.
          </p>
          {offer.ownerMessage && <p style={{ ...text, padding: '10px 12px', borderLeft: '3px solid var(--border-strong)', whiteSpace: 'pre-wrap' }}>{offer.ownerMessage}</p>}

          {offer.accountOptions && (<>
          <button type="button" style={option('rebook')} onClick={() => setChoice('rebook')}>
            <strong>Re-book: same job, same price</strong>
            <span style={{ display: 'block', ...text, fontSize: '0.9rem', marginTop: 4 }}>
              We keep your {money(offer.rebook.creditCents)} deposit and apply all of it to your next painter. You go straight to a new list of painters (without the one that did not work out), no questions to answer again. Your price is good until {day(offer.expiresAt)}.
            </span>
          </button>
          <button type="button" style={option('credit')} onClick={() => setChoice('credit')}>
            <strong>Painter Credit: {money(offer.credit.creditCents)} (110%)</strong>
            <span style={{ display: 'block', ...text, fontSize: '0.9rem', marginTop: 4 }}>
              Credit on your account, used toward the deposits of your next jobs, as priced by our estimator, until it is used up. It cannot be turned into cash later.
            </span>
          </button>
          </>)}
          {offer.refund.available && (
            <button type="button" style={option('refund')} onClick={() => setChoice('refund')}>
              <strong>Refund to my card: {money(offer.refund.cardCents)} (90%)</strong>
              <span style={{ display: 'block', ...text, fontSize: '0.9rem', marginTop: 4 }}>
                Goes back to the card you paid with, usually within 5 to 10 business days.
                {offer.refund.creditBackCents > 0 && <> The {money(offer.refund.creditBackCents)} of your deposit that was Painter Credit comes back as credit.</>}
              </span>
            </button>
          )}

          {error && <p style={{ color: 'var(--danger)' }}>{error}</p>}
          <button
            type="button"
            onClick={confirm}
            disabled={!choice || busy}
            style={{ marginTop: 6, padding: '12px 22px', borderRadius: 8, border: 'none', background: choice ? 'var(--accent-blue, #2563eb)' : 'var(--border-strong)', color: '#fff', fontWeight: 700, cursor: !choice || busy ? 'not-allowed' : 'pointer' }}
          >
            {busy ? 'Working…' : choice === 'refund' ? 'Confirm: refund to my card' : choice === 'credit' ? 'Confirm: Painter Credit' : choice === 'rebook' ? 'Confirm: re-book my job' : 'Choose one above'}
          </button>
          <p style={{ ...text, fontSize: '0.8rem', marginTop: 10 }}>Good until {day(offer.expiresAt)}. Once you confirm, it cannot be changed.</p>
        </>
      )}
      <p style={{ marginTop: 20 }}><Link to="/" style={{ color: 'var(--accent-blue)' }}>Back to The Painted Painter</Link></p>
    </div>
  );
}
