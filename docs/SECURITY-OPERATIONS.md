# Security operations and deployment checklist

This document describes the controls present in this repository and the checks that must still be completed in the hosting and Supabase projects. A source-code review cannot certify the security of a live deployment or of database policies it cannot inspect.

## Controls implemented in this repository

- Consistent HTTPS, MIME-sniffing, referrer, permissions, opener, framing, and cross-domain policy headers.
- Route-specific Content Security Policies for the main website, legal page, and standalone games.
- Removal of the broad `unsafe-eval` permission from the repository's static-hosting policy.
- An explicit external script allowlist for the CDNs used by the site's HTML applications.
- A restricted game-proxy route allowlist, GET/HEAD-only methods, upstream timeout, HTML content-type validation, and a 2 MiB response limit.
- Bounds on URL-fragment state migration before data is written to browser storage.
- Server-side administrator-role checks in Supabase Edge Functions, rate-limit RPC checks, bounded request bodies, and generic error responses.
- Additional browser-side checks on pending idea moderation. These are usability/defence-in-depth controls, not a replacement for database Row Level Security.
- A fixed-recipient moderation email relay with a request-size limit, lock, cooldown, and daily send cap.
- A GitHub Actions workflow that runs the repository's static security assertions and syntax-checks inline JavaScript in HTML documents.

## Required checks in Cloudflare

Before publishing a Worker update:

1. Confirm the website Worker uses the correct static asset binding and route.
2. Deploy `workers/k210209-website.js` to the website Worker.
3. Deploy `workers/k210209-game-isolation.js` only to `k210209-game-isolation` using `wrangler.game-isolation.toml` (or the equivalent Cloudflare API upload). Enable its workers.dev subdomain and verify `https://k210209-game-isolation.k210209-studios.workers.dev/DWF1.html` returns the game document. Do not replace the website Worker with the proxy Worker.
4. Verify the main page, legal page, Forge 3D, Soniko, and all five proxied game routes over HTTPS.
5. In browser developer tools, inspect response headers and the Console/Network panels for CSP violations, blocked fonts, failed imports, and failed API requests.
6. Test the game overlay, full-screen exit, gamepad/autoplay behaviour, and save migration in a separate browser profile.
7. Confirm the hosting platform is not adding a second conflicting Content-Security-Policy or X-Frame-Options header.
8. Confirm the isolation Worker has no route or custom domain that maps it back onto the website's origin. Keep query-string redaction enabled in Worker observability.

The website currently needs inline JavaScript handlers and inline scripts. Consequently, the policy retains `'unsafe-inline'` for scripts. `'unsafe-eval'` has been removed. The next CSP improvement is to migrate inline handlers to registered event listeners and then adopt per-response nonces or script hashes; do not remove `'unsafe-inline'` until that migration is complete and tested.

## Required checks in Supabase

The repository contains Edge Functions that use a privileged server key. The key must exist only in Supabase Function secrets and must never be placed in browser code, Git history, logs, or client-visible responses.

Review these database objects in the Supabase project before relying on the features:

- `admin_roles`: only trusted administrators should be able to grant or change roles.
- `game_ideas`: public users may submit ideas, but only authorised administrators should approve or delete them.
- `user_restrictions`: users must only be able to read the restriction state needed for their own account; moderation writes must be administrator-only.
- `site_presence`: public clients must not be able to impersonate another authenticated user or read other visitors' records.
- `api_rate_limit` and `site_presence_ping_secure`: verify execute permissions, function ownership, and that untrusted clients cannot bypass the intended rate limits or supply arbitrary user IDs.
- Every Storage bucket: confirm public/private access, upload limits, MIME restrictions, and object policies match its purpose.

For every table and bucket, verify Row Level Security is enabled where appropriate and test policies using separate anonymous, ordinary-user, and administrator accounts. The browser's publishable key is not a secret and is safe to expose only when RLS and policies are correct.

Confirm that Edge Function secrets are configured using the expected environment variable names:
- `SUPABASE_URL`
- `SUPABASE_PUBLISHABLE_KEYS` (or the documented anon-key fallback)
- `SUPABASE_SECRET_KEYS` (or the documented service-role-key fallback)

Do not paste secret values into GitHub issues, browser consoles, or this repository.

## Required checks for the email relay

The Apps Script endpoint is intentionally public so the website can send moderation alerts without a user Google login. It can send only to the fixed studio inbox and has a global quota. This reduces abuse but does not make the endpoint private or immune to quota exhaustion.

- Keep the deployed script set to execute as the owner.
- Keep the recipient fixed in `email/Code.gs`; never accept a recipient from the browser.
- Review Apps Script executions and Gmail sent mail for unexpected activity.
- Rotate or disable the deployment if it is abused.
- Do not use this relay for account verification or password-reset messages.

## Known limitations and residual risks

- The main website still contains inline scripts and inline event handlers, so its CSP cannot yet use a nonce-only script policy.
- First-party game pages are routed through the dedicated `k210209-game-isolation.k210209-studios.workers.dev` origin. The iframe retains `allow-same-origin` because the games use localStorage, but the game document is no longer same-origin with the main website. Keep this separate origin: do not serve the website itself or authentication pages from it. Only the five explicit game paths are proxied. DWF and Blood-bound progress migration copies a small allowlist of game data; Blood-bound's configurable Supabase URL and key are deliberately excluded.
- Some HTML pages load third-party libraries from CDNs at runtime. A CDN outage or upstream change can affect those features; pin versions and self-host critical dependencies where practical.
- This repository does not contain the live Supabase database schema, RLS policies, Cloudflare dashboard settings, secret values, account email configuration, or deployed Apps Script properties. Those cannot be verified by inspecting GitHub.
- Browser-side role checks are not an authorisation boundary. Supabase RLS and server-side checks must independently reject unauthorised database mutations.
- The security audit is a regression check, not a penetration test, formal code audit, legal opinion, or guarantee against compromise.

## Incident response

If a credential is exposed, revoke or rotate it at the provider immediately, inspect recent usage, and remove it from the repository's current files. Rewriting Git history does not invalidate a leaked credential. If user data may have been exposed, preserve relevant logs, stop the affected integration if necessary, and follow applicable Mauritius data-protection notification and response requirements.
