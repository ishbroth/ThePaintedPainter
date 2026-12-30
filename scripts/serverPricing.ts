// What the edge functions need from the estimator. `npm run sync:pricing` bundles this (and everything it imports from src/lib) into
// supabase/functions/_shared/priceEngine.js, so the server prices a job with the same code the browser does.
export { priceJob } from '../src/lib/pricing/priceJob';
export { buildResponseSummary } from '../src/lib/chatEstimator/responseSummary';
