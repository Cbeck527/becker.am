# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

```bash
# Development
npm run dev          # Start dev server with Turbopack
npm run build        # Build for production
npm run preview      # Build and preview Cloudflare deployment locally
npm run deploy       # Build and deploy to Cloudflare (staging)
npm run type-check   # Generate Wrangler types and run TypeScript type checking
npm run lint         # Run Biome linter and formatter checks
```

## Environments & Deployment

### URLs

- **Development**: http://localhost:3000
- **Staging**: https://staging.becker.am
- **Production**: https://becker.am (www.* redirects to apex)

### Guidelines

- Use Chrome MCP to view the website interactively in all environments
- Before interacting with local development:
  - Check if the dev server is running
  - If not started, PAUSE and ask user to start it
- **Ask before deploying to staging**
- **NEVER deploy to production**

## Architecture Overview

Next.js 15 application deployed to **Cloudflare Workers** via `@opennextjs/cloudflare`.

### Key Technologies

- Next.js 15.5.3 with React 19
- TypeScript with strict mode
- Tailwind CSS v4 + 98.css (Windows 98 UI library)
- Cloudflare Workers deployment
- Wrangler for Cloudflare tooling

### Project Structure

- **App Router**: Using `app/` directory
- **Components**: Reusable UI in `components/`
- **Styling**: CSS Modules + Tailwind + 98.css
- **Fonts**: MSW98UI font in `public/fonts/`, DOS font local to `components/cmd/`
- **Path Alias**: `@/*` maps to `./*` (project root)

### Component Architecture

- `Nav` component wraps navigation in Windows 98 window styling
- `Window` component creates Windows 98-style windows with title bars and customizable buttons
- `Cmd` component simulates MS-DOS Prompt using custom DOS VGA font
- `Socials` component displays social media links
- Components use composition pattern: `Cmd` wraps `Window`, `Nav` uses `Window` and `NavButton`

### Design System

- **Theme**: Windows 98/retro computing aesthetic
- **Background**: Teal (#008080)
- **Typography**: MSW98UI font for UI elements, DOS VGA font for command prompt
- **98.css**: Provides authentic Windows 98 UI elements (buttons, windows, title bars)
- **Disabled buttons**: Custom SVG backgrounds for disabled close/minimize buttons

### Important Configuration

- **Trailing Slashes**: Enabled (`trailingSlash: true`)
- **React Strict Mode**: Enabled
- **Cloudflare**: Uses `open-next.config.ts` for deployment configuration
- **Biome**: Single quotes, 101 character line width, semicolons required

### Code Quality

- **Linting/Formatting**: Biome handles both (configured in biome.json)
- **Quote Style**: Single quotes enforced by Biome
- **Type Checking**: Run `npm run type-check` to generate Wrangler types and verify TypeScript
- **Line Width**: 101 characters
- **No testing framework configured**
