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
