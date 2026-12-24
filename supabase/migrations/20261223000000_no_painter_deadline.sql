-- A job claimed where no painter was in range has 48 hours to be accepted, counted from the customer's submission. offer_sent_at can't
-- measure that: it restarts every time the job is offered to another newly approved painter. Cleared once a painter accepts, or once
-- every painter offered it declines (the customer then has their own 72 hours to choose).
ALTER TABLE quote_selections ADD COLUMN IF NOT EXISTS no_painter_deadline TIMESTAMP WITH TIME ZONE;

UPDATE quote_selections SET no_painter_deadline = offer_sent_at + INTERVAL '48 hours'
  WHERE status = 'searching_painter' AND no_painter_deadline IS NULL;
