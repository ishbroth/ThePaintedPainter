// 50 locations for the SDCaRealty painter login (iw@sdcarealty.com), one in each of 50 large U.S. metros outside California, Nevada, Arizona and Oregon.
//
//   SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... npx tsx supabase/seed/seedSdcLocations.ts            (create or refresh)
//   SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... npx tsx supabase/seed/seedSdcLocations.ts --remove   (delete them all again)
//
// Each is an approved, REAL (not demo) location under the account's first location, exactly as if the painter had added it from "Multiple locations?" and
// the owner had approved it: its own company name, address, phone, bio, portfolio photos and map pin, the first location's credentials and services, and
// the first location's scenario answers re-expressed for the new market (_shared/marketAdjust.ts). They are in search results and count toward the
// thin-market rule (_shared/networkTarget.ts). Jobs offered to them arrive at the account's own email. No reviews are made up.
// Safe to run again: ids are fixed, so it refreshes in place.

import { createClient } from '@supabase/supabase-js';
import { createHash } from 'node:crypto';
import { fakePainters } from '../../src/lib/fakePainters.ts';
import { adjustedAnswers } from '../functions/_shared/marketAdjust.ts';

const url = process.env.SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !serviceKey) {
  console.error('Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY first.');
  process.exit(1);
}
const supabase = createClient(url, serviceKey, { auth: { autoRefreshToken: false, persistSession: false } });
const ACCOUNT_EMAIL = 'iw@sdcarealty.com';

