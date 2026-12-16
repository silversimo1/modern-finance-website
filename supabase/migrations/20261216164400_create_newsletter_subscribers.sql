/*
# Create newsletter_subscribers table

1. New Tables
- `newsletter_subscribers`
  - `id` (uuid, primary key, auto-generated)
  - `email` (text, unique, not null) — subscriber email address
  - `created_at` (timestamptz, default now)

2. Security
- Enable RLS on `newsletter_subscribers`.
- Grant INSERT only to `anon` and `authenticated` (visitors subscribe without an account).
- No SELECT/UPDATE/DELETE policies for anon: subscribers can only add themselves; reading the list is not exposed through the Data API.
- Column-restricted INSERT grant (email only) so clients cannot touch other columns.

3. Notes
- Single-tenant, no-auth app: policies target `anon, authenticated`.
- Unique constraint on email prevents duplicate subscriptions.
*/

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

GRANT INSERT (email) ON newsletter_subscribers TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can subscribe" ON newsletter_subscribers;
CREATE POLICY "Anyone can subscribe"
ON newsletter_subscribers FOR INSERT
TO anon, authenticated
WITH CHECK (true);
