/// <reference types="astro/client" />

// Bindings and vars come from wrangler.jsonc via `npm run types` (worker-configuration.d.ts);
// secrets are declared here.
declare namespace Cloudflare {
  interface Env {
    RESEND_API_KEY?: string;
  }
}
