-- Jobs are created only by the server (submit-quote-claim and refunds, which use the service role and bypass row security).
-- This old policy let anyone holding the public key insert a job directly, skipping the estimator and every check on it.
DROP POLICY IF EXISTS "Allow anonymous inserts on quote_selections" ON quote_selections;
