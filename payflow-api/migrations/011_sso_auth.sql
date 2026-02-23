-- Migration 011: SSO Auth — drop password/email-verify columns, add OAuth columns
-- Replace email/password auth with Google + Apple Sign-In

ALTER TABLE users
  DROP COLUMN IF EXISTS password_hash,
  ADD COLUMN IF NOT EXISTS google_id VARCHAR(255) UNIQUE,
  ADD COLUMN IF NOT EXISTS apple_id VARCHAR(255) UNIQUE,
  ADD COLUMN IF NOT EXISTS oauth_provider VARCHAR(20)
    CHECK (oauth_provider IN ('google', 'apple')),
  ADD COLUMN IF NOT EXISTS display_name VARCHAR(200),
  ALTER COLUMN email_verified SET DEFAULT TRUE;

UPDATE users SET email_verified = TRUE WHERE email_verified IS FALSE;

CREATE INDEX IF NOT EXISTS idx_users_google_id ON users(google_id) WHERE google_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_users_apple_id ON users(apple_id) WHERE apple_id IS NOT NULL;
