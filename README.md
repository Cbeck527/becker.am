# becker.am

Personal site built with Astro, React islands, Tailwind CSS v4, and 98.css.

## Runtime requirements

- Node.js `22.12.0` (see `.nvmrc`)
- pnpm `10.x`

## Local development

Install dependencies:

```bash
pnpm install
```

Start dev server:

```bash
pnpm run dev
```

## Scripts

- `pnpm run dev` — start Astro dev server
- `pnpm run build` — create static build in `dist/`
- `pnpm run preview` — build and run local Wrangler preview
- `pnpm run type-check` — `astro sync && astro check && tsc --noEmit`
- `pnpm run lint` — run oxlint
- `pnpm run format:check` — run oxfmt check
- `pnpm run test:e2e` — run Playwright smoke tests

## Deployment

This project deploys static output (`dist/`) to Cloudflare using Wrangler.

- Staging deploy: `pnpm run deploy`
- Production deploy: `pnpm run deploy:production`

Wrangler environment routes are configured in `wrangler.jsonc`.

## Notes

- URL behavior preserves trailing slashes (`trailingSlash: 'always'`).
- Interactive features (CV tabs and photo viewer) are React islands.
- Legacy Next.js assets not used by the Astro app are archived in:
  - `src/assets/archive/legacy-next/`
