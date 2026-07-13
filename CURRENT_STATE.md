# CURRENT_STATE.md

> Living document — updated inside every PR before merge.

## Current Version

`0.1.0` — initial repository, migrated from `toolkit/apps/web`.

## What's Done

- Repository scaffolded: Next.js 16 (App Router), Tailwind v4, strict TypeScript,
  ESLint, Playwright.
- Web app migrated from `toolkit/apps/web` — landing, root layout, inspector, and
  all docs pages — with **no behavior change**.
- The `/inspector` route now consumes the **published** `@ocpp-debugkit/toolkit`
  npm package (`^0.3.1`) instead of a workspace dependency, decoupling the site
  from the toolkit's build.
- CI: typecheck, lint, build, and Playwright end-to-end tests.
- Community docs and issue/PR templates.

## What's Next

- **Umbrella rework:** make the landing and docs cover **both** products —
  `toolkit` (library · CLI · web inspector) and `studio` (native desktop app) —
  including a Studio overview, a download/install page, and a refresh of the
  marketing content to the current toolkit version.
- **Go-live:** import the repo into Vercel; then retire the old
  `toolkit/apps/web` so this becomes the canonical site.

## Structure

```
src/app/
├── page.tsx            # Landing page
├── layout.tsx          # Root layout
├── inspector/page.tsx  # In-browser trace inspector (client-side)
└── docs/               # Documentation pages
tests/                  # Playwright end-to-end specs
```
