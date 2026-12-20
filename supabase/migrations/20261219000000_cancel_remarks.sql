-- What a customer said when they cancelled a contract before paying the deposit (cancel_reason, added with the refunds, holds the reason they chose).
ALTER TABLE quote_selections
  ADD COLUMN IF NOT EXISTS cancel_remarks TEXT;
