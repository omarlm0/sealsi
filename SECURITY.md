# Security notes

SEALSI is a static React site backed by Supabase (PostgREST + Auth). Client
request data is personal information (name, phone, e-mail, address), so the
dashboard and the `requests` table need real access control, not just a hidden
URL.

## What is implemented

- **RLS on `public.requests` and `public.request_events`.** Anonymous visitors
  can only insert a request; they cannot select, update or delete rows.
- **Public insert validation in Postgres** (`supabase/schema.sql`):
  - allowed keys and field types only, with length limits and a 20 KB payload cap;
  - `status = 'new'`, `note = ''` and `created_at = now()` forced by a trigger;
  - reference must match `SLS-YYYYMMDD-XXXX` and match `details.reference`;
  - orders require an integer carton count from 1 to 999 (demo limit); info
    requests require `audience` to be `professional` or `reseller`.
- **Column-level grants.** The authenticated API role can only update
  `status` and `note`; it cannot change client details or references.
- **Trigger functions** are not executable through the API
  (`REVOKE EXECUTE ... FROM PUBLIC, anon, authenticated`).
- **Audit trail.** Every status/note change is written by trigger to
  `public.request_events` with the authenticated actor id/e-mail.
- **No public delete.** Delete/retention cleanup is intentionally only done
  from the Supabase admin side (service role/SQL).
- **Browser client hardening.**
  - The publishable/anon key is public by design; no `service_role` key is
    ever shipped to the browser.
  - Auth and REST calls use `cache: 'no-store'`.
  - The session lives in `localStorage` (`sealsi-supabase-session`), so a
    strict CSP and XSS prevention matter.
  - Forms cap input lengths and the dashboard escapes all rendered values.
- **Strict CSP and security headers** for Vercel (`vercel.json`) and
  Netlify/Cloudflare Pages (`public/_headers`): `script-src 'self'` and
  `style-src 'self'` (the pre-paint bootstrap lives in `/lang-boot.js` and
  no-JS styles are in the stylesheet), HSTS, `nosniff`, `frame-ancestors
  'none'`, referrer and permissions policies, COOP/CORP. If you change
  `VITE_SUPABASE_URL`, update `connect-src` in both files. Verified in
  headless Edge against all FR/AR routes (no CSP or console errors).
- **Notifications.** The dashboard only reads requests through the
  authenticated REST API (RLS applies) and polls for new rows while open. The
  `notify-request` Edge Function is protected by Supabase's default JWT
  verification; the Resend API key stays in Supabase function secrets, never in
  `VITE_*` variables or the repo. E-mail notifications contain client personal
  data and are sent only to the configured team address.
- **Supply chain** kept small (no UI/analytics SDKs, self-hosted fonts) plus
  Dependabot for npm and GitHub Actions.

## Required settings outside the repo

Run these once in the Supabase dashboard (and repeat after any project move):

- **Authentication → Users:** create one account per team member, with
  **Auto Confirm User** checked. Do not share a single login.
- **Authentication → Sign In / Providers:** **disable public sign-ups**. If
  sign-ups are enabled, any stranger can become `authenticated` and read every
  request under the current policies.
- Enable **leaked-password protection** and keep e-mail confirmation enabled
  for any future users.
- Lock **URL Configuration** (Site URL + redirect URLs) to the production
  domain; don't leave wildcard redirects.
- Configure custom SMTP with **SPF/DKIM/DMARC** if password-reset e-mails are
  used; protect the contact Gmail account with 2FA.
- Turn on 2FA for Supabase, GitHub, the hosting account and the domain
  registrar. Never put the database password or a `service_role` key in
  `VITE_*` variables, the repo, or chat.
- Check database backups/PITR and the data region; sign the Supabase DPA if
  required.
- For e-mail notifications: keep `RESEND_API_KEY` only in Supabase function
  secrets, verify the sending domain in Resend (SPF/DKIM) before production, and
  restrict `NOTIFY_EMAIL` to the team inbox.

## Apply the hardened schema

The current `supabase/schema.sql` is safe to re-run in the **Supabase SQL
Editor**; it replaces the policies and adds constraints, validation triggers
and the audit table. Existing valid requests are kept.

After running it, test with the publishable key that:
1. inserting a valid request works from the form;
2. `GET /rest/v1/requests` as anon is denied;
3. the dashboard can log in, read requests, and only change `status`/`note`;
4. a `PATCH` that tries to change `details` is rejected.

## Host header verification

`vercel.json` covers Vercel. `public/_headers` covers Netlify and Cloudflare
Pages. For Nginx or another proxy, add the headers there, for example:

```nginx
add_header Content-Security-Policy "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://urssfqdpvubupfhjuehx.supabase.co; manifest-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests" always;
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-Frame-Options "DENY" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=()" always;
add_header Cross-Origin-Opener-Policy "same-origin" always;
add_header Cross-Origin-Resource-Policy "same-origin" always;
```

Verify with `curl -I https://your-domain/`, browser DevTools console (no CSP
violations), and securityheaders.com.

## Still recommended before collecting real leads

1. **Spam/abuse protection.** Anyone can still POST directly to
   `/rest/v1/requests` with the publishable key; database validation limits
   what they can store, but not how many requests they create. For production,
   put submissions behind a Supabase Edge Function or Cloudflare Worker that
   verifies Turnstile/CAPTCHA, rate-limits per IP and validates server-side,
   then inserts with a server-held key and remove the public insert grant.
2. **Role claim defense-in-depth.** Any authenticated user can read all
   requests. With sign-ups disabled that is the team only; to protect against
   an accidental extra account, add an `app_metadata.role = 'employer'` claim
   to each team user and require it in the RLS policies (set via Admin API).
3. **MFA / SSO.** The minimal login UI does not implement a Supabase MFA
   challenge. Put `/dashboard` behind Cloudflare Access or hosting SSO for a
   second layer, or implement TOTP (Supabase MFA) in the login flow.
4. **Session idle timeout** on shared devices and a password-reset UI.
5. **Data lifecycle.** The code sets `COMMERCE.dataRetentionMonths = 12`, but
   nothing deletes old rows yet. Schedule a cleanup/archive job and document
   the process for access/delete requests.
6. **Preview deployments** should not expose client data publicly; rely on
   RLS + login protection, and consider deployment protection for previews.
7. Replace the `[À COMPLÉTER]` legal fields and have the privacy policy
   reviewed before launch.

## Reporting

If a secret (database password, `service_role` key, GitHub/Supabase/host
account) is ever exposed: revoke/rotate it immediately in the provider
dashboard, invalidate sessions in Supabase Auth, review Auth and database
logs, and rotate any other credential stored alongside it. The publishable
key is not secret, but RLS policies must stay in place.
