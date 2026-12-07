# CLAUDE.md — Hongix site

## Read this first
**[`SPEC.md`](./SPEC.md) is the brand constitution.** Read it before making ANY
change to copy, color, layout, pricing, or components. Every decision must
reinforce the positioning:

> "The design partner ambitious startups hire before building an in-house design team."

Before shipping any change, run the positioning test: *does this make Hongix feel
more premium, trustworthy, strategic, and founder-friendly?* If a change conflicts
with SPEC.md, **the positioning wins** — flag the conflict, don't ship it.

Hongix is currently a one-person studio: Gitta designs and builds everything and is the
only person shown anywhere (SPEC.md "Current Setup"). Founder-led, solo wording is correct.

Hard rules from the constitution (common violations to avoid):
- Never say "AI-powered" or "discount/sale". "Unlimited requests/revisions" is fine as
  standard design-subscription marketing language (competitors like DesignJoy use it).
- Sell outcomes (momentum, launches, conversion), not deliverables (Figma files, graphics).
- Pricing (Dec 2026): US$2,999 standard · US$1,999 Founding Partner (6 calendar months from start; pause doesn't extend, cancel ends it;
  2 partners at a time, case study in return) · US$499 1-Week Pilot (credited) ·
  75% first-week refund (new partners who skip the pilot, within 7 days) · free design teardown as the free entry · website builds (Framer/Webflow) included, complex dev quoted per project (no public price; US$1,500 internal floor). USD only.
  A struck-through standard price is fine. Full rules in SPEC.md "Pricing Strategy".
- Tone: calm, confident, understated (Apple/Linear/Vercel/Stripe) — never loud/salesy/cheap.

## Project
Vite static site → Cloudflare Pages (project `hongix`) → **hongix.com**.
Built from the Hongix Design System; React is vendored as a global.

- Dev: `npm run dev` · Build: `npm run build` · Preview: `npm run preview`
- `npm run build` runs `vite build` **then `node prerender.mjs`** (headless Chromium
  snapshots the rendered app into `dist/index.html` for SEO). Always build before
  deploying so crawlers get rendered content; the client JS still hydrates on load.
- Deploy: `git push origin main` — Cloudflare Pages builds and deploys it. (A direct
  `npx wrangler pages deploy dist --project-name hongix --branch main` also goes live,
  but the next git build replaces it; use it only as an emergency restore.)
- Blog posts live in Notion ("Hongix Blog DB", Status = Published); the build fails
  on CI if Notion can't be reached, so the last good deploy stays live.
- IndexNow (Bing, Yandex, Naver): after a deploy is live, run `npm run indexnow` to submit every
  sitemap URL (`npm run indexnow -- / /work/` submits only those paths). The key file is `public/<key>.txt`; the key is public by design. Google doesn't use it.
- Config to edit: `src/config.js` (`WAITLIST_ENDPOINT`, `CAL_LINK`).
- Sections live in `src/sections/Sections1–4.jsx`; page order in `src/main.jsx`.
- Waitlist backend: `functions/api/waitlist.js` (Pages Function → Notion "Hongix Waitlist" DB + Resend email; secrets in CF Pages). `apps-script/` is retired.

## Architecture note
`public/vendor/` holds React/ReactDOM UMD + the design-system bundle, loaded as
classic scripts in `index.html` so `window.React` / `window.HongixDesignSystem_ffb926`
exist before the app module runs. JSX compiles to classic `React.createElement`
against the global (no `@vitejs/plugin-react`). Don't add `import React`.
