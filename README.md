# becker.am

Personal site built with Astro, React islands, Tailwind CSS, and 98.css. Cloudflare serves the
generated site as static assets.

## Development

The Nix shell provides Node.js and pnpm:

```bash
nix develop
pnpm install
pnpm run dev
```

With direnv installed, `direnv allow` enters the same shell automatically.

## Checks

```bash
pnpm run format:check
pnpm run lint
pnpm run type-check
pnpm run build
pnpm run test:e2e
```

## Deployment

Wrangler reads the staging and production routes from `wrangler.jsonc`:

```bash
pnpm run deploy
pnpm run deploy:production
```

Both commands build `dist/` before deployment. Routes keep trailing slashes, and the CV tabs and
photo viewer are the only client-side React islands.
