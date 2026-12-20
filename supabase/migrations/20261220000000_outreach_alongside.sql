-- A Mystery Painter job in a market with fewer painters than MARKET_NETWORK_TARGET (_shared/networkTarget.ts) is offered to the network
-- AND to outside companies. A painter who signs up from that invitation can still be offered the job while it is open (offer_sent).
ALTER TABLE quote_selections
  ADD COLUMN IF NOT EXISTS outreach_alongside BOOLEAN NOT NULL DEFAULT false;
