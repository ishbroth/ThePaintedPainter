-- Painter Credit and deposit refunds.
--
-- A customer whose contract falls through asks for a refund from a button in their emails / dashboard (request-refund). The owner is emailed
-- and either declines or offers; the customer then chooses ONE of three (refund-options):
--   * cash refund of 90% of the deposit (through Stripe, from the owner's Stripe account),
--   * Painter Credit worth 110% of the deposit, kept on the account and used on the deposit of a later job,
--   * Re-book: the same job and price for 3 months, the paid deposit kept as 100% credit, the first painter left out.
--
-- customer_credits is a ledger (positive = credit issued, negative = credit used), so the balance can always be audited.
-- refund_requests is server-only: customers and painters never read it directly.

CREATE TABLE IF NOT EXISTS customer_credits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  amount_cents INTEGER NOT NULL CHECK (amount_cents <> 0),
  kind TEXT NOT NULL CHECK (kind IN ('refund_credit', 'rebook', 'applied', 'refund_credit_back')),
  job_id UUID REFERENCES quote_selections(id) ON DELETE SET NULL,
  request_id UUID,
  note TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS customer_credits_customer_idx ON customer_credits (customer_id);
-- a job's deposit uses its credit once, and one refund request issues its credit once (replays and double clicks change nothing)
CREATE UNIQUE INDEX IF NOT EXISTS customer_credits_applied_once ON customer_credits (job_id) WHERE kind = 'applied';
CREATE UNIQUE INDEX IF NOT EXISTS customer_credits_issued_once ON customer_credits (request_id, kind) WHERE request_id IS NOT NULL;

ALTER TABLE customer_credits ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Customers read their own credits" ON customer_credits;
CREATE POLICY "Customers read their own credits" ON customer_credits FOR SELECT USING (customer_id = auth.uid());

CREATE TABLE IF NOT EXISTS refund_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id UUID NOT NULL REFERENCES quote_selections(id) ON DELETE CASCADE,
  customer_id UUID,
  painter_id UUID,
  reason TEXT NOT NULL CHECK (reason IN ('no_work_no_payment', 'painter_did_not_complete', 'customer_relieved_painter', 'unsatisfied')),
  remarks TEXT,
  status TEXT NOT NULL DEFAULT 'requested' CHECK (status IN ('requested', 'declined', 'offered', 'processing', 'refunded', 'credited', 'rebooked')),
  -- what the customer paid for the deposit: all of it, the part that went through Stripe, and the part that was Painter Credit
  deposit_cents INTEGER NOT NULL,
  cash_cents INTEGER NOT NULL,
  credit_used_cents INTEGER NOT NULL DEFAULT 0,
  -- what the owner approves (the whole deposit unless he lowers it); the three choices are worked out from this
  offer_base_cents INTEGER,
  owner_message TEXT,
  offer_token UUID NOT NULL DEFAULT gen_random_uuid(),
  offered_at TIMESTAMP WITH TIME ZONE,
  expires_at TIMESTAMP WITH TIME ZONE,
  resolved_at TIMESTAMP WITH TIME ZONE,
  stripe_refund_id TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS refund_requests_job_idx ON refund_requests (job_id);
CREATE UNIQUE INDEX IF NOT EXISTS refund_requests_offer_token_idx ON refund_requests (offer_token);
-- one request at a time per job; a declined or finished one frees the job for another
CREATE UNIQUE INDEX IF NOT EXISTS refund_requests_one_open_per_job ON refund_requests (job_id) WHERE status IN ('requested', 'offered', 'processing');

-- no policies on purpose: only the server (service role) reads or writes these
ALTER TABLE refund_requests ENABLE ROW LEVEL SECURITY;

-- On the job: what part of the deposit was paid by card and what part was Painter Credit (set when the deposit is paid), and the credit
-- held for a deposit that is being paid right now.
ALTER TABLE quote_selections
  ADD COLUMN IF NOT EXISTS credit_applied_cents INTEGER NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS deposit_cash_cents INTEGER,
  ADD COLUMN IF NOT EXISTS cancel_reason TEXT;
