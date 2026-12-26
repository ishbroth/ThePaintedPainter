import { useState } from 'react';
import { isNativeApp } from '../lib/platform';

const APP_STORE_URL = 'https://apps.apple.com/app/id6831801351';
// Android is still in closed testing, where the Play Store link only works for testers: send people to the steps for joining.
const GET_APP_PAGE = '/get-the-app/';
const DISMISSED_KEY = 'tpp-app-banner-dismissed';
const HIDE_FOR_MS = 7 * 24 * 60 * 60 * 1000;

const dismissedRecently = () => {
  try {
    return Date.now() - Number(localStorage.getItem(DISMISSED_KEY) ?? 0) < HIDE_FOR_MS;
  } catch {
    return false;
  }
};

/** "Get the app" strip at the top of the website. Never shown inside the app itself; closing it hides it for 7 days. */
const AppBanner = () => {
  const [hidden, setHidden] = useState(() => isNativeApp() || dismissedRecently());
  if (hidden) return null;

  const ua = navigator.userAgent;
  const isIOS = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/i.test(ua);

  const close = () => {
    try {
      localStorage.setItem(DISMISSED_KEY, String(Date.now()));
    } catch {
      // private browsing: it just comes back next visit
    }
    setHidden(true);
  };

  return (
    <div
      role="region"
      aria-label="Get the app"
      style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 'max(8px, env(safe-area-inset-top)) 12px 8px', background: 'var(--bg-page)', borderBottom: '1px solid var(--border-strong)' }}
    >
      <button type="button" onClick={close} aria-label="Close" style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', fontSize: '1.4rem', lineHeight: 1, padding: 4, cursor: 'pointer' }}>
        ×
      </button>
      <img src="/apple-touch-icon.png" alt="" width={40} height={40} style={{ borderRadius: 9, flexShrink: 0 }} />
      <div style={{ flex: 1, minWidth: 0, color: 'var(--text-primary)', lineHeight: 1.3 }}>
        <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>The Painted Painter app</div>
        <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
          {isIOS ? 'Free on the App Store' : isAndroid ? 'Android early access' : 'On your iPhone or Android phone'}
        </div>
      </div>
      <a
        href={isIOS ? APP_STORE_URL : GET_APP_PAGE}
        style={{ flexShrink: 0, padding: '8px 16px', borderRadius: 999, background: 'var(--accent-blue)', color: 'var(--accent-blue-ink)', fontWeight: 700, fontSize: '0.85rem', textDecoration: 'none' }}
      >
        Get the app
      </a>
    </div>
  );
};

export default AppBanner;
