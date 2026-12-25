-- A customer who is not signed in chooses a password when they claim a price. The account is only created once they confirm their email,
-- and the deposit cannot be paid until then. Their link never expires, so the request is kept here (the same pattern as
-- painter_signup_requests) instead of using the sign-in service's own confirmation links, which do expire.
ALTER TABLE quote_selections ADD COLUMN IF NOT EXISTS customer_account_required BOOLEAN NOT NULL DEFAULT FALSE;

CREATE TABLE IF NOT EXISTS customer_signup_requests (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  job_id UUID NOT NULL REFERENCES quote_selections(id) ON DELETE CASCADE,
  email TEXT NOT NULL,               -- stored lower case
  token_hash TEXT NOT NULL UNIQUE,   -- sha256 of the emailed token; the token itself is never stored
  password_hash TEXT NOT NULL,       -- bcrypt; plaintext password is never stored
  display_name TEXT,
  phone TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_customer_signup_requests_email ON customer_signup_requests(email);
CREATE INDEX IF NOT EXISTS idx_customer_signup_requests_job ON customer_signup_requests(job_id);

ALTER TABLE customer_signup_requests ENABLE ROW LEVEL SECURITY;
-- No policies at all: only the service role (edge functions) can touch this table.
