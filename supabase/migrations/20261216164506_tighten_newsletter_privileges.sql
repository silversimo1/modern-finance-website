/*
# Tighten newsletter_subscribers privileges

1. Modified Tables
- `newsletter_subscribers`: revoke broad SELECT/UPDATE/DELETE from anon and authenticated.
  The default Data API grants gave full CRUD to these roles, but the app only needs
  INSERT (subscribe). No policy ever allowed reading, but grants should also reflect intent.

2. Security changes
- REVOKE SELECT, UPDATE, DELETE on newsletter_subscribers from anon, authenticated.
- Keep column-restricted INSERT (email only) for anon, authenticated.
- RLS remains enabled; the INSERT-only policy "Anyone can subscribe" stays as is.

3. Notes
- Subscribers cannot read, modify, or delete rows — only add themselves.
- service_role (edge functions / admin) bypasses RLS and is unaffected.
*/

REVOKE SELECT, UPDATE, DELETE ON newsletter_subscribers FROM anon, authenticated;

GRANT INSERT (email) ON newsletter_subscribers TO anon, authenticated;
