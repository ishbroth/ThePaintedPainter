import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../lib/auth';
import AddressField from '../../components/AddressField';
import { useLocations, locationLabel, locationsChanged } from '../../lib/painterLocations';
import { editInput } from '../../components/painter/EditRow';

/**
 * "Multiple locations?" The painter adds another location to their one account: company name, address, phone and license again, none of the
 * application questions. We review it by email like a new application; once approved it appears in the location switcher.
 */
export default function PainterAddLocation() {
  const { user } = useAuth();
  const { locations, loading } = useLocations();
  const first = locations[0];

  const [form, setForm] = useState({ companyName: '', locationName: '', phone: '', street: '', city: '', state: '', zip: '', licenseNumber: '', licenseState: '', website: '' });
  const [prefilled, setPrefilled] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  // start from the first location's company details (all of it can be changed)
  useEffect(() => {
    if (!user || !first || prefilled) return;
    supabase
      .from('painters')
      .select('company_name, phone, license_number, license_state, website')
      .eq('id', first.id)
      .maybeSingle()
      .then(({ data }) => {
        if (!data) return;
        setForm((f) => ({ ...f, companyName: data.company_name ?? '', phone: data.phone ?? '', licenseNumber: data.license_number ?? '', licenseState: data.license_state ?? '', website: data.website ?? '' }));
        setPrefilled(true);
      });
  }, [user, first, prefilled]);

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const pending = locations.find((l) => l.parent_painter_id && l.status === 'pending');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.companyName.trim() || !form.phone.trim() || !form.street.trim() || !form.city.trim() || !form.state.trim()) return setError('Please fill in the company name, phone and full address.');
    if (!/^\d{5}$/.test(form.zip.trim())) return setError('ZIP code must be 5 digits.');
    setSending(true);
    const { data, error: fnError } = await supabase.functions.invoke('add-painter-location', {
      body: { companyName: form.companyName, locationName: form.locationName, phone: form.phone, streetAddress: form.street, city: form.city, state: form.state, zip: form.zip, licenseNumber: form.licenseNumber, licenseState: form.licenseState, website: form.website },
    });
    setSending(false);
    if (fnError || data?.error) {
      let message = data?.error as string | undefined;
      if (!message && fnError && 'context' in fnError) {
        try { message = (await (fnError as { context: Response }).context.json()).error; } catch { /* keep the generic message */ }
      }
      return setError(message || 'We could not send that. Please try again.');
    }
    locationsChanged();
    setDone(true);
  };

  if (loading) return <p className="p-4 text-sm text-[var(--text-secondary)]">Loading…</p>;

  return (
    <div className="max-w-xl mx-auto px-2 py-2">
      <h1 className="text-xl font-bold text-[var(--text-primary)] mb-1">Add a location</h1>
      <p className="text-xs text-[var(--text-secondary)] mb-3">
        Tell us about the new location. You do not need to answer the application questions again. We review it by email, usually within a day, and once it is approved you can switch between your locations, or see them all together, from your dashboard and calendar.
      </p>

      {locations.filter((l) => l.status === 'approved').length > 0 && (
        <p className="text-xs text-[var(--text-faint)] mb-3">
          Your locations: {locations.map((l) => `${locationLabel(l)}${l.status === 'approved' ? '' : ` (${l.status === 'pending' ? 'waiting for approval' : l.status})`}`).join(' · ')}
        </p>
      )}

      {done ? (
        <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] p-4">
          <p className="text-sm font-semibold text-[var(--text-primary)] mb-1">Sent for approval</p>
          <p className="text-xs text-[var(--text-secondary)] mb-3">We will email you when your new location has been reviewed. Nothing changes on your account until then.</p>
          <Link to="/painter/dashboard/profile" className="text-xs font-semibold text-[var(--accent-blue)]">Back to my profile</Link>
        </div>
      ) : pending ? (
        <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] p-4">
          <p className="text-sm font-semibold text-[var(--text-primary)] mb-1">A location is waiting for approval</p>
          <p className="text-xs text-[var(--text-secondary)]">{locationLabel(pending)} was submitted and is being reviewed. We will email you when it is done; then you can add another.</p>
        </div>
      ) : (
        <form onSubmit={submit} className="rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] p-4 space-y-2.5">
          <label className="block text-xs font-semibold text-[var(--text-primary)]">Company name
            <input className={editInput + ' mt-1'} value={form.companyName} onChange={set('companyName')} />
          </label>
          <label className="block text-xs font-semibold text-[var(--text-primary)]">Name for this location <span className="font-normal text-[var(--text-faint)]">(optional, shown in your switcher; otherwise the address)</span>
            <input className={editInput + ' mt-1'} value={form.locationName} onChange={set('locationName')} placeholder="e.g. Tacoma shop" maxLength={80} />
          </label>
          <div>
            <p className="text-xs font-semibold text-[var(--text-primary)] mb-1">Address</p>
            <div className="grid grid-cols-6 gap-2">
              <div className="col-span-6">
                <AddressField
                  value={form.street}
                  onChange={(t) => setForm((f) => ({ ...f, street: t }))}
                  onPick={(p) => setForm((f) => ({ ...f, street: p.street, city: p.city || f.city, state: p.state || f.state, zip: (p.zip || f.zip).slice(0, 5) }))}
                  placeholder="Street"
                  className={editInput}
                />
              </div>
              <input className={editInput + ' col-span-3'} placeholder="City" value={form.city} onChange={set('city')} />
              <input className={editInput + ' col-span-1'} placeholder="ST" maxLength={2} value={form.state} onChange={set('state')} />
              <input className={editInput + ' col-span-2'} placeholder="ZIP" inputMode="numeric" maxLength={5} value={form.zip} onChange={set('zip')} />
            </div>
          </div>
          <label className="block text-xs font-semibold text-[var(--text-primary)]">Phone
            <input className={editInput + ' mt-1'} type="tel" value={form.phone} onChange={set('phone')} />
          </label>
          <div className="grid grid-cols-3 gap-2">
            <label className="col-span-2 block text-xs font-semibold text-[var(--text-primary)]">License number
              <input className={editInput + ' mt-1'} value={form.licenseNumber} onChange={set('licenseNumber')} />
            </label>
            <label className="block text-xs font-semibold text-[var(--text-primary)]">License state
              <input className={editInput + ' mt-1'} maxLength={2} value={form.licenseState} onChange={set('licenseState')} />
            </label>
          </div>
          <label className="block text-xs font-semibold text-[var(--text-primary)]">Website <span className="font-normal text-[var(--text-faint)]">(optional)</span>
            <input className={editInput + ' mt-1'} type="url" value={form.website} onChange={set('website')} placeholder="https://" />
          </label>
          {error && <p className="text-xs text-[var(--danger)]">{error}</p>}
          <div className="flex items-center gap-2 pt-1">
            <button type="submit" disabled={sending} className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] disabled:opacity-50">
              {sending ? 'Sending…' : 'Send for approval'}
            </button>
            <Link to="/painter/dashboard/profile" className="text-xs text-[var(--text-secondary)]">Cancel</Link>
          </div>
        </form>
      )}
    </div>
  );
}
