/*
# Create contact_messages table

1. New Tables
- `contact_messages`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) — sender's name
  - `email` (text, not null) — reply-to address
  - `topic` (text, not null) — form dropdown selection
  - `message` (text, not null) — message body
  - `created_at` (timestamptz, default now)

2. Security
- Enable RLS; INSERT-only policy for anon, authenticated (anyone can send a message).
- No SELECT/UPDATE/DELETE grants: messages are write-only from the client.
- Column-restricted INSERT grant on the five client-provided columns.

3. Notes
- Admin/owner reads happen with service_role (bypasses RLS) if ever needed.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  topic text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

REVOKE SELECT, UPDATE, DELETE ON contact_messages FROM anon, authenticated;

GRANT INSERT (name, email, topic, message) ON contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can send a message" ON contact_messages;
CREATE POLICY "Anyone can send a message"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);
