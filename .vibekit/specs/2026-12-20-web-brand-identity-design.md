---
title: hyprsimple-web logo assets and brand identity
date: 2026-12-20
status: approved
---

# hyprsimple-web logo assets and brand identity: Design

## Problem

`hyprsimple-web` currently ships only mascot art under `branding/mascot/` and renders plain text in the navbar (`hyprsimple`) and footer, with the mascot used as the browser favicon. Now that hyprsimple has a geometric tiled `H` logo, light-theme mascot (`Hypri-light.png`), and documented brand identity, the website should house the logo assets, display the theme-aware logo across the site chrome, update its favicons, and provide a `/brand` identity page.

## Goals

1. Source brand assets live in `branding/logo/` (the 7 exported SVGs: `mark-dark.svg`, `mark-light.svg`, `mark-mono-dark.svg`, `mark-mono-light.svg`, `lockup-horizontal-dark.svg`, `lockup-horizontal-light.svg`, `badge-dark.svg`), `branding/mascot/assets/Hypri-light.png` (and `Hypri-dark.png` copied from `hyprsimple/.config/fastfetch/Hypri.png`), and `branding/IDENTITY.md`.
2. `scripts/sync.mjs` copies the 7 logo SVGs and dark/light mascot PNGs into `static/img/logo/` and generates `static/img/logo/favicon.svg` (supporting both light and dark browser chrome) and `static/img/logo/icon-180.png` (180x180 rounded badge via `sharp`), with `static/img/logo/` gitignored alongside `static/img/mascot/`.
3. `docusaurus.config.ts` uses `img/logo/favicon.svg` for `favicon` and `img/logo/icon-180.png` for `apple-touch-icon`.
4. A reusable `src/components/Logo.tsx` component renders the 64x64 geometric tiled `H` mark using the active theme's CSS custom properties (`--color-ink`, `--color-accent`, `--color-syn-keyword`), mounted in `src/theme/Navbar/Logo/index.tsx` beside the `hyprsimple` wordmark and in `src/theme/Footer/index.tsx` beside the footer mark.
5. A new `/brand` page (`src/pages/brand.tsx`, linked from `src/theme/Footer/index.tsx` as `Brand`) displays the logo mark and lockups on dark and light surfaces with direct SVG download links, the dark and light brand color tokens, typography specimens, and the dark + light Hypri mascot pairing.
6. `npm run typecheck`, `npm run build`, and `npm run check` all exit 0 with zero broken links or TypeScript errors.

## Non-goals

- Replacing the 41-theme CSS engine (`src/css/themes.generated.css`) or redesigning the landing page layout (`src/pages/index.tsx`).
- Removing or replacing the existing Hypri 404 (`lost.webp`) and empty-state (`empty.webp`, `empty-theme.webp`) illustrations.
- Modifying any documentation pages under `docs/`.

## Constraints

- Follow the repository's existing asset pipeline (`branding/` -> `scripts/sync.mjs` -> gitignored `static/img/`).
- Keep all styling aligned with `src/css/custom.css` tokens (`--color-paper`, `--color-paper-2`, `--color-ink`, `--color-accent`, `--color-rule`, `--radius-card`, `--font-display`, `--font-outlier`) so `/brand` and the navbar/footer logos adapt cleanly across all 41 dark and light themes.
- Keep `HYPRSIMPLE_PATH=/home/rizukirr/Projects/hyprsimple` working for `npm run sync`, `npm run typecheck`, `npm run build`, and `npm run check`.
- Run limits: at most 3 verify rounds, at most $0 on paid runs.

## Approach

Extend `hyprsimple-web`'s existing `branding/` -> `scripts/sync.mjs` -> `static/img/` pipeline to manage the new logo assets alongside the mascot, then wire a theme-aware `<Logo />` component into the navbar, footer, and a new `/brand` page.

Pushback outcome: accepted the smaller framing of integrating the new logo, favicons, brand assets, and `/brand` page into the existing 41-theme Docusaurus architecture rather than replacing `themes.generated.css` with hardcoded dark colors, because the site's default theme (`hyprsimple`) already uses the exact brand palette from `colors.toml` and the interactive 41-theme switcher is the site's signature feature.

`src/components/Logo.tsx` renders the exact 64x64 tiled `H` geometry (`x=10 y=10 w=13 h=44 rx=4`, `x=27 y=27 w=10 h=10 rx=3`, `x=41 y=10 w=13 h=20 rx=4`, `x=41 y=34 w=13 h=20 rx=4`) using `var(--color-ink)`, `var(--color-accent)`, and `var(--color-syn-keyword)` by default (with optional `tone="dark" | "light" | "mono"` prop for static showcase cards on `/brand`). `src/theme/Navbar/Logo/index.tsx` renders `<Logo size={24} />` alongside the `hyprsimple` title in the navbar, and `src/theme/Footer/index.tsx` pairs `<Logo size={28} />` with the footer wordmark and adds a `Brand` link to `/brand`.

## Alternatives considered

1. Static `navbar.logo` SVG in `docusaurus.config.ts` without swizzling `Navbar/Logo`: rejected because static SVGs cannot recolor live across all 41 themes when the user switches themes in the picker.
2. Hardcoding dark brand colors across `custom.css`: rejected because it breaks the light themes and the Hallmark-audited landing page.

## Testing

1. Run `HYPRSIMPLE_PATH=/home/rizukirr/Projects/hyprsimple npm run sync` and verify `static/img/logo/` contains all 7 SVGs, `favicon.svg`, `icon-180.png`, `hypri-dark.png`, and `hypri-light.png`.
2. Run `HYPRSIMPLE_PATH=/home/rizukirr/Projects/hyprsimple npm run typecheck` (exit 0).
3. Run `HYPRSIMPLE_PATH=/home/rizukirr/Projects/hyprsimple npm run build` (exit 0, verifying `/brand` builds cleanly and `onBrokenLinks: 'throw'` passes).
4. Run `HYPRSIMPLE_PATH=/home/rizukirr/Projects/hyprsimple npm run check` (exit 0).

## Open questions

N/A: all paths, tokens, and build scripts were observed directly in `hyprsimple-web`.
