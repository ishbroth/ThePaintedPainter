# The Painted Painter: notes for working in this repo

## Demonstration painters must stay in step with the product

`supabase/seed/seedDemoPainters.ts` defines the demonstration painters: complete fake profiles (every profile field, portfolio,
reviews, availability) plus, for the "flagship" painters, jobs and customers in every state (new offers, each step of the dates
conversation, confirmed, completed, a 1-star review). They are real rows marked `painters.is_demo = true`, used to demo the site and to
test every calendar and flow.

**Whenever you change any of the following, update the seed in the same change and re-run `npm run seed:demo`:**

- the painter profile (new, renamed or removed fields on `painters`, the profile page, the signup form, credentials)
- the painter dashboard, schedule, customers, income or rewards pages
- the job lifecycle (`quote_selections` columns or statuses, the dates conversation, deposits, completion, reviews)
- anything a complete painter or a job in some state needs in order to show up correctly

A column that no longer exists makes the seed fail loudly. That is the signal that it needs updating.

Demonstration painters must never reach real customers. Every query that picks painters for a real customer (results, job offers,
outreach, "no painter in range" checks) filters `is_demo = false`. Keep that filter on any new query like it. Their emails use the
reserved `.invalid` domain; `send-email` skips those addresses.

## Other things worth knowing

- The painters map reads `map_painters`, a public table a database trigger keeps in step with `painters` (approved + geocoded only)
  and that is broadcast over realtime. Don't query `painters` directly from the browser for the map.
- Distances between a customer and painters use exact ZIP coordinates from `zip_geocodes` (filled by `_shared/geo.ts`
  `getZipCoords`), not the rough 3-digit centers.
- Removing a painter goes through `_shared/removal.ts` (`removePainter`), never a bare status update, so the snapshot, emails and
  "previously removed" matching all happen. A painter is removed automatically at 3 or more reviews of 2 stars or fewer once those are 3 out of every 10 (or more) of all their reviews (`overRemovalLine` in `removal.ts`).
- Edge functions are deployed by hand: `supabase functions deploy <name>` (add `--no-verify-jwt` for the ones that already use it).
  The site deploys itself from `main` through GitHub Pages.
