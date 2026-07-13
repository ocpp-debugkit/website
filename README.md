# OCPP DebugKit — Website

[![CI](https://github.com/ocpp-debugkit/website/actions/workflows/ci.yml/badge.svg)](https://github.com/ocpp-debugkit/website/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

The front door for the **OCPP DebugKit** ecosystem: the marketing site, the
documentation, and the in-browser trace **inspector** — a zero-install tool that
parses OCPP traces, detects failures, and generates reports entirely in your
browser.

This is a [Next.js](https://nextjs.org) app. The inspector is powered by the
published [`@ocpp-debugkit/toolkit`](https://www.npmjs.com/package/@ocpp-debugkit/toolkit)
npm package — the site depends on the released library, not on a workspace build.

## The ecosystem

OCPP DebugKit is two independent products that share one trace format:

| Project | Language | Surface | Role |
| --- | --- | --- | --- |
| [`toolkit`](https://github.com/ocpp-debugkit/toolkit) | TypeScript | npm library · CLI · web inspector | Parse, analyze, and report OCPP traces anywhere |
| [`studio`](https://github.com/ocpp-debugkit/studio) | Zig | native desktop app | Live capture, native performance, OS integration |

This repository is the shared website for both.

## Local development

Requires [Node.js](https://nodejs.org) 20+ and [pnpm](https://pnpm.io) 10+.

```bash
pnpm install       # install dependencies (pulls @ocpp-debugkit/toolkit from npm)
pnpm dev           # start the dev server at http://localhost:3000
pnpm build         # production build
pnpm typecheck     # TypeScript type checking
pnpm lint          # ESLint
pnpm test:e2e      # Playwright end-to-end tests
```

## Structure

```
src/app/
├── page.tsx            # Landing page
├── layout.tsx          # Root layout
├── inspector/          # In-browser trace inspector (client-side)
└── docs/               # Documentation pages
tests/                  # Playwright end-to-end specs
```

## Deployment

The site deploys to [Vercel](https://vercel.com). Pushes to `main` publish to
production; pull requests get preview deployments.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and our
[Code of Conduct](CODE_OF_CONDUCT.md). Contributors using AI coding agents should
point them at [AGENTS.md](AGENTS.md).

Issues about the **library** belong in the
[`toolkit`](https://github.com/ocpp-debugkit/toolkit) repo, and issues about the
**native app** belong in [`studio`](https://github.com/ocpp-debugkit/studio).

## License

[Apache 2.0](LICENSE) © OCPP DebugKit Contributors
