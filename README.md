# KatajaWorks

The company website: a contact point in Finnish and English.
Astro 7, static pages on Cloudflare Workers; the contact form is the one dynamic page.

| URL | File |
|---|---|
| `/`, `/en` | `src/pages/…/index.astro` → `src/components/Home.astro`, text in `src/content/home/<lang>.md` |
| `/tietosuoja`, `/en/privacy` | `src/components/Privacy.astro`, text in `src/content/privacy/<lang>.md` |
| `/contact` (POST) | `src/pages/contact.astro`: emails the message to `site.email`, never stores it |

Company details are in `src/site.ts`; the layout's and the form's text in both languages in
`src/i18n.ts`.

## Commands

```sh
npm install
npm run dev        # http://localhost:4321
npm run verify     # type check + build + smoke test (run before calling work done)
npm run deploy     # refuses placeholder settings, then builds and deploys
```

## Contact form

- Messages go to `site.email` with reply-to set to the visitor. In `EMAIL_MODE: "console"` they
  are only logged (development, and always in the smoke test).
- Spam protection: a hidden honeypot field, and Cloudflare's rate limit binding
  (`CONTACT_LIMIT` in `wrangler.jsonc`: 3 messages a minute per IP address). Nothing is stored.
- If spam gets through, add Cloudflare Turnstile.

## Going to production (once)

1. Fill in `src/site.ts`: the real `url` and `email`, and `businessId` once you have one. Check the texts in `src/content/`.
2. Verify a sending domain in [Resend](https://resend.com) (e.g. `mail.katajaworks.fi`) and set
   `EMAIL_FROM_ADDRESS` in `wrangler.jsonc` to an address on it.
3. `npx wrangler secret put RESEND_API_KEY --name katajaworks`
4. Set `EMAIL_MODE` to `"resend"` in `wrangler.jsonc`. For local development, override it with
   `EMAIL_MODE=console` in `.dev.vars` (not committed).
5. `npm run deploy`. It also connects the domain in `routes` (`wrangler.jsonc`); the domain must be
   an active zone in the same Cloudflare account.
