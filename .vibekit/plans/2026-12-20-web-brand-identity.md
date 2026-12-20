# hyprsimple-web logo assets and brand identity: Implementation Plan

**Spec:** .vibekit/specs/2026-12-20-web-brand-identity-design.md
**Goal:** Add the hyprsimple logo assets, light-theme mascot, and brand identity documentation to `hyprsimple-web`, wire a theme-aware logo into the navbar, footer, and favicons, and publish a `/brand` identity page.
**Architecture:** Source assets live under `branding/logo/`, `branding/mascot/assets/`, and `branding/IDENTITY.md`, synced to gitignored `static/img/logo/` by `scripts/sync.mjs` (which also generates `favicon.svg` and `icon-180.png` with `sharp`). `src/components/Logo.tsx` renders the 64x64 tiled `H` mark using the active theme's CSS custom properties so the navbar (`src/theme/Navbar/Logo/index.tsx`), footer (`src/theme/Footer/index.tsx`), and `/brand` page (`src/pages/brand.tsx`) recolor cleanly across all 41 themes.

## Global constraints
- Follow the repository's existing asset pipeline (`branding/` -> `scripts/sync.mjs` -> gitignored `static/img/`).
- Keep all styling aligned with `src/css/custom.css` tokens so `/brand` and the navbar/footer logos adapt cleanly across all 41 dark and light themes.
- Keep `HYPRSIMPLE_PATH=/home/rizukirr/Projects/hyprsimple` working for `npm run sync`, `npm run typecheck`, `npm run build`, and `npm run check`.
- Run limits: at most 3 verify rounds, at most $0 on paid runs.

### Task 1: Add source brand assets, sync pipeline, and favicons → verify: `HYPRSIMPLE_PATH=/home/rizukirr/Projects/hyprsimple npm run sync` exits 0, `static/img/logo/favicon.svg` and `static/img/logo/icon-180.png` exist and are non-empty, and at least 7 `.svg` files exist in `static/img/logo/`

**Blocked by:** none

**Files:**
- Create: `branding/logo/mark-dark.svg`
- Create: `branding/logo/mark-light.svg`
- Create: `branding/logo/mark-mono-dark.svg`
- Create: `branding/logo/mark-mono-light.svg`
- Create: `branding/logo/lockup-horizontal-dark.svg`
- Create: `branding/logo/lockup-horizontal-light.svg`
- Create: `branding/logo/badge-dark.svg`
- Create: `branding/mascot/assets/hypri-dark.png`
- Create: `branding/mascot/assets/hypri-light.png`
- Create: `branding/IDENTITY.md`
- Modify: `.gitignore:1-13`
- Modify: `scripts/sync.mjs:145-214`
- Modify: `docusaurus.config.ts:15-40`

- [x] Step 1: Copy all 7 SVG files from `/home/rizukirr/Projects/Designs/hyprsimple-brand-exports/` into `branding/logo/`, copy `/home/rizukirr/Projects/hyprsimple/.config/fastfetch/Hypri.png` to `branding/mascot/assets/hypri-dark.png`, and copy `/home/rizukirr/Projects/Designs/hyprsimple-brand-exports/Hypri-light.png` to `branding/mascot/assets/hypri-light.png`.
- [x] Step 2: Create `branding/IDENTITY.md` documenting the 64x64 tiled `H` logo geometry, dark palette from `colors.toml` (`#0B0F19`, `#1E2437`, `#5C6589`, `#D8D9F7`, `#F1F5FF`, `#38BDF8`, `#B49CF5`, `#7AA2F7`, `#F2C47E`, `#F27A9B`, `#8BD5A8`), light palette (`#F5F7FC`, `#FFFFFF`, `#DCE2F0`, `#0B0F19`, `#525C7A`, `#0284C7`, `#6D28D9`), typography pairing, and dark/light Hypri mascot polarity rules.
- [x] Step 3: Append `static/img/logo/` to `.gitignore` beside `static/img/mascot/`.
- [x] Step 4: Extend `scripts/sync.mjs` with `syncLogo()` that copies the 7 SVGs from `branding/logo/` plus `hypri-dark.png` and `hypri-light.png` from `branding/mascot/assets/` into `static/img/logo/`, writes a `prefers-color-scheme`-aware `static/img/logo/favicon.svg`, and renders `static/img/logo/icon-180.png` (180x180 `#0B0F19` rounded badge with the dark tiled `H` mark) via `sharp`.
- [x] Step 5: Update `docusaurus.config.ts` so `favicon` is `'img/logo/favicon.svg'` and `apple-touch-icon` href is `${baseUrl}img/logo/icon-180.png`.
- [x] Step 6: Run `HYPRSIMPLE_PATH=/home/rizukirr/Projects/hyprsimple npm run sync` and commit all Task 1 files with message `branding: add logo assets, identity spec, and sync pipeline`.

