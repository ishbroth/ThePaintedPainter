import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { supabaseAnonKey, supabaseUrl } from '../../lib/supabase';

// Opened from the email sent when a customer says a contract fell through. No login: the URL carries a signed, expiring token that the
// refund-review function verifies. Nothing changes until a button here is clicked.

const money = (cents: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);

interface Review {
  request: { id: string; status: string; reason: string; remarks: string | null; createdAt: string; depositCents: number; cashCents: number; creditUsedCents: number; offerBaseCents: number | null; ownerMessage: string | null };
  job: { customerName: string; customerEmail: string; projectLabel: string | null; guaranteedPrice: number | null; zipCode: string | null; scheduledDate: string | null; status: string } | null;
  painter: { companyName: string; ownerName: string; email: string; phone: string } | null;
  amounts: { refundCents: number; creditBackCents: number; creditCents: number; rebookCents: number };
}

export default function RefundReview() {
  const [params] = useSearchParams();
  const id = params.get('id');
  const exp = params.get('exp');
  const sig = params.get('sig');
  const intent = params.get('action'); // which button in the email was pressed

  const [data, setData] = useState<Review | null>(null);
  const [error, setError] = useState('');
  const [mode, setMode] = useState<'offer' | 'decline' | null>(intent === 'offer' || intent === 'decline' ? intent : null);
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState('');

  const endpoint = `${supabaseUrl}/functions/v1/refund-review`;
  const headers = { 'Content-Type': 'application/json', apikey: supabaseAnonKey, Authorization: `Bearer ${supabaseAnonKey}` };

  useEffect(() => {
    if (!id || !exp || !sig) {
      setError('This link is not valid.');
      return;
    }
    fetch(endpoint, { method: 'POST', headers, body: JSON.stringify({ id, exp, sig }) })
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || 'Could not load this request.');
        setData(json as Review);
      })
      .catch((e) => setError(e instanceof Error ? e.message : 'Could not load this request.'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, exp, sig]);

  const act = async (action: 'offer' | 'decline') => {
    setBusy(true);
    setError('');
    try {
      const res = await fetch(endpoint, { method: 'POST', headers, body: JSON.stringify({ id, exp, sig, action, message, ...(action === 'offer' && amount.trim() ? { amount } : {}) }) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'That did not work.');
      setDone(action === 'offer' ? 'Offer sent. The customer has been emailed the choice of a refund, Painter Credit, or re-booking.' : 'Declined. The customer has been told.');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'That did not work.');
    } finally {
      setBusy(false);
    }
  };

  const text: React.CSSProperties = { color: 'var(--text-secondary)' };
  const row = (k: string, v: string | null | undefined) => (v ? <p style={{ margin: '2px 0', color: 'var(--text-primary)' }}><span style={text}>{k}: </span>{v}</p> : null);
  const btn = (bg: string): React.CSSProperties => ({ padding: '12px 22px', borderRadius: 8, border: 'none', background: bg, color: '#fff', fontWeight: 700, cursor: busy ? 'not-allowed' : 'pointer' });

  return (
    <div className="max-w-xl mx-auto p-4 sm:p-6" style={{ minHeight: '60vh' }}>
      <h1 style={{ color: 'var(--text-primary)', fontSize: '1.5rem', fontWeight: 700, margin: '0 0 12px' }}>Refund request</h1>
      {error && <p style={{ color: 'var(--danger)' }}>{error}</p>}
      {!data && !error && <p style={text}>Loading…</p>}
      {done && <p style={{ color: 'var(--text-primary)' }}>{done}</p>}

      {data && !done && (
        <>
          {data.request.status !== 'requested' ? (
            <p style={text}>This request was already answered ({data.request.status}).</p>
          ) : (
            <>
              <h2 style={{ color: 'var(--text-primary)', fontWeight: 700, margin: '14px 0 4px' }}>What the customer said</h2>
              <p style={{ margin: '0 0 6px', color: 'var(--text-primary)' }}><strong>{data.request.reason}</strong></p>
              <p style={{ margin: 0, padding: '10px 12px', borderLeft: '3px solid var(--border-strong)', whiteSpace: 'pre-wrap', color: 'var(--text-primary)' }}>{data.request.remarks}</p>

              <h2 style={{ color: 'var(--text-primary)', fontWeight: 700, margin: '18px 0 4px' }}>The job</h2>
              {row('Customer', `${data.job?.customerName ?? ''} (${data.job?.customerEmail ?? ''})`)}
              {row('Project', data.job?.projectLabel)}
              {row('ZIP', data.job?.zipCode)}
              {row('Painter', data.painter ? `${data.painter.companyName}, ${data.painter.ownerName}, ${data.painter.email}, ${data.painter.phone}` : null)}
              {row('Job price', data.job?.guaranteedPrice != null ? money(data.job.guaranteedPrice * 100) : null)}
              {row('Scheduled', data.job?.scheduledDate)}
              {row('Job status', data.job?.status)}
              {row('Deposit', money(data.request.depositCents))}
              {row('Paid by card', money(data.request.cashCents))}
              {data.request.creditUsedCents > 0 && row('Paid with Painter Credit', money(data.request.creditUsedCents))}

              <h2 style={{ color: 'var(--text-primary)', fontWeight: 700, margin: '18px 0 4px' }}>If you offer, the customer can choose</h2>
              <p style={{ ...text, margin: '2px 0' }}>Refund to card (90%): {money(data.amounts.refundCents)}{data.amounts.creditBackCents > 0 ? `, plus ${money(data.amounts.creditBackCents)} back as credit` : ''}</p>
              <p style={{ ...text, margin: '2px 0' }}>Painter Credit (110%): {money(data.amounts.creditCents)}</p>
              <p style={{ ...text, margin: '2px 0' }}>Re-book (100% kept as credit): {money(data.amounts.rebookCents)}</p>

              {mode === null && (
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 18 }}>
                  <button style={btn('#16a34a')} onClick={() => setMode('offer')}>Offer a refund</button>
                  <button style={btn('#b91c1c')} onClick={() => setMode('decline')}>Decline</button>
                </div>
              )}

              {mode === 'offer' && (
                <div style={{ marginTop: 18 }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', fontWeight: 600, marginBottom: 6 }}>Amount to approve (leave empty for the whole {money(data.request.depositCents)} deposit)</label>
                  <input value={amount} onChange={(e) => setAmount(e.target.value)} inputMode="decimal" placeholder={String(data.request.depositCents / 100)} style={{ padding: 10, borderRadius: 8, border: '1px solid var(--border-strong)', background: 'transparent', color: 'var(--text-primary)', width: 160 }} />
                  <label style={{ display: 'block', color: 'var(--text-primary)', fontWeight: 600, margin: '12px 0 6px' }}>Note to the customer (optional)</label>
                  <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={3} maxLength={1000} style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid var(--border-strong)', background: 'transparent', color: 'var(--text-primary)', fontFamily: 'inherit' }} />
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 12 }}>
                    <button style={btn('#16a34a')} disabled={busy} onClick={() => act('offer')}>{busy ? 'Sending…' : 'Send the offer'}</button>
                    <button style={{ ...btn('transparent'), border: '1px solid var(--border-strong)', color: 'var(--text-secondary)' }} onClick={() => setMode(null)}>Back</button>
                  </div>
                </div>
              )}

              {mode === 'decline' && (
                <div style={{ marginTop: 18 }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', fontWeight: 600, marginBottom: 6 }}>Short reason for the customer (optional)</label>
                  <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={3} maxLength={1000} style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid var(--border-strong)', background: 'transparent', color: 'var(--text-primary)', fontFamily: 'inherit' }} />
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 12 }}>
                    <button style={btn('#b91c1c')} disabled={busy} onClick={() => act('decline')}>{busy ? 'Sending…' : 'Decline the request'}</button>
                    <button style={{ ...btn('transparent'), border: '1px solid var(--border-strong)', color: 'var(--text-secondary)' }} onClick={() => setMode(null)}>Back</button>
                  </div>
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}
