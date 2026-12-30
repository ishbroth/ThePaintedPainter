import { Fragment, useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { useLocation, Navigate, useNavigate } from 'react-router-dom';
import type { EstimatorContext, EstimateBreakdown } from '../lib/types';
import type { Assumption } from '../lib/chatEstimator/defaultAssumptions';
import type { MatchedSituation } from '../lib/pricing/situations';
import { fetchPainterResults, type PainterResult, type PainterResults } from '../lib/realPainterMatcher';
import { estimateDayRange } from '../lib/duration';
import PainterResultCard from '../components/results/PainterResultCard';
import PriceBreakdown from '../components/results/PriceBreakdown';
import TimingCalendar from '../components/results/TimingCalendar';
import { baseFromResult, buildPriceEditor } from '../lib/priceEditing';
import { buildResponseSummary, timelineLabel } from '../lib/chatEstimator/responseSummary';
import { supabase } from '../lib/supabase';
import AddressField from '../components/AddressField';
import { useAuth } from '../lib/auth';
import { hapticMedium } from '../lib/haptics';
import { QUOTE_RESULT_KEY, QUOTE_EXPIRES_KEY, CLAIMED_KEY, PRICE_HOLD_MINUTES, clearEstimatorSession } from '../lib/chatEstimator/persistence';
import { deleteAccountChatState } from '../lib/chatEstimator/accountPersistence';
import { formatPhone } from '../lib/formatPhone';

interface LocationState {
  estimate: EstimateBreakdown;
  ctx: EstimatorContext;
  assumptions: Assumption[];
  matchedSituations: MatchedSituation[];
  transcript: string;
  /** Everything the customer typed, in order (sent to painters with the job). */
  userMessages?: string[];
  loyaltyDiscountPercent?: number;
  expiresAt?: number;
  /** Set when reloaded from a "your painter declined" email: ties claims to that 72-hour window. */
  resumeToken?: string;
}

/** Falls back to the persisted quote if location.state is missing — e.g. a
 * back/forward navigation or reload dropped the in-memory router state. */
function loadState(locationState: LocationState | null): LocationState | null {
  if (locationState) return locationState;
  try {
    const saved = sessionStorage.getItem(QUOTE_RESULT_KEY);
    if (saved) return JSON.parse(saved) as LocationState;
  } catch {
    // Corrupt/unavailable storage — fall through to null (redirects home).
  }
  return null;
}

const currency = (n: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(n);

/** "Nov 3 – Nov 7", "Flexible", "As soon as possible"... for the line under the price. */
function timingSummary(ctx: EstimatorContext): string {
  const fmt = (iso: string) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  if (ctx.startDate) {
    const span = ctx.endDate && ctx.endDate !== ctx.startDate ? `${fmt(ctx.startDate)} – ${fmt(ctx.endDate)}` : `starting ${fmt(ctx.startDate)}`;
    return ctx.datesFlexible ? `flexible, around ${span}` : span;
  }
  if (ctx.datesFlexible) return 'dates are flexible';
  return timelineLabel(ctx.timeline);
}

const QuoteResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user: authUser } = useAuth();
  const state = loadState(location.state as LocationState | null);
  const [breakdownOpen, setBreakdownOpen] = useState(false);

  // Price editing: rooms and main items the customer takes off (and adds back) after seeing the price.
  const [edits, setEdits] = useState<{ rooms: string[]; items: string[]; fields: Partial<EstimatorContext> }>({
    rooms: state?.ctx.excludedRooms ?? [],
    items: state?.ctx.excludedItems ?? [],
    fields: {},
  });
  const editBase = useMemo(
    () => (state && state.transcript ? baseFromResult({ ctx: state.ctx, transcript: state.transcript, loyaltyDiscountPercent: state.loyaltyDiscountPercent }) : null),
    // the saved price never changes underneath the editor; edits are tracked separately
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state?.transcript],
  );
  const view = useMemo(() => (editBase ? buildPriceEditor(editBase, edits.rooms, edits.items, edits.fields) : null), [editBase, edits]);
  // Older saved prices don't carry the wording they were built from, so they show as before and can't be edited.
  const shownView = useMemo(
    () =>
      view ??
      (state
        ? {
            current: { estimate: state.estimate, ctx: state.ctx, assumptions: state.assumptions, matchedSituations: state.matchedSituations ?? [], summary: '' },
            originalTotal: state.estimate.total,
            rows: [],
            rooms: [],
            canRemoveMore: false,
          }
        : null),
    [view, state],
  );
  const liveEstimate: EstimateBreakdown | undefined = view?.current.estimate ?? state?.estimate;
  const liveCtx: EstimatorContext | undefined = view?.current.ctx ?? state?.ctx;
  const edited = edits.rooms.length > 0 || edits.items.length > 0 || Object.keys(edits.fields).length > 0;

  // Reuse the persisted expiry rather than resetting the clock on every
  // mount — otherwise a back/forward navigation back to this page would
  // quietly grant a fresh 45 minutes instead of counting down the real hold.
  const expiresAtRef = useRef<number>((() => {
    if (state?.expiresAt) return state.expiresAt;
    try {
      const saved = sessionStorage.getItem(QUOTE_EXPIRES_KEY);
      const n = saved ? parseInt(saved, 10) : NaN;
      if (isFinite(n) && n > Date.now()) return n;
    } catch {
      // ignore
    }
    return Date.now() + PRICE_HOLD_MINUTES * 60 * 1000;
  })());
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const msLeft = Math.max(0, expiresAtRef.current - now);
  const expired = msLeft === 0;
  const minutes = Math.floor(msLeft / 60000);
  const seconds = Math.floor((msLeft % 60000) / 1000);
  const pad = (n: number) => n.toString().padStart(2, '0');
  const timerColor = expired
    ? 'var(--danger)'
    : msLeft < 5 * 60 * 1000
    ? 'var(--accent)'
    : 'var(--accent-blue)';

  const [results, setResults] = useState<PainterResults | null>(null);
  const [resultsFailed, setResultsFailed] = useState(false);
  const painterMatches: PainterResult[] | null = results ? results.painters : resultsFailed ? [] : null;

  const liveTotal = liveEstimate?.total ?? 0;
  const resumeTokenForFetch = state?.resumeToken;
  const loadResults = useCallback(() => {
    if (!liveCtx) return () => {};
    let cancelled = false;
    fetchPainterResults(liveCtx, state?.transcript ?? '', resumeTokenForFetch).then((r) => {
      if (cancelled) return;
      if (!r) return setResultsFailed(true);
      setResults(r);
      // The countdown keeps running from when the price was first shown. A reload (a browser that was minimized and reopened), or
      // changing the price, fetches fresh painter prices, and the server offers a new full hold for those: that must not restart the
      // clock. The server's time is only used when it is sooner than ours, or when ours has already run out (a new price).
      const current = expiresAtRef.current;
      expiresAtRef.current = current > Date.now() ? Math.min(current, r.holdUntil) : r.holdUntil;
      try {
        sessionStorage.setItem(QUOTE_EXPIRES_KEY, String(expiresAtRef.current));
      } catch {
        // ignore
      }
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [liveTotal, edits, resumeTokenForFetch]);

  // A price edit refreshes the painters' prices after a short pause (so several quick taps make one request).
  const firstLoad = useRef(true);
  useEffect(() => {
    if (firstLoad.current) {
      firstLoad.current = false;
      return loadResults();
    }
    setResults(null);
    setResultsFailed(false);
    let cancel: (() => void) | undefined;
    const t = setTimeout(() => { cancel = loadResults(); }, 350);
    return () => { clearTimeout(t); cancel?.(); };
  }, [loadResults]);

  // Keep an edited price if the page is reloaded.
  useEffect(() => {
    if (!state || !edited || !liveEstimate || !liveCtx) return;
    try {
      sessionStorage.setItem(QUOTE_RESULT_KEY, JSON.stringify({ ...state, estimate: liveEstimate, ctx: liveCtx, expiresAt: expiresAtRef.current }));
    } catch {
      // storage unavailable: the edit just won't survive a reload
    }
  }, [state, edited, liveEstimate, liveCtx]);

  const [claimTarget, setClaimTarget] = useState<
    { selectionType: 'specific_painter'; painter: { id: string; company_name: string }; price: number; priceToken: string } | { selectionType: 'guaranteed' } | null
  >(null);

  // Once a request has gone out for this price it cannot be sent again (a second one would email the painters twice); the server enforces
  // it as well. Cancelling is done from the button in the confirmation email.
  const claimSignature = state ? `${state.ctx.zipCode}|${Math.round(state.estimate.total)}` : '';
  const [claimed, setClaimed] = useState(() => {
    try { return !!claimSignature && sessionStorage.getItem(CLAIMED_KEY) === claimSignature; } catch { return false; }
  });
  const markClaimed = () => {
    setClaimed(true);
    try { sessionStorage.setItem(CLAIMED_KEY, claimSignature); } catch { /* the server still blocks a second request */ }
  };

  if (!state) {
    return <Navigate to="/" replace />;
  }

  const timingPicked = edits.fields.startDate !== undefined;
  const estimate = liveEstimate ?? state.estimate;
  const ctx = liveCtx ?? state.ctx;
  const { assumptions } = state;

  // "Work with again": that painter is listed first, and the price shown up top is theirs. Otherwise the headline
  // number is the Mystery Painter's price — the one the "guaranteed price" claim actually charges — not the raw
  // chat-estimator total, which the painters' own real prices (and the Mystery price) deviate from once they're priced.
  const firstPainter = painterMatches && painterMatches.length > 0 ? painterMatches[0] : null;
  const headlinePrice = firstPainter?.workedWithBefore ? firstPainter.price : (results?.mystery.price ?? estimate.total);
  const priceScale = estimate.total > 0 ? headlinePrice / estimate.total : 1;
  const preferredOutcome = results?.preferred;
  const duration = results?.duration ?? estimateDayRange(estimate.total);


  const mysteryCard = (key: string) => (
    <div key={key} className="mystery-painter-card" style={{ opacity: expired ? 0.55 : 1 }}>
      <div>
        <div className="mystery-painter-title">
          Mystery Painter
          <span className="mystery-badge">Guaranteed Price</span>
        </div>
        <p className="mystery-painter-desc">
          {(painterMatches?.length ?? 0) > 0 ? (
            <>Accept the guaranteed price and we'll match you with a verified, licensed painter who guarantees their work for this price.</>
          ) : (
            <>
              Accept the guaranteed price and we'll actively recruit a verified, licensed painter in your area to take the job at this rate. We
              don't have one in our roster there yet, but we guarantee the price regardless.
            </>
          )}
        </p>
      </div>
      <div className="mystery-painter-price">
        <div className="mystery-painter-price-main">{currency(results?.mystery.price ?? estimate.total)}</div>
        <button
          style={{
            marginTop: 6,
            padding: '8px 16px',
            background: expired || claimed ? 'var(--border-strong)' : 'var(--accent-blue)',
            color: expired || claimed ? 'var(--text-faint)' : 'var(--accent-blue-ink)',
            border: 'none',
            borderRadius: 10,
            fontWeight: 700,
            fontFamily: 'Cabin, sans-serif',
            textTransform: 'uppercase',
            letterSpacing: 1,
            fontSize: '0.78rem',
            cursor: expired || claimed ? 'not-allowed' : 'pointer',
          }}
          disabled={expired || claimed}
          onClick={() => {
            if (claimed) return;
            hapticMedium();
            setClaimTarget({ selectionType: 'guaranteed' });
          }}
        >
          {claimed ? 'Request sent' : expired ? 'Expired' : 'Book Guaranteed'}
        </button>
      </div>
    </div>
  );

  return (
    <div className="quote-results-page">
      {/* Price-hold countdown */}
      <div
        className="price-hold-banner"
        style={{
          borderColor: timerColor,
          background: expired
            ? 'rgba(231, 76, 60, 0.08)'
            : 'rgba(116, 185, 255, 0.06)',
        }}
      >
        <div className="price-hold-label" style={{ color: timerColor }}>
          {expired ? 'Price expired' : 'Price locked for'}
        </div>
        <div className="price-hold-timer" style={{ color: timerColor }}>
          {expired ? '00:00' : `${pad(minutes)}:${pad(seconds)}`}
        </div>
        <div className="price-hold-msg">
          {expired ? (
            <button
              className="price-hold-refresh"
              onClick={() => {
                hapticMedium();
                // an expired price means a brand-new estimate: forget the old chat, here and on the account
                clearEstimatorSession();
                if (authUser) void deleteAccountChatState(authUser.id);
                navigate('/');
              }}
            >
              Get a fresh price →
            </button>
          ) : (
            <>Pick a painter and lock in this price before it expires.</>
          )}
        </div>
      </div>

      {/* Hero / price */}
      <div className="quote-results-hero">
        <h1>Your Price</h1>
        {firstPainter?.workedWithBefore && (
          <div style={{ color: 'var(--accent-blue)', fontWeight: 700, fontSize: '0.95rem', marginBottom: 4 }}>Your price with {firstPainter.companyName}</div>
        )}
        <div className="quote-results-price">{currency(headlinePrice)}</div>
        <div className="quote-results-range">
          Likely range: {currency(Math.round(estimate.lowRange * priceScale))} – {currency(Math.round(estimate.highRange * priceScale))}
        </div>
        <div style={{ marginTop: 6, color: 'var(--text-secondary)', fontSize: '0.86rem' }}>
          Expected time on site: <strong>about {duration.low === duration.high ? duration.low : `${duration.low}–${duration.high}`} working day{duration.high === 1 ? '' : 's'}</strong>
          {' · '}Your timing: <strong>{timingSummary(ctx)}</strong>
          <TimingCalendar
            start={ctx.startDate || null}
            end={ctx.endDate || null}
            changed={timingPicked}
            disabled={expired}
            onApply={(a, b) => setEdits((e) => ({ ...e, fields: { ...e.fields, startDate: a, endDate: b, datesFlexible: false, timeline: '' } as Partial<EstimatorContext> }))}
            onClear={() => setEdits((e) => {
              const fields = { ...e.fields } as Record<string, unknown>;
              for (const k of ['startDate', 'endDate', 'datesFlexible', 'timeline']) delete fields[k];
              return { ...e, fields: fields as Partial<EstimatorContext> };
            })}
          />
        </div>
      </div>

      {state.resumeToken && (
        <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--accent-blue)', borderRadius: 10, padding: '12px 16px', margin: '0 0 16px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Your previous painter couldn't take this job. Pick another painter below before the countdown ends.
        </div>
      )}

      {/* Collapsed breakdown */}
      <button
        className="breakdown-toggle"
        onClick={() => {
          setBreakdownOpen((v) => !v);
          hapticMedium();
        }}
      >
        <span className="breakdown-title">
          <span className="breakdown-title-main">Price Breakdown</span>
          <span className="breakdown-title-sub">add or remove items from this price</span>
        </span>
        <span className={`breakdown-caret ${breakdownOpen ? 'open' : ''}`}>▶</span>
      </button>

      {breakdownOpen && shownView && (
        <PriceBreakdown
          view={shownView}
          assumptions={assumptions}
          jobSummary={describeJob(ctx)}
          canEdit={!!editBase}
          edited={edited}
          disabled={expired}
          onToggleItem={(key) => { hapticMedium(); setEdits((e) => ({ ...e, items: e.items.includes(key) ? e.items.filter((k) => k !== key) : [...e.items, key] })); }}
          onToggleRoom={(key) => { hapticMedium(); setEdits((e) => ({ ...e, rooms: e.rooms.includes(key) ? e.rooms.filter((k) => k !== key) : [...e.rooms, key] })); }}
          onSetField={(field, value) => { setEdits((e) => ({ ...e, fields: { ...e.fields, [field]: value } as Partial<EstimatorContext> })); }}
          onReset={() => setEdits({ rooms: [], items: [], fields: {} })}
        />
      )}

      {claimed && (
        <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--accent-blue)', borderRadius: 10, padding: '12px 16px', margin: '0 0 16px', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
          <strong style={{ color: 'var(--text-primary)' }}>Your request has been sent.</strong> Check your email for the confirmation. To cancel it, use the Cancel request button in that email.
        </div>
      )}

      {/* Real painter list */}
      {preferredOutcome?.status === 'unavailable' && (
        <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--accent)', borderRadius: 10, padding: '12px 16px', margin: '0 0 16px', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
          <strong style={{ color: 'var(--text-primary)' }}>{preferredOutcome.companyName}</strong> {preferredOutcome.reason ?? "can't take this job"}, so here are other painters near you.
        </div>
      )}
      <div className="painter-list-header">
        <h2>Painters who can do this job</h2>
        <p className="painter-standing-note" style={{ marginBottom: 6, fontSize: '0.85rem', color: 'var(--text-faint)' }}>
          Every painter here is in good standing. Painters with a pattern of poor reviews are removed from our network.
        </p>
        <p>
          {painterMatches === null ? (
            <>Finding painters near you…</>
          ) : painterMatches.length > 0 ? (
            <>
              {painterMatches.length} painter{painterMatches.length === 1 ? '' : 's'} in your area{firstPainter?.workedWithBefore ? `, with ${firstPainter.companyName} first and the rest nearest first` : ', nearest first'}. Pick
              one to claim their guaranteed price.
            </>
          ) : (
            <>There are no preferred painters in your area yet — but The Painted Painter will work on finding one for your price.</>
          )}
        </p>
      </div>

      {(painterMatches ?? []).map((m, idx) => (
        <Fragment key={m.id}>
          <PainterResultCard
            result={m}
            disabled={expired || claimed}
            onSelect={() => {
              if (expired || claimed) return;
              hapticMedium();
              setClaimTarget({ selectionType: 'specific_painter', painter: { id: m.id, company_name: m.companyName }, price: m.price, priceToken: m.priceToken });
            }}
          />
          {/* the Mystery Painter after the first painter, so it is on screen at once, and again after every four more */}
          {idx % 4 === 0 && mysteryCard(`mystery-${idx}`)}
        </Fragment>
      ))}
      {painterMatches !== null && painterMatches.length === 0 && mysteryCard('mystery-only')}

      {claimTarget && (
        <ClaimPriceModal
          target={claimTarget}
          ctx={ctx}
          guaranteedPrice={claimTarget.selectionType === 'specific_painter' ? claimTarget.price : (results?.mystery.price ?? Math.round(estimate.total))}
          priceToken={claimTarget.selectionType === 'specific_painter' ? claimTarget.priceToken : (results?.mystery.priceToken ?? '')}
          resumeToken={state.resumeToken}
          conversation={state.userMessages ?? state.transcript.split('\n').filter(Boolean)}
          breakdown={[
            ...estimate.lineItems.map((l) => ({ description: l.description, amount: l.amount })),
            // what the customer took off the price, so the painter can suggest it
            ...(view?.rows ?? []).filter((r) => r.removed).map((r) => ({ description: r.label, amount: r.amount, removed: true })),
            ...(view?.rooms ?? []).filter((r) => r.removed).map((r) => ({ description: `${r.label} (room)`, amount: Math.abs(r.change), removed: true })),
          ]}
          resumeState={{ ctx, estimate, assumptions, transcript: state.transcript, userMessages: state.userMessages, loyaltyDiscountPercent: state.loyaltyDiscountPercent }}
          onClaimed={markClaimed}
          onPriceExpired={() => { setClaimTarget(null); setResults(null); loadResults(); }}
          onClose={() => setClaimTarget(null)}
        />
      )}
    </div>
  );
};

