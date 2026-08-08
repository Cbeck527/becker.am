# Repository Guidelines

## Project Structure & Module Organization

This is a statically built Astro site with small React islands. Routes live in `src/pages/`;
dynamic detail pages use `[slug].astro`, with records in `src/data/`. Shared layouts belong in
`src/layouts/`, React UI in `src/components/`, browser behavior in `src/scripts/`, and helpers in
`src/lib/`. Keep shared styles in `src/styles/` and component CSS modules beside their TSX files.
Import optimized images from `src/assets/`; unchanged fonts, icons, and PDFs belong in `public/`.
Playwright tests live in `tests/e2e/`.

## Architecture Guidelines

Keep pages static unless interaction requires client state. Reuse Astro, React, Tailwind, and 98.css
before adding packages or abstractions. Prefer the smallest complete solution; remove obsolete
paths instead of adding compatibility shims. Preserve trailing-slash routes and accessible keyboard
and dialog behavior.

## Build, Test, and Development Commands

- `nix develop` enters the pinned Node.js 24 and pnpm shell.
- `pnpm install` installs the locked dependencies.
- `pnpm run dev` starts Astro's local development server.
- `pnpm run format:check && pnpm run lint && pnpm run type-check` runs the main static checks.
- `pnpm run build` generates the production site in ignored `dist/`.
- `pnpm run test:e2e` starts the configured server and runs Playwright in Chromium.
- `pnpm run preview` builds and serves the Cloudflare Worker locally.

## Coding Style & Naming Conventions

Prettier is authoritative: use two-space indentation, single quotes, semicolons, and the configured
101-column width. Run `pnpm run format` for fixes and Oxlint for linting. TypeScript is strict;
prefer explicit types and `@/` imports. Use PascalCase for React symbols, camelCase for functions
and files such as `navButton.tsx`, and kebab-case for content slugs.

## Testing Guidelines

Name browser specs `*.spec.ts` and use behavior-focused titles. Add targeted tests for changed
routes, interactions, responsive layout, or accessibility behavior. There is no numeric coverage
gate, but user-visible changes need proportionate Playwright coverage. Run all checks before a PR.

## Commit & Pull Request Guidelines

Use short, imperative Conventional Commit subjects such as `feat:`, `fix:`, `refactor:`, and
`chore:`. Keep commits focused. PRs should explain the result, link the issue, list checks run, and
include before/after screenshots for visual changes. Commit `pnpm-lock.yaml` with dependency
updates, but never commit `dist/`, test artifacts, `.env*`, or credentials. Treat `pnpm run deploy`
and `pnpm run deploy:production` as explicit staging and production release actions.
