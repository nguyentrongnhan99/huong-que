CREATE TABLE IF NOT EXISTS voice_messages (
  id CHAR(48) PRIMARY KEY,
  mime VARCHAR(80) NOT NULL,
  audio MEDIUMBLOB NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS voice_rate_limits (
  client_hash CHAR(64) NOT NULL,
  hour_bucket CHAR(13) NOT NULL,
  attempts INT UNSIGNED NOT NULL DEFAULT 0,
  PRIMARY KEY (client_hash, hour_bucket)
);
