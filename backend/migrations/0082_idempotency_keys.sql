-- Atomic write idempotency ledger using integer Unix-ms timestamps (eliminating ISO format drift).
CREATE TABLE api_idempotency_keys (
  scope_key TEXT PRIMARY KEY,
  actor_scope TEXT NOT NULL,
  method TEXT NOT NULL,
  path TEXT NOT NULL,
  request_hash TEXT NOT NULL,
  state TEXT NOT NULL CHECK(state IN ('in_flight', 'completed')),
  response_status INTEGER,
  response_json TEXT,
  created_at_ms INTEGER NOT NULL,
  expires_at_ms INTEGER NOT NULL
);
CREATE INDEX idx_api_idempotency_expires ON api_idempotency_keys(expires_at_ms);
