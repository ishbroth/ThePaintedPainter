// A painter login can own several locations (see supabase/migrations/20261220010000_painter_locations.sql). Each approved location has its own
// address, calendar, jobs, map pin, reviews and credentials. The dashboard shows one location, or all of them together; the choice is kept
// in this browser and shared by every painter page through the 'painter-location-changed' event.

import { useCallback, useEffect, useState } from 'react';
import { supabase } from './supabase';
import { useAuth } from './auth';

export interface PainterLocation {
  id: string;
  company_name: string;
  location_name: string | null;
  street_address: string | null;
  city: string | null;
  state: string | null;
  zip_code: string | null;
  status: string;
  parent_painter_id: string | null;
}

const KEY = 'tpp_active_location';
const EVENT = 'painter-location-changed';

export const locationLabel = (l: Pick<PainterLocation, 'location_name' | 'street_address' | 'city' | 'company_name'>): string =>
  l.location_name?.trim() || [l.street_address, l.city].filter(Boolean).join(', ') || l.company_name;

function stored(): string {
  try { return localStorage.getItem(KEY) ?? ''; } catch { return ''; }
}

export function chooseLocation(selection: string) {
  try { localStorage.setItem(KEY, selection); } catch { /* private mode: the choice just isn't remembered */ }
  window.dispatchEvent(new Event(EVENT));
}

/** Ask the pages to reload their locations (after adding or renaming one). */
export function locationsChanged() {
  window.dispatchEvent(new Event(EVENT));
}

export interface LocationState {
  loading: boolean;
  /** Every location of the login, the first one first (pending ones included). */
  locations: PainterLocation[];
  /** Locations that are approved: the ones that can be switched to. */
  approved: PainterLocation[];
  /** 'all' (several approved locations shown together) or one location's id. */
  selection: string;
  /** A single location to show or edit: the chosen one, or the first when "all" is chosen. */
  singleId: string | null;
  /** The id to send to the server: a location id, or 'all'. */
  queryId: string | null;
  choose: (selection: string) => void;
  reload: () => void;
}

export function useLocations(): LocationState {
  const { user } = useAuth();
  const [locations, setLocations] = useState<PainterLocation[]>([]);
  const [loading, setLoading] = useState(true);
  const [choice, setChoice] = useState(stored());
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const onChange = () => { setChoice(stored()); setTick((n) => n + 1); };
    window.addEventListener(EVENT, onChange);
    return () => window.removeEventListener(EVENT, onChange);
  }, []);

  useEffect(() => {
    if (!user) { setLoading(false); return; }
    let live = true;
    supabase
      .from('painters')
      .select('id, company_name, location_name, street_address, city, state, zip_code, status, parent_painter_id, created_at')
      .eq('user_id', user.id)
      .neq('status', 'closed') // a deleted location is gone from the list
      .order('created_at', { ascending: true })
      .then(({ data }) => {
        if (!live) return;
        const rows = ((data ?? []) as (PainterLocation & { created_at: string })[]);
        rows.sort((a, b) => Number(a.parent_painter_id !== null) - Number(b.parent_painter_id !== null));
        setLocations(rows);
        setLoading(false);
      });
    return () => { live = false; };
  }, [user, tick]);

  const approved = locations.filter((l) => l.status === 'approved');
  const first = locations[0]?.id ?? null;
  const selection = choice === 'all' && approved.length > 1
    ? 'all'
    : locations.some((l) => l.id === choice && (l.status === 'approved' || l.parent_painter_id === null)) ? choice : first ?? '';

  return {
    loading,
    locations,
    approved,
    selection,
    singleId: selection === 'all' ? first : selection || null,
    queryId: selection || null,
    choose: chooseLocation,
    reload: locationsChanged,
  };
}

/** Only used by pages that need a stable callback. */
export function useReloadOnLocationChange(callback: () => void) {
  const cb = useCallback(callback, [callback]);
  useEffect(() => {
    window.addEventListener(EVENT, cb);
    return () => window.removeEventListener(EVENT, cb);
  }, [cb]);
}
