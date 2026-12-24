# Instructions for AI assistants

The KatajaWorks company website. Astro 7 + Cloudflare Workers, no database. Separate from the
hunting club sites (`../homepages`) on purpose: don't import from there or add club features.

- **Two languages, always both.** Visitors see Finnish (`/`) and English (`/en`). A new visible
  text goes into `src/i18n.ts` (or `src/content/<collection>/<lang>.md`) in both. There is no
  Swedish version on purpose; the front page only says we also serve in Swedish. Code,
  comments and docs are in English.
- A new page: a component taking `lang`, one tiny page file per language, its path in each
  language in `paths` (`src/i18n.ts`), and its paths get checked by `scripts/smoke.ts`
  automatically through `paths`.
- Static by default; only `src/pages/contact.astro` has `prerender = false`.
- Pages are built as `page.html` (`build.format: "file"`); internal links have no trailing slash.
- The contact form never stores messages. If what it collects changes, update the privacy
  notice (`src/content/privacy/*.md`) in both languages.
- Company details (domain, email, business ID) live only in `src/site.ts`.

## Before calling work done

`npm run verify` passes (type check, build, smoke test), and for visual changes check a page
in a browser on a phone width and a desktop width.
