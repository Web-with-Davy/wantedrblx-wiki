CREATE TABLE IF NOT EXISTS giveaway_entries (
  username_normalized TEXT PRIMARY KEY,
  username TEXT NOT NULL,
  submitted_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_giveaway_entries_submitted_at
  ON giveaway_entries (submitted_at);