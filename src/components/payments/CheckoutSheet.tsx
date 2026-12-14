import { useEffect, useRef, useState } from 'react';
import { loadStripe, type StripeEmbeddedCheckout } from '@stripe/stripe-js';

/**
 * The deposit payment as a sheet that slides up from the bottom of the app (about two thirds of the screen), so paying looks like part of the app
 * and the customer never leaves it. Stripe's own embedded checkout form is drawn inside it; Stripe still handles the card (it never touches our
 * pages), and the same webhook confirms the deposit afterwards.
 *
 * `onComplete` runs when the card is accepted. `onClose` runs when the customer closes the sheet. `onFallback` is offered if the form can't load
 * (a blocked connection, say): it opens Stripe's regular payment page instead.
 */
interface Props {
  clientSecret: string;
  publishableKey: string;
  amountLabel?: string;
  /** Small print shown above the payment form (the refund terms). */
  note?: string;
  onComplete: () => void;
  onClose: () => void;
  onFallback?: () => void;
}

const STYLE = `
@keyframes tpp-sheet-fade { from { opacity: 0 } to { opacity: 1 } }
@keyframes tpp-sheet-up { from { transform: translateY(100%) } to { transform: translateY(0) } }
.tpp-sheet-overlay { position: fixed; inset: 0; z-index: 2000; background: rgba(8, 12, 24, 0.55); animation: tpp-sheet-fade 180ms ease-out; display: flex; align-items: flex-end; justify-content: center; }
.tpp-sheet { width: 100%; max-width: 560px; height: min(66dvh, 760px); min-height: min(460px, 92dvh); background: #ffffff; color: #1a1a1a; border-radius: 20px 20px 0 0; box-shadow: 0 -10px 40px rgba(0, 0, 0, 0.3); display: flex; flex-direction: column; animation: tpp-sheet-up 260ms cubic-bezier(0.2, 0.8, 0.2, 1); padding-bottom: env(safe-area-inset-bottom, 0px); overflow: hidden; }
.tpp-sheet-grip { width: 44px; height: 5px; border-radius: 3px; background: #d4d4d8; margin: 8px auto 2px; flex: none; }
.tpp-sheet-head { display: flex; align-items: center; justify-content: space-between; padding: 6px 16px 10px; flex: none; border-bottom: 1px solid #ececf0; }
.tpp-sheet-head b { font-size: 1rem; }
.tpp-sheet-close { background: none; border: none; font-size: 1.6rem; line-height: 1; color: #52525b; padding: 4px 8px; cursor: pointer; }
.tpp-sheet-body { flex: 1; overflow-y: auto; -webkit-overflow-scrolling: touch; padding: 8px 4px 12px; }
.tpp-sheet-note { padding: 24px 20px; text-align: center; color: #52525b; }
.tpp-sheet-note button { margin-top: 14px; padding: 12px 20px; border-radius: 10px; border: none; background: #0f8ad8; color: #fff; font-weight: 700; cursor: pointer; }
@media (prefers-reduced-motion: reduce) { .tpp-sheet, .tpp-sheet-overlay { animation: none; } }
`;

export default function CheckoutSheet({ clientSecret, publishableKey, amountLabel, note, onComplete, onClose, onFallback }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const completeRef = useRef(onComplete);
  completeRef.current = onComplete;
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading');

  useEffect(() => {
    let checkout: StripeEmbeddedCheckout | null = null;
    let cancelled = false;
    (async () => {
      try {
        const stripe = await loadStripe(publishableKey);
        if (!stripe) throw new Error('Stripe did not load');
        const created = await stripe.createEmbeddedCheckoutPage({ clientSecret, onComplete: () => completeRef.current() });
        checkout = created;
        if (cancelled) { created.destroy(); return; }
        if (mountRef.current) created.mount(mountRef.current);
        setState('ready');
      } catch (err) {
        console.error('Could not load the in-app checkout:', err);
        if (!cancelled) setState('failed');
      }
    })();
    return () => {
      cancelled = true;
      try { checkout?.destroy(); } catch { /* already gone */ }
    };
  }, [clientSecret, publishableKey]);

  // the page behind stays put while the sheet is up; Escape closes it
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [onClose]);

  return (
    <div className="tpp-sheet-overlay" onClick={onClose} role="presentation">
      <style>{STYLE}</style>
      <div className="tpp-sheet" role="dialog" aria-modal="true" aria-label="Pay your deposit" onClick={(e) => e.stopPropagation()}>
        <div className="tpp-sheet-grip" aria-hidden="true" />
        <div className="tpp-sheet-head">
          <b>Pay your deposit{amountLabel ? ` · ${amountLabel}` : ''}</b>
          <button type="button" className="tpp-sheet-close" onClick={onClose} aria-label="Close">×</button>
        </div>
        <div className="tpp-sheet-body">
          {note && <p className="tpp-sheet-note" style={{ fontSize: '0.8rem', margin: '0 0 10px' }}>{note}</p>}
          {state === 'loading' && <p className="tpp-sheet-note">Loading secure payment…</p>}
          {state === 'failed' && (
            <div className="tpp-sheet-note">
              <p>The payment form could not load here.</p>
              {onFallback && <button type="button" onClick={onFallback}>Open the secure payment page</button>}
            </div>
          )}
          <div ref={mountRef} />
        </div>
      </div>
    </div>
  );
}