- Outreach to outside painting companies keeps a directory (`outreach_companies`) and rotates through it (`_shared/outreachPlan.ts`): up to 12
  invitations per job, no waiting period between jobs. Companies already invited who have not responded come first (12 invited, 3 sign up, leaves 9
  invited again plus 3 new ones), then never-invited ones. After 3 invitations with no response a company is rotated out (never deleted) and comes
  back only once the area has nobody else left. A company that signs up or unsubscribes leaves the rotation. A round also goes out when every
  painter offered a Mystery Painter job declines (`decline-job`), and a newly approved painter can still take that job (`_shared/openJobs.ts`).
  **Thin markets:** while a market (50 miles around the customer's ZIP) has fewer than `MARKET_NETWORK_TARGET` approved real painters (10, in `_shared/networkTarget.ts`), a Mystery Painter job is offered to the network AND outside companies are invited at the same time (`quote_selections.outreach_alongside`; a painter who signs up can still take it while it is unaccepted, `_shared/openJobs.ts`). From that many painters on, outreach happens only when nobody is in range or every painter declines.
  A job claimed with no painter in range closes 48 hours after submission unless a painter accepts (`quote_selections.no_painter_deadline`,
  checked by `send-reminders`); once offered to a newly approved painter it stays open to later ones, first to accept wins.
  Each invitation is a one-time invitation for that one job. `outreach-painters` with `{"dryRunZip":"<zip>"}` (service role) shows the rotation for a ZIP without contacting anyone.
- **Customer accounts at claim time:** a signed-out customer chooses a password in the claim popup. Nothing exists in auth until they press
  the button on a link sent to them (`customer_signup_requests`, `confirm-customer-account`); the link never expires. Such jobs have
  `quote_selections.customer_account_required`, and `create-checkout-session` refuses the deposit until the account exists.
- **Several locations per painter login:** each extra location is its own `painters` row (`parent_painter_id` points at the login's first row, `location_name` is the painter's own label) sharing `user_id`, so matching, distance, calendars, the map pin and jobs work per location with no special cases. A painter asks from "Multiple locations?" under the profile address (`/painter/dashboard/add-location`, `add-painter-location`), which creates a PENDING copy and emails the owner an ordinary `admin-painter-review` link; once approved the location shows in `LocationSwitcher` (one location, or "All locations"; the choice is `lib/painterLocations.ts`). Reviews are per location (`reviews.painter_row_id`, filled by a trigger when omitted; the `painter_ratings` view and the removal rule use it, never `painter_id`). Server code never assumes one row per `user_id`: use `_shared/painterAccount.ts` (`ownedPainters`, `chooseLocations`); `get-painter-projects` / `get-painter-business` take `?painter_id=<id>|all`. The seed gives the first flagship a second location.
- A new location's scenario pricing answers are the first location's, scaled by the regional price level of the new ZIP over the first one's (`_shared/marketAdjust.ts`). The server's copy of the regional levels (`_shared/marketMultipliers.ts`) is GENERATED: run `node scripts/syncMarketMultipliers.mjs` whenever `src/lib/marketPricingData.ts` or `zipCodeData.ts` changes. `supabase/seed/seedSdcLocations.ts` makes 50 live (non-demo) locations under iw@sdcarealty.com (`--remove` deletes them); they show in real results and count toward the thin-market rule.
- Customer-painter messages (`job-messages`) can be reported and blocked. A block turns messaging off for ONE job, per side
  (`customer_blocked_messages` / `painter_blocked_messages` on `quote_selections`; the job itself carries on, and the other person is never told who
  blocked). A report is stored in `message_reports` (server-only, with a snapshot of the recent thread) and emailed to the owner. The rules live in
  `_shared/jobMessages.ts` (`canSendMessages`, `cleanReport`); `npm run check:messaging` covers them.
- The chat estimator is tested two ways: `npm run check:estimator` (scripted conversations, must pass) and `npm run sim:estimator -- <count> <seed>` (simulated customers
  with side questions, tangents and vague answers; it flags ignored questions, paint questions before scope, plural bugs, dead ends). Customer questions (paint supply,
  duration, licensing, furniture, warranty, cost) are answered in `chatEstimator/faq.ts` and then the pending question is repeated. The paint line is ONE
  question (`paint_brand`, asked after the job itself) that settles brand, grade and finish; a customer who names a brand first is not asked again.
- **Details check before the price:** `review-conversation` also compares the whole chat with what was recorded and reports mismatches; `chatEstimator/detailsCheck.ts` writes the questions and applies the answers (the AI never changes a value itself). An answer that opens new work (closets, a fence) runs that topic's questions before the price (`checkFollowUp`). More than 8 mismatches starts the chat over; sizes no real job has are refused without the AI (`chatEstimator/plausibility.ts`), and the review's `absurd` verdict is never overridden. If the review fails or times out, the price goes out unchecked. A new recorded field worth checking goes in both `recordedDetails`/`changeFor` and the function's `FIELDS`.
- **No job without the estimator:** only the service role inserts into `quote_selections` (never add an anon insert policy), and `submit-quote-claim` re-checks every claim on the server (`_shared/jobCheck.ts`: a conversation is required, size limits, an AI "is this real" check, a per-address rate limit).
- **The server prices every job:** `painter-results` and `submit-quote-claim` never take a price from the browser. They run the estimator's own code, bundled into
  `supabase/functions/_shared/priceEngine.js` (GENERATED, from `src/lib/pricing/priceJob.ts` and what it imports). **After changing anything that affects a price or the job
  summary, run `npm run sync:pricing` and redeploy both functions** (`check:estimator` fails while the copy is stale). A signed price also covers the job details it was
  worked out from, and the answers and price lines painters see are rebuilt from those on the server.
- Coats: a surface that gets ONE coat (same color going back on, or a refresher) is ~85% of a repaint (`ONE_COAT_FACTOR`), spot touch ups next to real work ~70% (`TOUCH_UP_FACTOR`),
  both in `estimateEngine.ts`. Said room by room it is `ctx.roomTreatments` (blended by wall area in `interiorTreatmentBlend`), said for a part it is `ctx.areaTreatments` (by price-line key).
  Exteriors stay 100% unless one coat/a refresher is asked for outright ("same color" does not count outside). There is no touch-up tier: a touch-up-ONLY request is told we don't do that.
  Readers: `chatEstimator/treatments.ts` (tiers) and `chatEstimator/jobParts.ts` (a request that names 2+ kinds of work gets one consistent scope: only what was named is priced).
  `npm run sim:combos -- <count> <seed>` plays mixed jobs (a door, a chair and one side's soffit; a room plus stair railings...) and flags dropped or invented parts.
- The public painting feed (`/feed`, `src/pages/Feed.tsx`, `supabase/functions/news-feed`) mixes painting articles (free RSS feeds, parsed in `_shared/newsFeed.ts`,
  excerpt + link only), featured 5-star painters with a gallery photo, and customer reviews. **It is the one place that shows demonstration painters to the public**:
  `news-feed` includes `is_demo` painters unless the secret `FEED_INCLUDE_DEMO` is `false` (`supabase secrets set FEED_INCLUDE_DEMO=false`): switch it once real painters
  have real reviews. `npm run check:feed` tests the article parsing against the live feeds' shapes.
