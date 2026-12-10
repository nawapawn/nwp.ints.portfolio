# Astro + React Frontend Starter

A clean, reusable, production-ready frontend foundation built with **Astro 5**, **React 19**, **TypeScript (Strict)**, and **Tailwind CSS v4**, configured for **pnpm** and zero-config static deployment on **Vercel**.

## Architecture Highlights

- **Static-First + React Islands**: Uses Astro `output: 'static'` by default (no obsolete `hybrid` mode). Static content ships zero client JS; React components hydrate selectively (`client:load`, `client:idle`, `client:visible`, `client:media`).
- **Feature-Based Structure**: Separates `components/`, `features/`, `layouts/`, `pages/`, `data/`, `services/`, `lib/`, `types/`, `utils/`, and `styles/`.
- **Configurable Design System**: Semantic CSS custom properties in `src/styles/tokens.css` and `src/styles/themes.css` with Light/Dark mode and `prefers-reduced-motion` support.
- **Minimal Dependencies**: Installs only core packages by default. Add optional libraries (`zustand`, `@tanstack/react-query`, `react-hook-form`, `zod`, `gsap`, `lenis`, `@playwright/test`) only when a project requires them.

## Getting Started

```bash
pnpm install
pnpm dev
```

## Available Scripts

| Script | Description |
| :--- | :--- |
| `pnpm dev` | Start local Astro dev server |
| `pnpm build` | Build production static output to `dist/` |
| `pnpm preview` | Preview the production build locally |
| `pnpm typecheck` | Run `astro check` and `tsc --noEmit` |
| `pnpm lint` | Run ESLint across Astro and TypeScript files |
| `pnpm format` | Format all files with Prettier |
| `pnpm format:check` | Check formatting without writing |
| `pnpm test` | Run unit tests with Vitest |

## Environment Variables

Copy `.env.example` to `.env` and configure public variables:

- `PUBLIC_SITE_URL` — Canonical site URL used for SEO metadata and sitemap generation.
- `PUBLIC_API_BASE_URL` — Optional base URL for `src/services/apiClient.ts`.

> Never store private secrets in `PUBLIC_*` variables.

## Vercel Deployment

No Vercel adapter is needed for static output:

- **Framework Preset**: Astro
- **Install Command**: `pnpm install`
- **Build Command**: `pnpm build`
- **Output Directory**: `dist`
- **Node.js Version**: 22 LTS
