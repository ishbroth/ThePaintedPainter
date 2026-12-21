import { useLocations, locationLabel } from '../../lib/painterLocations';

/**
 * "All locations" or one of the painter's locations, for the dashboard, schedule and calendar. Shown only once the painter has more than one
 * approved location. The choice is remembered and applies to every painter page.
 */
export default function LocationSwitcher({ allowAll = true, className = '' }: { allowAll?: boolean; className?: string }) {
  const { approved, selection, choose } = useLocations();
  if (approved.length < 2) return null;

  const idx = approved.findIndex((l) => l.id === selection);
  const cycle = () => {
    // "all" -> first -> second ... -> back to "all"
    if (selection === 'all') return choose(approved[0].id);
    const next = approved[idx + 1];
    choose(next ? next.id : allowAll ? 'all' : approved[0].id);
  };

  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      <label htmlFor="location-switcher" className="sr-only">Location</label>
      <select
        id="location-switcher"
        value={selection}
        onChange={(e) => choose(e.target.value)}
        className="min-w-0 flex-1 text-xs rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] px-2 py-1.5"
      >
        {allowAll && <option value="all">All locations</option>}
        {approved.map((l) => (
          <option key={l.id} value={l.id}>{locationLabel(l)}</option>
        ))}
      </select>
      <button
        type="button"
        onClick={cycle}
        aria-label="Next location"
        title="Next location"
        className="shrink-0 px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-[var(--border-strong)] text-[var(--text-primary)]"
      >
        Next ›
      </button>
    </div>
  );
}
