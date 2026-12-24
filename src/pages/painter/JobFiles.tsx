import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { supabaseAnonKey, supabaseUrl } from '../../lib/supabase';

/**
 * Where the "email them to me as attachments" link in a job offer or invitation lands. The email is sent only when the painter presses the
 * button, so a mail scanner opening the link sends nothing.
 */
export default function JobFiles() {
  const [params] = useSearchParams();
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const send = async () => {
    setSending(true);
    setError('');
    try {
      const res = await fetch(`${supabaseUrl}/functions/v1/request-job-files`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: supabaseAnonKey, Authorization: `Bearer ${supabaseAnonKey}` },
        body: JSON.stringify({ token: params.get('token'), painterId: params.get('painter_id'), invite: params.get('invite') }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Could not send the files.');
      setSent(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not send the files.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-4 sm:p-6" style={{ minHeight: '60vh' }}>
      <h1 style={{ color: 'var(--text-primary)', fontSize: '1.5rem', fontWeight: 700, margin: '0 0 16px' }}>Job files</h1>
      {sent ? (
        <p style={{ color: 'var(--text-primary)' }}>Sent. Check your email for the job breakdown, the customer's chat and the contract preview.</p>
      ) : (
        <>
          <p style={{ color: 'var(--text-secondary)' }}>
            We'll email you the job breakdown, what the customer typed and the contract preview as PDF attachments, to the address your offer went to.
          </p>
          {error && <p style={{ color: 'var(--danger)' }}>{error}</p>}
          <button
            onClick={send}
            disabled={sending}
            style={{ width: '100%', padding: '14px 20px', borderRadius: 8, border: 'none', background: 'var(--success)', color: '#fff', fontWeight: 700, fontSize: '1rem', cursor: sending ? 'not-allowed' : 'pointer', opacity: sending ? 0.6 : 1 }}
          >
            {sending ? 'Sending…' : 'Send me the files'}
          </button>
        </>
      )}
    </div>
  );
}
