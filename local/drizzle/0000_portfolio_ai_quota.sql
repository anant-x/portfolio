CREATE TABLE IF NOT EXISTS portfolio_ai_quota (
  quota_key TEXT PRIMARY KEY,
  hits INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);
