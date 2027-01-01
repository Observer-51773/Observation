-- Observation shared article archive (Cloudflare D1)
-- Creates the article store without deleting existing data.
CREATE TABLE IF NOT EXISTS obs_store (
  kind TEXT NOT NULL CHECK (kind IN ('article', 'deleted_article')),
  id TEXT NOT NULL,
  payload TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (kind, id)
);
CREATE INDEX IF NOT EXISTS idx_obs_store_updated_at ON obs_store(updated_at);
