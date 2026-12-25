import { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { supabaseUrl, supabaseAnonKey } from '../lib/supabase';
import { startDepositCheckout, createDepositCheckout, DEPOSIT_ALREADY_MARKED_PAID } from '../lib/payments/stripe';
import CheckoutSheet from '../components/payments/CheckoutSheet';
import { goToCheckout, onResume } from '../lib/native';
import { addDaysIso, fmtDate, fmtRange, todayIso } from '../lib/dates';
import AddToCalendar from '../components/AddToCalendar';
import ContractWorkspace from '../components/contracts/ContractWorkspace';
import { confirmCustomerAccount } from '../lib/confirmCustomerAccount';

interface JobDetails {
  jobId: string;
  status: string;
  guaranteedPrice: number;
  depositAmount: number;
  depositStatus: string;
  /** Painter Credit used on this deposit, and what is left for the card, in cents. */
  creditCents?: number;
  payCents?: number;
  scheduledDate: string | null;
  scheduledEndDate: string | null;
  phaseLabel: string | null;
  dateState: 'awaiting_painter_dates' | 'painter_offered' | 'customer_countered' | 'agreed';
  availability: null | { mode: 'exact'; windows: { start: string; end: string }[]; note?: string } | { mode: 'flexible'; around: string; flexDays: number; note?: string };
  counter: null | { start: string; end: string; note?: string };
  estimatedDays: number | null;
  customerTiming: string;
  /** The account they asked for when claiming the price still needs confirming before the deposit. */
  needsAccount?: boolean;
  accountReady?: boolean;
  accountEmail?: string | null;
  /** Where the contract stands: the deposit can only be paid once a version is accepted and nothing newer waits for an answer. */
  contract?: { ok: boolean; pending: boolean; accepted: boolean; reason?: string };
  // Contact details arrive only after the deposit is paid.
  painter: { companyName: string; ownerName?: string; email?: string; phone?: string } | null;
}

const dollarsAndCents = (cents: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);

/** What the customer is told before paying, so nothing about a refund comes as a surprise afterwards. */
const REFUND_TERMS =
  'If your contract with the painter falls through, you can ask for your deposit back. If it is approved, you choose: a refund to your card of 90% of the deposit, Painter Credit worth 110% of the deposit (used toward your deposits on later jobs until it is used up), or re-book the same job at the same price.';

const currency = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(n);

const card: React.CSSProperties = { background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 20, margin: '16px 0' };
const input: React.CSSProperties = { padding: '10px 12px', borderRadius: 8, border: '1px solid var(--input-border)', background: 'var(--bg-page)', color: 'var(--text-primary)', width: '100%' };
const label: React.CSSProperties = { display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 4 };
const primaryBtn: React.CSSProperties = { padding: '12px 24px', background: 'var(--accent-blue)', color: 'var(--accent-blue-ink)', border: 'none', borderRadius: 10, fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer' };
const secondaryBtn: React.CSSProperties = { padding: '12px 20px', background: 'transparent', color: 'var(--text-primary)', border: '1px solid var(--border-strong)', borderRadius: 10, fontWeight: 600, fontSize: '0.95rem', cursor: 'pointer' };

const ConfirmJob = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const paymentStatus = searchParams.get('payment');

  const [job, setJob] = useState<JobDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  // the in-app payment sheet (Stripe's embedded checkout) while it is up, and whether a payment just went through and the booking is being confirmed
  const [sheet, setSheet] = useState<{ clientSecret: string; publishableKey: string } | null>(null);
  const [justPaid, setJustPaid] = useState(false);

  // what they typed over the account email, a new password if any, and the address a link went to
  const [accountEmail, setAccountEmail] = useState<string | null>(null);
  const [newPassword, setNewPassword] = useState('');
  const [linkSentTo, setLinkSentTo] = useState('');
  const [windowIndex, setWindowIndex] = useState(0);
  const [startDate, setStartDate] = useState('');
  const [suggesting, setSuggesting] = useState(false);
  const [counterStart, setCounterStart] = useState('');
  const [counterEnd, setCounterEnd] = useState('');
  const [counterNote, setCounterNote] = useState('');

  const load = useCallback(async () => {
    if (!token) {
      setError('Missing confirmation link. Please use the link from your email.');
      setLoading(false);
      return null;
    }
    try {
      const res = await fetch(`${supabaseUrl}/functions/v1/get-job-by-token?token=${encodeURIComponent(token)}`, {
        headers: { Authorization: `Bearer ${supabaseAnonKey}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load job details');
      setJob(data);
      return data as JobDetails;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load job details');
      return null;
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => { load(); }, [load]);
  // back from paying in the browser sheet (the app): show the booking as it now stands
  useEffect(() => onResume(() => { void load(); }), [load]);

  // Back from Stripe: the webhook confirms the job a moment after the redirect, so poll briefly.
  useEffect(() => {
    if ((paymentStatus !== 'success' && !justPaid) || !job || job.depositStatus === 'paid') return;
    let tries = 0;
    const id = setInterval(async () => {
      tries++;
      const j = await load();
      if (j?.depositStatus === 'paid' || tries >= 12) clearInterval(id);
    }, 2500);
    return () => clearInterval(id);
  }, [paymentStatus, justPaid, job?.depositStatus, load]); // eslint-disable-line react-hooks/exhaustive-deps

  const act = async (body: Record<string, unknown>) => {
    setBusy(true);
    setError('');
    try {
      const res = await fetch(`${supabaseUrl}/functions/v1/customer-dates`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: supabaseAnonKey, Authorization: `Bearer ${supabaseAnonKey}` },
        body: JSON.stringify({ token, ...body }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Something went wrong.');
      setSuggesting(false);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setBusy(false);
    }
  };

  const confirmAccount = async () => {
    setBusy(true);
    setError('');
    setLinkSentTo('');
    const { error: problem, sentTo } = await confirmCustomerAccount({ jobToken: token, email: accountEmail ?? undefined, password: newPassword || undefined });
    if (problem) setError(problem);
    else if (sentTo) setLinkSentTo(sentTo);
    else await load();
    setBusy(false);
  };

  const handleConfirmAndPay = async () => {
    if (!token) return;
    setBusy(true);
    setError('');
    try {
      const checkout = await startDepositCheckout(token);
      if (!checkout) {
        setError('We couldn\'t start checkout. Please try again in a moment.');
        return;
      }
      if (checkout.kind === 'paid') {
        await load();
        return;
      }
      if (checkout.kind === 'embedded') {
        setSheet({ clientSecret: checkout.clientSecret, publishableKey: checkout.publishableKey });
        return;
      }
      await goToCheckout(checkout.url);
    } catch {
      setError('Something went wrong starting checkout. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <div className="confirm-job-page" style={{ padding: 40 }}><p>Loading job details…</p></div>;

  if (error && !job) {
    return (
      <div className="confirm-job-page" style={{ padding: 40 }}>
        <h1>Confirm Your Job</h1>
        <p style={{ color: 'var(--danger)' }}>{error}</p>
      </div>
    );
  }
  if (!job) return null;

  const paid = job.depositStatus === 'paid' || job.status === 'confirmed' || job.status === 'completed';
  const today = todayIso();
  const avail = job.availability;
  const estimate = job.estimatedDays ? `about ${job.estimatedDays} working day${job.estimatedDays === 1 ? '' : 's'}` : null;

  return (
    <div className="confirm-job-page" style={{ maxWidth: 580, margin: '0 auto', padding: '40px 20px' }}>
      <h1>{paid ? 'Your project is confirmed' : 'Confirm your dates'}</h1>

      {paymentStatus === 'cancelled' && !paid && <p style={{ color: 'var(--accent)' }}>Payment was cancelled. You can try again below.</p>}
      {(paymentStatus === 'success' || justPaid) && !paid && <p style={{ color: 'var(--text-secondary)' }}>Payment received. Confirming your booking…</p>}

      {/* ---------- PAID ---------- */}
      {paid && (
        <>
          <p style={{ color: 'var(--success)' }}>Deposit received. {job.painter?.companyName} has your details and will be in touch.</p>
          <div style={card}>
            <h2 style={{ marginTop: 0 }}>{job.painter?.companyName}</h2>
            {job.painter?.ownerName && <p style={{ margin: '0 0 6px' }}>{job.painter.ownerName}</p>}
            {job.painter?.email && (
              <p style={{ margin: 0 }}>
                Email: <a href={`mailto:${job.painter.email}`}>{job.painter.email}</a><br />
                Phone: <a href={`tel:${job.painter.phone}`}>{job.painter.phone}</a>
              </p>
            )}
          </div>
          {job.scheduledDate && (
            <>
              <p>Work happens: <strong>{fmtRange(job.scheduledDate, job.scheduledEndDate)}</strong></p>
              <AddToCalendar event={{ uid: job.jobId, title: `Painting project${job.painter ? ` — ${job.painter.companyName}` : ''}`, date: job.scheduledDate, endDate: job.scheduledEndDate }} />
            </>
          )}
          <p style={{ marginTop: 12, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Remaining balance: {currency(job.guaranteedPrice - job.depositAmount)}, paid directly to your painter.
          </p>
          {token && (
            <>
              <h2 style={{ marginTop: 28 }}>Your contract</h2>
              <ContractWorkspace auth={{ kind: 'token', token }} compact onChange={load} />
            </>
          )}
        </>
      )}

      {/* ---------- NOT PAID YET ---------- */}
      {!paid && (
        <>
          <div style={card}>
            <h2 style={{ marginTop: 0 }}>{job.painter?.companyName}</h2>
            <p style={{ margin: '0 0 4px' }}>Job price: <strong>{currency(job.guaranteedPrice)}</strong> · Deposit due: <strong>{currency(job.depositAmount)}</strong></p>
            {(job.creditCents ?? 0) > 0 && (
              <p style={{ margin: '0 0 4px', color: 'var(--success)' }}>
                Painter Credit: −{dollarsAndCents(job.creditCents ?? 0)} · You pay: <strong>{dollarsAndCents(job.payCents ?? 0)}</strong>
              </p>
            )}
            <p style={{ margin: '0 0 4px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Your timing: {job.customerTiming}{estimate ? ` · Expected time on site: ${estimate}` : ''}
            </p>
          </div>

          {job.needsAccount && (
            <div style={card}>
              <p style={{ margin: '0 0 10px', fontWeight: 700 }}>Hold on, we need to confirm your account first. This is necessary to keep track of the project's schedule on both ends and ensure completion of the job!</p>
              {job.accountReady ? (
                <>
                  <label style={label}>Email</label>
                  <input type="email" style={input} value={accountEmail ?? job.accountEmail ?? ''} onChange={(e) => setAccountEmail(e.target.value)} autoComplete="email" />
                  <label style={{ ...label, marginTop: 8 }}>Password</label>
                  <input type="password" style={input} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="•••••••• (the one you chose)" autoComplete="new-password" />
                  <p style={{ margin: '4px 0 10px', color: 'var(--text-faint)', fontSize: '0.8rem' }}>Leave it blank to keep your password, or type a new one.</p>
                  <button style={{ ...primaryBtn, opacity: busy ? 0.6 : 1 }} disabled={busy} onClick={confirmAccount}>Confirm my account</button>
                  {linkSentTo && <p style={{ margin: '10px 0 0', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>We sent a link to {linkSentTo}. Press it to finish, then come back here to pay.</p>}
                </>
              ) : (
                <Link to="/auth/customer-sign-up" style={{ color: 'var(--accent-blue)', fontWeight: 700 }}>Create your account with this email</Link>
              )}
            </div>
          )}

          {job.dateState === 'awaiting_painter_dates' && (
            <div style={card}>
              <p style={{ margin: 0 }}>Your painter is choosing when they can start. We'll email you the moment their dates are in.</p>
            </div>
          )}

          {job.dateState === 'customer_countered' && job.counter && (
            <div style={card}>
              <p style={{ margin: '0 0 6px', fontWeight: 700 }}>Waiting on your painter</p>
              <p style={{ margin: 0 }}>You suggested {fmtRange(job.counter.start, job.counter.end)}. We've asked your painter to accept or offer other dates, and we'll email you.</p>
            </div>
          )}

          {(job.dateState === 'painter_offered' || job.dateState === 'agreed') && avail && (
            <div style={card}>
              {job.dateState === 'agreed' && job.scheduledDate ? (
                <>
                  <p style={{ margin: '0 0 6px', fontWeight: 700 }}>Your dates</p>
                  <p style={{ margin: '0 0 12px', fontSize: '1.1rem' }}>{fmtRange(job.scheduledDate, job.scheduledEndDate)}</p>
                </>
              ) : (
                <>
                  <p style={{ margin: '0 0 8px', fontWeight: 700 }}>
                    {avail.mode === 'exact' ? 'Your painter is available:' : 'Your painter is flexible — pick your start date'}
                  </p>
                  {avail.note && <p style={{ margin: '0 0 10px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>“{avail.note}”</p>}

                  {avail.mode === 'exact' ? (
                    <>
                      {avail.windows.map((w, i) => (
                        <label key={i} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '8px 0' }}>
                          <input type="radio" name="window" checked={windowIndex === i} onChange={() => setWindowIndex(i)} />
                          <span>{fmtRange(w.start, w.end)}</span>
                        </label>
                      ))}
                      <button style={{ ...primaryBtn, marginTop: 8, opacity: busy ? 0.6 : 1 }} disabled={busy} onClick={() => act({ action: 'accept', windowIndex })}>
                        Use these dates
                      </button>
                    </>
                  ) : (
                    <>
                      <p style={{ margin: '0 0 8px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        They can start any day from {fmtDate(addDaysIso(avail.around, -avail.flexDays) < today ? today : addDaysIso(avail.around, -avail.flexDays))} to {fmtDate(addDaysIso(avail.around, avail.flexDays))}
                        {estimate ? `; the job takes ${estimate}` : ''}.
                      </p>
                      <label style={label}>Your start date</label>
                      <input
                        type="date"
                        style={input}
                        value={startDate}
                        min={addDaysIso(avail.around, -avail.flexDays) < today ? today : addDaysIso(avail.around, -avail.flexDays)}
                        max={addDaysIso(avail.around, avail.flexDays)}
                        onChange={(e) => setStartDate(e.target.value)}
                      />
                      <button style={{ ...primaryBtn, marginTop: 10, opacity: busy || !startDate ? 0.6 : 1 }} disabled={busy || !startDate} onClick={() => act({ action: 'choose', startDate })}>
                        Use this start date
                      </button>
                    </>
                  )}
                </>
              )}

              {!suggesting && (
                <button style={{ ...secondaryBtn, marginTop: 10 }} onClick={() => setSuggesting(true)}>
                  {job.dateState === 'agreed' ? 'Change my dates' : 'None of these work — suggest other dates'}
                </button>
              )}

              {suggesting && (
                <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--border)' }}>
                  <p style={{ margin: '0 0 8px', fontWeight: 600 }}>Suggest a timeframe</p>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                    <div>
                      <label style={label}>From</label>
                      <input type="date" min={today} style={input} value={counterStart} onChange={(e) => { setCounterStart(e.target.value); if (counterEnd && counterEnd < e.target.value) setCounterEnd(e.target.value); }} />
                    </div>
                    <div>
                      <label style={label}>To</label>
                      <input type="date" min={counterStart || today} style={input} value={counterEnd} onChange={(e) => setCounterEnd(e.target.value)} />
                    </div>
                  </div>
                  <textarea rows={2} style={{ ...input, marginTop: 8 }} maxLength={500} placeholder="Anything your painter should know? (optional)" value={counterNote} onChange={(e) => setCounterNote(e.target.value)} />
                  <div style={{ display: 'flex', gap: 10, marginTop: 10, flexWrap: 'wrap' }}>
                    <button style={{ ...primaryBtn, opacity: busy || !counterStart || !counterEnd ? 0.6 : 1 }} disabled={busy || !counterStart || !counterEnd} onClick={() => act({ action: 'counter', start: counterStart, end: counterEnd, note: counterNote })}>
                      Send to my painter
                    </button>
                    <button style={secondaryBtn} onClick={() => setSuggesting(false)}>Cancel</button>
                  </div>
                  <p style={{ margin: '8px 0 0', color: 'var(--text-faint)', fontSize: '0.8rem' }}>Your painter will be emailed to accept or offer other dates. We'll email you either way.</p>
                </div>
              )}
            </div>
          )}

          {job.dateState === 'agreed' && token && (
            <>
              <h2 style={{ marginTop: 24 }}>Your contract</h2>
              <p style={{ margin: '0 0 10px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                Your agreement is with {job.painter?.companyName ?? 'your painter'}, who is responsible for the work. Read it and accept it below, then pay your deposit to lock everything in.
              </p>
              <ContractWorkspace auth={{ kind: 'token', token }} compact onChange={load} />
              <div style={card}>
                <button style={{ ...primaryBtn, opacity: busy || !job.contract?.ok || job.needsAccount ? 0.6 : 1 }} disabled={busy || !job.contract?.ok || job.needsAccount} onClick={handleConfirmAndPay}>
                  {busy ? 'Starting checkout…' : job.payCents === 0 && (job.creditCents ?? 0) > 0 ? 'Confirm & use my Painter Credit' : `Confirm & pay ${(job.creditCents ?? 0) > 0 ? dollarsAndCents(job.payCents ?? 0) : currency(job.depositAmount)} deposit`}
                </button>
                <p style={{ margin: '10px 0 0', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{REFUND_TERMS}</p>
                {job.needsAccount && <p style={{ margin: '8px 0 0', color: 'var(--text-faint)', fontSize: '0.85rem' }}>Confirm your account above to continue to the deposit.</p>}
                {!job.contract?.ok && (
                  <p style={{ margin: '8px 0 0', color: 'var(--text-faint)', fontSize: '0.85rem' }}>{job.contract?.reason ?? 'Accept your contract above to continue to the deposit.'}</p>
                )}
              </div>
            </>
          )}

          {error && <p style={{ color: 'var(--danger)' }}>{error}</p>}
        </>
      )}

      {/* the payment slides up from the bottom, inside the app; it falls back to Stripe's own page if the form can't load */}
      {sheet && token && (
        <CheckoutSheet
          clientSecret={sheet.clientSecret}
          publishableKey={sheet.publishableKey}
          amountLabel={(job.creditCents ?? 0) > 0 ? dollarsAndCents(job.payCents ?? 0) : currency(job.depositAmount)}
          note={REFUND_TERMS}
          onComplete={() => { setSheet(null); setJustPaid(true); }}
          onClose={() => { setSheet(null); void load(); }}
          onFallback={async () => {
            setSheet(null);
            const url = await createDepositCheckout(token);
            if (url === DEPOSIT_ALREADY_MARKED_PAID) await load();
            else if (url) await goToCheckout(url);
          }}
        />
      )}
    </div>
  );
};

export default ConfirmJob;
