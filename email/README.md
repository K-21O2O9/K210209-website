# K210209 Studios — free email relay setup

This Google Apps Script relay sends **forum moderation alerts** to the fixed studio inbox `k210209.studios@gmail.com`. It uses the Gmail account that deploys the script, so there is no paid email domain or API key.

## 1. Create the relay

1. Sign in to Google as `k210209.studios@gmail.com`.
2. Open https://script.google.com/home/projects/create
3. Replace the starter code with the contents of [Code.gs](./Code.gs).
4. Save the project as **K210209 Studios Email Relay**.

## 2. Deploy it

1. Choose **Deploy → New deployment**.
2. Select **Web app**.
3. Set **Execute as** to **Me**.
4. Set **Who has access** to **Anyone** so website visitors do not need to sign in to Google.
5. Deploy and approve Google's mail-sending permission.
6. Copy the deployed URL ending in `/exec`.

The endpoint is public, but the script can only send to the fixed studio inbox. It enforces a global cooldown and a maximum of 20 alerts per UTC day. Do not change it to accept arbitrary recipients.

## 3. Connect the website

In the repository's `index.html`, find:

```js
window.K210209_EMAIL_ENDPOINT = "";
```

Paste the deployed `/exec` URL between the quotes, then commit and deploy the website.

The browser sends the alert as a fire-and-forget request because Apps Script web-app responses do not provide a dependable cross-origin response channel. Check the Gmail inbox and the Apps Script **Executions** page to confirm delivery.

## Important limitations

- This relay is for **moderation notifications only**. It does not replace Supabase Auth's signup/verification emails or fix Supabase's email rate limit.
- On a free Gmail account, Google currently documents a quota of 100 email recipients per day for Apps Script; this relay deliberately caps itself at 20 alerts per day. Quotas can change. See https://developers.google.com/apps-script/guides/services/quotas
- The sender will use the Gmail account's address with the display name **K210209 Studios**. It does not create a genuine `no-reply@yourdomain.com` address.
- When a custom domain is purchased later, use a domain-authenticated email provider (for example, Resend) for branded sender addresses and Supabase Auth SMTP. The website's email endpoint remains configurable so the provider can be switched without rewriting the moderation logic.
