CREATE TABLE IF NOT EXISTS shipsite_contact_messages (
  id TEXT PRIMARY KEY,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  email TEXT,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_contact_created ON shipsite_contact_messages(created_at);

CREATE TABLE IF NOT EXISTS shipsite_contact_rate (
  ip_hash TEXT PRIMARY KEY,
  hour_key TEXT NOT NULL,
  count INTEGER NOT NULL
);