// ---------------------------------------------------------------------------
// Claim Your Price modal
// ---------------------------------------------------------------------------

type ClaimTarget =
  | { selectionType: 'specific_painter'; painter: { id: string; company_name: string }; price: number; priceToken: string }
  | { selectionType: 'guaranteed' };

const ClaimPriceModal = ({
  target,
  ctx,
  guaranteedPrice,
  priceToken,
  resumeToken,
  conversation,
  breakdown,
  resumeState,
  onClaimed,
  onPriceExpired,
  onClose,
}: {
  target: ClaimTarget;
  ctx: EstimatorContext;
  guaranteedPrice: number;
  priceToken: string;
  resumeToken?: string;
  conversation: string[];
  breakdown: { description: string; amount: number; removed?: boolean }[];
  resumeState: unknown;
  onClaimed: () => void;
  onPriceExpired: () => void;
  onClose: () => void;
}) => {
  const { user, profile, signIn } = useAuth();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [accountPending, setAccountPending] = useState(false);
  // decided when the popup opens, so the fields don't vanish if signing in succeeds halfway through sending
  const [signedOut] = useState(!user);
  const [name, setName] = useState(ctx.contactName || profile?.display_name || '');
  const [email, setEmail] = useState(ctx.contactEmail || user?.email || '');
  const [phone, setPhone] = useState(ctx.contactPhone || profile?.phone || '');
  // the address on their profile pre-fills the property's, unless it is in another ZIP than the price was worked out for
  const homeHere = !!profile?.street_address && (!profile.zip_code || profile.zip_code === ctx.zipCode);
  const [streetAddress, setStreetAddress] = useState(homeHere ? profile?.street_address ?? '' : '');
  const [city, setCity] = useState(homeHere ? profile?.city ?? '' : '');
  const [state_, setState_] = useState((homeHere ? profile?.state : '') || ctx.state || '');
  const [pickedZip, setPickedZip] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<{ notifiedCount: number } | null>(null);
  // No approved painter within range yet: a second popup explains what happens
  const [noPainters, setNoPainters] = useState(false);
  // The account loads a moment after the page does: fill the blank fields from it, never over what has been typed or changed
  const filled = useRef({ name: false, email: false, phone: false, address: false });
  useEffect(() => {
    if (!filled.current.name && !name && profile?.display_name) { filled.current.name = true; setName(profile.display_name); }
    if (!filled.current.email && !email && user?.email) { filled.current.email = true; setEmail(user.email); }
    if (!filled.current.phone && !phone && profile?.phone) { filled.current.phone = true; setPhone(profile.phone); }
    if (!filled.current.address && !streetAddress && !city && profile?.street_address && (!profile.zip_code || profile.zip_code === ctx.zipCode)) {
      filled.current.address = true;
      setStreetAddress(profile.street_address);
      setCity(profile.city ?? '');
      if (profile.state) setState_(profile.state);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile, user]);

  const handleSubmit = async () => {
    if (!name.trim() || !email.trim() || !phone.trim() || !streetAddress.trim() || !city.trim() || !state_.trim()) {
      setError('Please fill in all fields.');
      return;
    }
    const newAccount = signedOut && !user;
    if (newAccount && password.length < 6) {
      setError('Choose a password of at least 6 characters.');
      return;
    }
    if (newAccount && password !== confirmPassword) {
      setError('Those passwords don\'t match.');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      const send = (accountPassword?: string) => supabase.functions.invoke('submit-quote-claim', {
        body: {
          accountPassword,
          selectionType: target.selectionType,
          selectedPainterId: target.selectionType === 'specific_painter' ? target.painter.id : undefined,
          guaranteedPrice,
          quoteZip: ctx.zipCode,
          customer: { name: name.trim(), email: email.trim(), phone: phone.trim(), streetAddress: streetAddress.trim(), city: city.trim(), state: state_.trim() },
          timeline: ctx.timeline,
          timelineLabel: timelineLabel(ctx.timeline),
          qa: buildResponseSummary(ctx, { conversation, breakdown }),
          conversation,
          breakdown,
          preferredDate: preferredDate || undefined,
          customerId: user?.id,
          photos: ctx.photos.length > 0 ? ctx.photos : undefined,
          priceToken,
          resumeToken,
          resumeState,
          timing: { startDate: ctx.startDate || null, endDate: ctx.endDate || null, flexible: ctx.datesFlexible, timeline: ctx.timeline || null },
        },
      });

      // supabase-js hides the body of non-2xx responses; read it so the customer sees the real reason
      const reason = async (r: Awaited<ReturnType<typeof send>>) => {
        const res = (r.error as { context?: Response } | null)?.context;
        return (r.data ?? (res && typeof res.json === 'function' ? await res.clone().json().catch(() => null) : null)) as { error?: string; code?: string } | null;
      };
      let reply = await send(newAccount ? password : undefined);
      // the email already has an account: sign them in with the password they typed and send it as theirs
      if (newAccount && reply.error && (await reason(reply))?.code === 'account_exists' && !(await signIn(email.trim(), password)).error) {
        reply = await send();
      }
      const { data, error: invokeError } = reply;

      if (invokeError || data?.error) {
        const body = await reason(reply);
        if (body?.code === 'price_expired') {
          setError('This price has expired, so we\'re refreshing your results.');
          setTimeout(onPriceExpired, 1200);
          return;
        }
        if (body?.code === 'already_claimed') onClaimed();
        setError(body?.error || invokeError?.message || 'Something went wrong. Please try again.');
        return;
      }

      onClaimed();
      setAccountPending(!!data.accountPending);
      if (data.noPainters) {
        setNoPainters(true);
        return;
      }
      setResult({ notifiedCount: data.notifiedCount });
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex',
        alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 20,
      }}
      onClick={onClose}
    >
      <div
        style={{ background: 'var(--bg-surface)', borderRadius: 14, padding: 28, maxWidth: 460, width: '100%', maxHeight: '90vh', overflowY: 'auto' }}
        onClick={(e) => e.stopPropagation()}
      >
        {noPainters ? (
          <>
            <h2 style={{ marginTop: 0 }}>No painter in your area yet</h2>
            <p>
              There isn't a painter featured in your area yet, but <strong>The Painted Painter will find one for you within the next 48 hours.</strong>
            </p>
            <ul style={{ margin: '12px 0 0 18px', padding: 0, color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>
              <li>You haven't been charged. A deposit is only collected after a painter accepts your job and you agree on a start date.</li>
              <li>If we can't find a painter within 48 hours, we'll let you know. Any deposit you've paid for this job is refunded automatically.</li>
              {accountPending && <li>We emailed you a link to confirm your account. You'll need that done before paying a deposit.</li>}
              <li>The details of your job have been sent to us, and we're inviting local painting companies to take it. We'll email you at <strong>{email}</strong> the moment a painter accepts.</li>
            </ul>
            <button onClick={onClose} style={{ marginTop: 16, padding: '10px 20px', borderRadius: 10, border: 'none', background: 'var(--accent-blue)', color: 'var(--accent-blue-ink)', fontWeight: 700, cursor: 'pointer' }}>
              Got it
            </button>
          </>
        ) : result ? (
          <>
            <h2 style={{ marginTop: 0 }}>You're all set!</h2>
            {target.selectionType === 'specific_painter' ? (
              <p>
                We've contacted <strong>{target.painter.company_name}</strong>. As soon as they accept, we'll email you at <strong>{email}</strong> so you
                can confirm and secure your painter.
              </p>
            ) : (
              <p>
                We've notified {result.notifiedCount} painter{result.notifiedCount === 1 ? '' : 's'}. As soon as one accepts,
                we'll email you at <strong>{email}</strong> so you can confirm and secure your painter.
              </p>
            )}
            {accountPending && <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>We also emailed you a link to confirm your account. You'll need that done before paying a deposit.</p>}
            <button onClick={onClose} style={{ marginTop: 12, padding: '10px 20px', borderRadius: 10, border: 'none', background: 'var(--accent-blue)', color: 'var(--accent-blue-ink)', fontWeight: 700, cursor: 'pointer' }}>
              Done
            </button>
          </>
        ) : (
          <>
            {target.selectionType === 'guaranteed' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '0 0 12px', padding: '8px 12px', borderRadius: 10, background: 'color-mix(in srgb, var(--accent-blue) 14%, transparent)', border: '1px solid var(--accent-blue)' }}>
                <MysteryPainterIcon />
                <span style={{ fontFamily: 'Cabin, sans-serif', fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--accent-blue)' }}>Mystery Painter</span>
              </div>
            )}
            <h2 style={{ marginTop: 0 }}>
              {target.selectionType === 'specific_painter' ? `Claim your price with ${target.painter.company_name}` : 'Claim your guaranteed price'}
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Your info is kept private and no deposit is collected until a painter accepts your job and you confirm scheduling.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 10, marginTop: 16 }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: 0.4, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Property address (where the painting is)</div>
              <AddressField
                value={streetAddress}
                onChange={(t) => { setStreetAddress(t); setPickedZip(''); }}
                onPick={(p) => { setCity(p.city); if (p.state) setState_(p.state); setPickedZip(p.zip); }}
                placeholder="Street address"
                style={inputStyle}
              />
              <div style={{ display: 'flex', gap: 10 }}>
                <input placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} style={{ ...inputStyle, flex: 2 }} autoComplete="address-level2" />
                <input placeholder="State" value={state_} onChange={(e) => setState_(e.target.value)} style={{ ...inputStyle, flex: 1 }} autoComplete="address-level1" />
              </div>
              {pickedZip && ctx.zipCode && pickedZip.slice(0, 5) !== ctx.zipCode && (
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Your price was worked out for ZIP {ctx.zipCode}. This address is in {pickedZip.slice(0, 5)}, so the painter will confirm it for the new location.</p>
              )}
              <div style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: 0.4, color: 'var(--text-secondary)', textTransform: 'uppercase', marginTop: 6 }}>Your contact info</div>
              <input placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} style={inputStyle} autoComplete="name" />
              <input placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} autoComplete="email" />
              {signedOut && (
                <>
                  <input placeholder="Choose a password (6+ characters)" type="password" value={password} onChange={(e) => setPassword(e.target.value)} style={inputStyle} autoComplete="new-password" />
                  <input placeholder="Confirm password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} style={inputStyle} autoComplete="new-password" />
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>This creates your account. Already have one? Enter its password in both boxes.</p>
                </>
              )}
              <input placeholder="Phone" type="tel" value={phone} onChange={(e) => setPhone(formatPhone(e.target.value))} style={inputStyle} autoComplete="tel" />
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: 4 }}>
                  Preferred start date (optional — the painter will confirm)
                </label>
                <input type="date" value={preferredDate} onChange={(e) => setPreferredDate(e.target.value)} style={inputStyle} />
              </div>
            </div>

            {error && <p style={{ color: 'var(--danger)', marginTop: 10 }}>{error}</p>}

            <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
              <button onClick={onClose} style={{ padding: '10px 20px', borderRadius: 10, border: '1px solid var(--border-strong)', background: 'transparent', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={submitting}
                style={{ flex: 1, padding: '10px 20px', borderRadius: 10, border: 'none', background: 'var(--accent-blue)', color: 'var(--accent-blue-ink)', fontWeight: 700, cursor: submitting ? 'not-allowed' : 'pointer' }}
              >
                {submitting ? 'Submitting…' : 'Claim This Price'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

/** A paintbrush with a detective's monocle: the Mystery Painter. */
const MysteryPainterIcon = () => (
  <svg viewBox="0 0 48 48" width="46" height="46" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ color: 'var(--accent-blue)', flexShrink: 0 }}>
    <g transform="rotate(30 24 24)">
      <rect x="21" y="1.5" width="6" height="19" rx="3" fill="currentColor" fillOpacity="0.25" />
      <rect x="19.5" y="20.5" width="9" height="6" rx="1" fill="currentColor" fillOpacity="0.5" />
      <path d="M19.5 26.5 H28.5 C28.5 33 26.5 39 24 45.5 C21.5 39 19.5 33 19.5 26.5 Z" fill="currentColor" fillOpacity="0.8" />
      <circle cx="24" cy="33" r="5" fill="var(--bg-surface)" strokeWidth="1.8" />
      <circle cx="24" cy="33" r="1.5" fill="currentColor" stroke="none" />
      <path d="M29 33 C35 33 36 24 28.5 23.5" strokeWidth="1.4" />
    </g>
  </svg>
);

const inputStyle: CSSProperties = {
  width: '100%',
  minWidth: 0,
  boxSizing: 'border-box',
  padding: '10px 12px',
  borderRadius: 8,
  border: '1px solid var(--border-strong)',
  background: 'var(--bg-page)',
  color: 'var(--text-primary)',
  fontSize: '0.9rem',
};

function describeJob(ctx: EstimatorContext): string {
  const pieces: string[] = [];
  if (ctx.projectType === 'both') pieces.push('Interior + Exterior');
  else if (ctx.projectType) pieces.push(ctx.projectType.charAt(0).toUpperCase() + ctx.projectType.slice(1));
  if (ctx.squareFeet) pieces.push(`${ctx.squareFeet.toLocaleString()} sqft`);
  else if (ctx.selectedRooms.length > 0) pieces.push(`${ctx.selectedRooms.length} rooms`);
  if (ctx.projectCondition === 'new_construction') pieces.push('new construction');
  else if (ctx.projectCondition === 'renovation') pieces.push('renovation');
  if (ctx.zipCode) pieces.push(`ZIP ${ctx.zipCode}`);
  return pieces.join(' · ');
}

export default QuoteResults;