### Task 2: Add theme-aware Logo component and mount in Navbar and Footer → verify: `HYPRSIMPLE_PATH=/home/rizukirr/Projects/hyprsimple npm run typecheck` exits 0

**Blocked by:** Task 1

**Files:**
- Create: `src/components/Logo.tsx`
- Create: `src/theme/Navbar/Logo/index.tsx`
- Modify: `src/theme/Footer/index.tsx:1-30`
- Modify: `src/css/custom.css:140-150`

- [x] Step 1: Create `src/components/Logo.tsx` rendering the 64x64 tiled `H` SVG mark (`x=10 y=10 w=13 h=44 rx=4`, `x=27 y=27 w=10 h=10 rx=3`, `x=41 y=10 w=13 h=20 rx=4`, `x=41 y=34 w=13 h=20 rx=4`) with props `{ size?: number; tone?: 'theme' | 'dark' | 'light' | 'mono-dark' | 'mono-light'; className?: string }`. When `tone` is `'theme'` (default), fill panes with `var(--color-ink)`, `var(--color-accent)`, and `var(--color-syn-keyword)`.
- [x] Step 2: Create `src/theme/Navbar/Logo/index.tsx` rendering a Docusaurus `Link` to `useBaseUrl('/')` with `className="navbar__brand hs-brand"`, `<Logo size={24} className="hs-brand__mark" />`, and `<b className="navbar__title text--truncate">hyprsimple</b>`.
- [x] Step 3: Update `src/theme/Footer/index.tsx` to render `<Logo size={26} />` beside `hyprsimple` inside `.hs-footer__mark` and add `{ to: '/brand', label: 'Brand' }` to `LINKS`.
- [x] Step 4: Add `.hs-brand`, `.hs-brand__mark`, and `.hs-footer__mark` flex/gap styles in `src/css/custom.css`.
- [x] Step 5: Run `HYPRSIMPLE_PATH=/home/rizukirr/Projects/hyprsimple npm run typecheck` and commit Task 2 files with message `ui: render theme-aware hyprsimple logo in navbar and footer`.

### Task 3: Add `/brand` identity page and verify full build → verify: `HYPRSIMPLE_PATH=/home/rizukirr/Projects/hyprsimple npm run typecheck`, `HYPRSIMPLE_PATH=/home/rizukirr/Projects/hyprsimple npm run build`, and `HYPRSIMPLE_PATH=/home/rizukirr/Projects/hyprsimple npm run check` all exit 0 and `build/brand/index.html` exists

**Blocked by:** Task 2

**Files:**
- Create: `src/pages/brand.tsx`
- Modify: `src/css/custom.css:450-530`

- [ ] Step 1: Create `src/pages/brand.tsx` using `Layout`, `Logo`, and `useBaseUrl` with five sections matching `src/pages/index.tsx`'s section rhythm:
  - Header (`Brand identity` + concise lead)
  - Logo marks and lockups on dark (`#0B0F19`) and light (`#F5F7FC`) preview stages, with direct SVG download links for all 7 assets under `/img/logo/`
  - Color palettes (Dark palette from `colors.toml` and Light palette for docs) rendered as swatch grids with hex and role
  - Typography specimens (`Familjen Grotesk` / `IBM Plex Sans` / `JetBrains Mono`)
  - Mascot pairing card showing `/img/logo/hypri-dark.png` on `#0B0F19` and `/img/logo/hypri-light.png` on `#F5F7FC` with polarity guidelines
- [ ] Step 2: Add responsive `.hs-brand-*` styles at the end of `src/css/custom.css` using existing CSS variables and breakpoints.
- [ ] Step 3: Run `HYPRSIMPLE_PATH=/home/rizukirr/Projects/hyprsimple npm run typecheck && HYPRSIMPLE_PATH=/home/rizukirr/Projects/hyprsimple npm run build && HYPRSIMPLE_PATH=/home/rizukirr/Projects/hyprsimple npm run check`.
- [ ] Step 4: Commit `src/pages/brand.tsx` and `src/css/custom.css` with message `pages: add /brand identity and asset download page`.
