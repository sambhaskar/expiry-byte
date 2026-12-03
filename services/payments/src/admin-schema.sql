CREATE TABLE IF NOT EXISTS admin_sessions (
  token_hash TEXT PRIMARY KEY,
  expires_at TIMESTAMPTZ NOT NULL
);
CREATE TABLE IF NOT EXISTS site_submissions (
  id BIGSERIAL PRIMARY KEY,
  request_id UUID NOT NULL UNIQUE,
  kind TEXT NOT NULL CHECK(kind IN ('feedback','contact')),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  details JSONB NOT NULL,
  status TEXT NOT NULL DEFAULT 'new' CHECK(status IN ('new','read','replied','archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS site_submissions_inbox ON site_submissions(kind,created_at DESC);
CREATE INDEX IF NOT EXISTS payment_orders_recent ON payment_orders(created_at DESC);
CREATE INDEX IF NOT EXISTS admin_session_expiry ON admin_sessions(expires_at);
