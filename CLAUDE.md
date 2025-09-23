# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

```bash
# Development
npm run dev          # Start dev server with Turbopack
npm run build        # Build for production (static export to dist/)
npm run start        # Start production server
npm run lint         # Run Biome linter and formatter checks
npm run tsc          # Run TypeScript type checking
```

## Architecture Overview

This is a **static Next.js site** with a Windows 98 retro theme, configured for static HTML export.

### Key Technologies

- Next.js 15.3.3 with React 19
- TypeScript with strict mode
- Tailwind CSS v4 + 98.css (Windows 98 UI library)
- Static site generation (output: "export")

### Project Structure

- **Pages Router**: Using `src/pages/` (not App Router)
- **Components**: Reusable UI in `src/components/`
- **Styling**: CSS Modules + Tailwind + 98.css
- **Fonts**: Custom retro fonts in `src/styles/fonts/`
- **Build Output**: `dist/` directory (not `.next/`)

### Component Architecture

- `Layout` component wraps all pages with Windows 98 window styling
- `Window` component creates draggable Windows 98-style windows
- `Nav` and `NavButton` handle navigation with retro styling
- `Cmd` component simulates a command prompt interface

### Important Configuration

- **Static Export**: `output: "export"` in next.config.ts
- **Images**: Unoptimized for static compatibility
- **Path Alias**: `@/*` maps to `./src/*`
- **Trailing Slashes**: Enabled for static hosting

### Design Constraints

- Maintain Windows 98/retro computing aesthetic
- Use teal background (#008080) as base
- Leverage 98.css classes for authentic UI elements
- Use module CSS for component-specific styles

### Component Patterns

- TypeScript interfaces for all component props
- Default props using destructuring patterns
- CSS Modules for component-specific styles (e.g., `styles.module.css`)
- Composition pattern: components wrap other components for consistent theming

### Code Quality

- **Linting/Formatting**: Biome handles both (configured in biome.json)
- **Type Checking**: Run `npm run tsc` to verify TypeScript types
- **Quote Style**: Double quotes enforced by Biome

### Notes

- No testing framework is currently configured
- Personal portfolio site for becker.am
- Static images organized in `src/images/` by category (photography, projects, socials, talks)
