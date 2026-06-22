CREATE TABLE IF NOT EXISTS platforms (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  supported_chains TEXT[],
  chain_count INT,
  tvl NUMERIC,
  audit_status TEXT,
  bridge_count INT,
  last_updated TIMESTAMP DEFAULT NOW()
);