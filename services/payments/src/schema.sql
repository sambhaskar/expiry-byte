CREATE TABLE IF NOT EXISTS payment_orders (
  id TEXT PRIMARY KEY,
  request_key UUID NOT NULL UNIQUE,
  token_hash TEXT NOT NULL,
  fingerprint TEXT NOT NULL,
  amount_paise INTEGER NOT NULL CHECK (amount_paise > 0),
  currency TEXT NOT NULL CHECK (currency = 'INR'),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid')),
  items JSONB NOT NULL,
  customer JSONB NOT NULL,
  payment_session_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  paid_at TIMESTAMPTZ
);
CREATE TABLE IF NOT EXISTS payment_receipts (
  payment_id TEXT PRIMARY KEY,
  order_id TEXT NOT NULL REFERENCES payment_orders(id),
  received_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS payment_webhook_events (
  event_key TEXT PRIMARY KEY,
  order_id TEXT NOT NULL REFERENCES payment_orders(id),
  received_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Existing orders were all sandbox orders before production support.
ALTER TABLE payment_orders ADD COLUMN IF NOT EXISTS mode TEXT NOT NULL DEFAULT 'sandbox' CHECK(mode IN ('sandbox','production'));
CREATE INDEX IF NOT EXISTS payment_orders_environment ON payment_orders(mode,created_at DESC);

-- Download access emails: confirmation sent once, and extra hashed access tokens that let a buyer re-open their order from an emailed link.
ALTER TABLE payment_orders ADD COLUMN IF NOT EXISTS confirmation_sent_at TIMESTAMPTZ;
CREATE TABLE IF NOT EXISTS order_access_tokens (
  token_hash TEXT PRIMARY KEY,
  order_id TEXT NOT NULL REFERENCES payment_orders(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at TIMESTAMPTZ NOT NULL
);
CREATE INDEX IF NOT EXISTS order_access_tokens_order ON order_access_tokens(order_id);
