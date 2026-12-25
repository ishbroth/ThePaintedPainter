import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { confirmCustomerAccount } from '../lib/confirmCustomerAccount';

/**
 * Where "Confirm my account" in a customer's email lands. The account is created when they press the button, so a mail scanner that opens
 * the link creates nothing.
 */
export default function ConfirmAccount() {
  const [params] = useSearchParams();
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  const confirm = async () => {
    setBusy(true);
    setError('');
    const { error: problem } = await confirmCustomerAccount({ token: params.get('token') });
    if (problem) setError(problem);
    else setDone(true);
    setBusy(false);
  };

  return (
    <div className="max-w-xl mx-auto p-4 sm:p-6 text-center" style={{ minHeight: '60vh' }}>
      <h1 style={{ color: 'var(--text-primary)', fontSize: '1.5rem', fontWeight: 700, margin: '0 0 16px' }}>
        {done ? 'Your account is confirmed' : 'Confirm your account'}
      </h1>
      {done ? (
        <>
          <p style={{ color: 'var(--text-secondary)' }}>Sign in with the password you chose to follow your project.</p>
          <Link to="/auth/sign-in" style={{ color: 'var(--accent-blue)', fontWeight: 700 }}>Sign in</Link>
        </>
      ) : (
        <>
          <p style={{ color: 'var(--text-secondary)' }}>One click and your account is ready, with the password you chose.</p>
          {error && <p style={{ color: 'var(--danger)' }}>{error}</p>}
          <button
            onClick={confirm}
            disabled={busy}
            style={{ padding: '14px 24px', borderRadius: 8, border: 'none', background: 'var(--success)', color: '#fff', fontWeight: 700, fontSize: '1rem', cursor: busy ? 'not-allowed' : 'pointer', opacity: busy ? 0.6 : 1 }}
          >
            {busy ? 'Confirming…' : 'Confirm my account'}
          </button>
        </>
      )}
    </div>
  );
}