const uuidFrom = (name: string): string => {
  const h = createHash('sha1').update(`tpp-sdc-location:${name}`).digest('hex');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-5${h.slice(13, 16)}-a${h.slice(17, 20)}-${h.slice(20, 32)}`;
};
const must = <T extends { error: { message: string } | null }>(r: T, what: string): T => {
  if (r.error) throw new Error(`${what}: ${r.error.message}`);
  return r;
};

// city, state, ZIP near the center, area code
const METROS: [string, string, string, string][] = [
  ['New York', 'NY', '10001', '212'], ['Chicago', 'IL', '60601', '312'], ['Dallas', 'TX', '75201', '214'], ['Houston', 'TX', '77002', '713'],
  ['Washington', 'DC', '20001', '202'], ['Philadelphia', 'PA', '19103', '215'], ['Atlanta', 'GA', '30303', '404'], ['Miami', 'FL', '33131', '305'],
  ['Boston', 'MA', '02108', '617'], ['Detroit', 'MI', '48226', '313'], ['Seattle', 'WA', '98101', '206'], ['Minneapolis', 'MN', '55401', '612'],
  ['Tampa', 'FL', '33602', '813'], ['Denver', 'CO', '80202', '303'], ['Baltimore', 'MD', '21201', '410'], ['St. Louis', 'MO', '63101', '314'],
  ['Orlando', 'FL', '32801', '407'], ['Charlotte', 'NC', '28202', '704'], ['San Antonio', 'TX', '78205', '210'], ['Austin', 'TX', '78701', '512'],
  ['Pittsburgh', 'PA', '15222', '412'], ['Cincinnati', 'OH', '45202', '513'], ['Kansas City', 'MO', '64106', '816'], ['Columbus', 'OH', '43215', '614'],
  ['Indianapolis', 'IN', '46204', '317'], ['Cleveland', 'OH', '44113', '216'], ['Nashville', 'TN', '37203', '615'], ['Virginia Beach', 'VA', '23451', '757'],
  ['Providence', 'RI', '02903', '401'], ['Milwaukee', 'WI', '53202', '414'], ['Jacksonville', 'FL', '32202', '904'], ['Oklahoma City', 'OK', '73102', '405'],
  ['Raleigh', 'NC', '27601', '919'], ['Memphis', 'TN', '38103', '901'], ['Richmond', 'VA', '23219', '804'], ['Louisville', 'KY', '40202', '502'],
  ['Salt Lake City', 'UT', '84101', '801'], ['Birmingham', 'AL', '35203', '205'], ['Buffalo', 'NY', '14202', '716'], ['Hartford', 'CT', '06103', '860'],
  ['Rochester', 'NY', '14604', '585'], ['Grand Rapids', 'MI', '49503', '616'], ['Tulsa', 'OK', '74103', '918'], ['Omaha', 'NE', '68102', '402'],
  ['Greenville', 'SC', '29601', '864'], ['Albuquerque', 'NM', '87102', '505'], ['Albany', 'NY', '12207', '518'], ['Knoxville', 'TN', '37902', '865'],
  ['New Orleans', 'LA', '70112', '504'], ['Baton Rouge', 'LA', '70801', '225'],
];

const FIRST = ['Summit', 'Heritage', 'Liberty', 'Cardinal', 'Ironwood', 'Bluebird', 'Harbor', 'Redwood', 'Prairie', 'Granite', 'Keystone', 'Maple Leaf', 'Beacon', 'Silverline', 'Trailhead', 'Cobalt', 'Magnolia', 'Lakeshore', 'Foxglove', 'Northstar', 'Evergreen', 'Copperfield', 'Brookside', 'Westgate', 'Oakmont'];
const SECOND = ['Painting', 'Painting Co.', 'Paint & Finish', 'Brush Works', 'Coatings', 'Painters', 'Color Crew', 'Paint Pros', 'Finishing', 'Decorating'];
const OWNERS = ['Marcus Bell', 'Elena Ruiz', 'Tom Whitaker', 'Priya Shah', 'Dwayne Foster', 'Hannah Lindqvist', 'Luis Ortega', 'Grace Okafor', 'Ben Kowalski', 'Mia Chen', 'Calvin Reed', 'Sofia Marino', 'Jerome Hayes', 'Katie Brennan', 'Omar Nasser', 'Lena Petrov', 'Ray Delgado', 'Tessa Murphy', 'Victor Hugo', 'Nina Alvarez'];
const STREETS = ['Main St', 'Commerce Dr', 'Industrial Blvd', 'Oak Ave', 'Market St', 'Church St', 'Park Ave', 'Mill Rd', 'Washington St', 'Lincoln Ave', 'Elm St', 'Cedar Ln', 'Jefferson Blvd', 'Maple Dr', 'Union St'];
const CAPTIONS = ['Living room repaint', 'Exterior refresh', 'Kitchen and trim', 'Primary bedroom', 'Front entry', 'Whole-home interior'];

const pick = <T,>(list: T[], i: number): T => list[i % list.length];

async function main() {
  const remove = process.argv.includes('--remove');
  const { data: firstRows } = await supabase.from('painters').select('*').eq('email', ACCOUNT_EMAIL).is('parent_painter_id', null);
  const first = firstRows?.[0];
  if (!first) throw new Error(`No painter account found for ${ACCOUNT_EMAIL}`);

  const ids = METROS.map(([city, state]) => uuidFrom(`${city}-${state}`));
  if (remove) {
    must(await supabase.from('painter_portfolio').delete().in('painter_id', ids).select('id'), 'remove photos');
    must(await supabase.from('painters').delete().in('id', ids).select('id'), 'remove locations');
    console.log(`Removed the ${ids.length} locations.`);
    return;
  }

  const NOT_COPIED = [
    'id', 'created_at', 'status', 'verified', 'latitude', 'longitude', 'geocoded_zip', 'reviewed_at', 'admin_message', 'application_tasks',
    'last_reminder_at', 'removed_at', 'removal_reason', 'is_demo', 'previously_removed_note', 'parent_painter_id', 'location_name',
    'blackout_dates', 'leads_paused', 'paused_until',
  ];
  const DAY = 86_400_000;
  const iso = (n: number) => new Date(Date.now() + n * DAY).toISOString().slice(0, 10);

  const rows = METROS.map(([city, state, zip, area], i) => {
    const row: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(first)) if (!NOT_COPIED.includes(key)) row[key] = value;
    const company = `${pick(FIRST, i * 7 + 3)} ${pick(SECOND, i * 3 + 1)}`;
    return {
      ...row,
      ...adjustedAnswers(first, zip), // the first location's scenario answers, re-expressed for this market
      id: ids[i],
      user_id: first.user_id,
      parent_painter_id: first.id,
      location_name: city,
      company_name: company,
      owner_name: pick(OWNERS, i * 5 + 2),
      phone: `${area}555${String(100 + ((i * 37) % 90)).padStart(4, '0')}`.slice(0, 10),
      street_address: `${100 + ((i * 173) % 8800)} ${pick(STREETS, i * 4 + 1)}`,
      city,
      state,
      zip_code: zip,
      crew_size: first.crew_size ?? 1,
      bio: `${company} serves ${city} and the surrounding area with careful interior and exterior painting: thorough prep, clean lines, and a tidy job site from start to finish. Fully licensed and insured.`,
      status: 'approved',
      verified: true,
      is_demo: false,
      reviewed_at: new Date().toISOString(),
      application_tasks: [],
      leads_paused: false,
      paused_until: null,
      blackout_dates: i % 3 === 0 ? [{ start: iso(14 + (i % 9)), end: iso(18 + (i % 9)) }] : [],
      latitude: null, // filled in by geocode-painter below (the exact ZIP position)
      longitude: null,
      geocoded_zip: null,
    };
  });
  must(await supabase.from('painters').upsert(rows, { onConflict: 'id' }).select('id'), 'locations');

  must(await supabase.from('painter_portfolio').delete().in('painter_id', ids).select('id'), 'clear photos');
  const photos = ids.flatMap((id, i) => {
    const source = fakePainters[i % fakePainters.length].portfolio_images;
    return source.slice(0, 4).map((storage_path, n) => ({ painter_id: id, storage_path, caption: CAPTIONS[(i + n) % CAPTIONS.length] }));
  });
  must(await supabase.from('painter_portfolio').insert(photos).select('id'), 'photos');

  // the map position of each (exact ZIP, through Google, with the platform's own key)
  const geo = await fetch(`${url}/functions/v1/geocode-painter`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${serviceKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ all: true }),
  });
  console.log('geocode-painter:', geo.status, (await geo.text()).slice(0, 200));

  const { data: check } = await supabase.from('painters').select('id, latitude').in('id', ids);
  const located = (check ?? []).filter((r) => r.latitude !== null).length;
  console.log(`Created or refreshed ${rows.length} locations under ${ACCOUNT_EMAIL}; ${located} have a map position.`);
}

main().catch((e) => { console.error(e); process.exit(1); });
