// Builds what the site reads from a hyprsimple checkout: its themes, its version and its ghostty template. The checkout is HYPRSIMPLE_PATH, or ../hyprsimple beside this repository. It writes:
//   src/data/themes.json         every theme's palette, mode and wallpaper
//   src/data/keys.json           the keybinding tables from docs/keybindings.md
//   src/css/themes.generated.css one token block per theme
//   static/wallpapers/           a resized copy of each theme's first wallpaper
//   static/img/mascot/           web copies of the art in branding/mascot
// The docs themselves live in docs/ in this repository and are edited there.
import { readFile, writeFile, mkdir, readdir, access, stat } from 'node:fs/promises';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseToml } from 'smol-toml';
import sharp from 'sharp';

const SITE = join(dirname(fileURLToPath(import.meta.url)), '..');
const ROOT = resolve(process.env.HYPRSIMPLE_PATH || join(SITE, '..', 'hyprsimple'));
const THEMES = join(ROOT, '.config/hypr/themes');

const exists = (p) => access(p).then(() => true, () => false);

// ---------------------------------------------------------------- keys

function parseKeys(section) {
  const groups = [];
  let group = null;
  for (const line of section.split('\n')) {
    const h = /^## (.+)$/.exec(line);
    if (h) { group = { name: h[1].trim(), bindings: [] }; groups.push(group); continue; }
    const row = /^\| `([^`]+)` \| (.+?) \|\s*$/.exec(line);
    if (row && group) group.bindings.push({ combo: row[1].trim(), action: row[2].trim() });
  }
  return groups.filter((g) => g.bindings.length);
}

// ---------------------------------------------------------------- colour

const hexToRgb = (hex) => {
  const h = hex.replace('#', '');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
};
const rgbToHex = (rgb) => '#' + rgb.map((c) => Math.round(Math.min(1, Math.max(0, c)) * 255).toString(16).padStart(2, '0')).join('');
const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const luminance = (hex) => { const [r, g, b] = hexToRgb(hex).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const mix = (a, b, t) => { const A = hexToRgb(a), B = hexToRgb(b); return rgbToHex(A.map((c, i) => c + (B[i] - c) * t)); };

// Moves a colour towards `toward` until it reads at `ratio` on `surface`, and leaves it untouched when it already does, the way hyprsimple's bar does.
function readable(color, surface, ratio, toward) {
  for (let t = 0; t <= 1.0001; t += 0.04) {
    const c = mix(color, toward, t);
    if (contrast(c, surface) >= ratio) return c;
  }
  return toward;
}

function tokensFor(c, light) {
  const bg = c.background, fg = c.foreground;
  const far = light ? '#000000' : '#ffffff';
  const paper2 = mix(bg, fg, 0.045);
  const paper3 = mix(bg, fg, 0.09);
  const ink = readable(fg, bg, 7, far);
  const muted = readable(mix(fg, bg, 0.3), paper2, 4.6, far);
  const accent = readable(c.accent, paper2, 4.6, far);
  const accentInk = contrast(bg, accent) >= contrast(ink, accent) ? bg : ink;
  // Code runs on the terminal's own ground, a step away from the page.
  const code = light ? mix(bg, fg, 0.06) : mix(bg, '#000000', 0.28);
  const ansi = Array.from({ length: 16 }, (_, i) => c[`color${i}`]);
  const syn = (i) => readable(ansi[i], code, 4.6, light ? '#000000' : '#ffffff');
  return {
    '--color-paper': bg,
    '--color-paper-2': paper2,
    '--color-paper-3': paper3,
    '--color-ink': ink,
    '--color-ink-2': mix(ink, bg, 0.14),
    '--color-muted': muted,
    '--color-rule': mix(bg, fg, 0.14),
    '--color-rule-2': readable(mix(bg, fg, 0.26), bg, 3, far),
    '--color-accent': accent,
    '--color-accent-ink': accentInk,
    '--color-accent-wash': mix(bg, c.accent, light ? 0.1 : 0.16),
    '--color-accent-edge': mix(accent, light ? '#000000' : bg, 0.35),
    '--color-focus': readable(c.accent, bg, 3.2, far),
    '--color-key-face': light ? mix(bg, '#ffffff', 0.6) : mix(bg, fg, 0.08),
    '--color-key-edge': mix(bg, light ? '#000000' : '#000000', light ? 0.2 : 0.45),
    '--color-code': code,
    '--color-code-2': mix(code, fg, 0.07),
    '--color-code-ink': readable(fg, code, 7, far),
    '--color-code-muted': readable(mix(fg, code, 0.4), code, 4.6, far),
    '--color-syn-string': syn(2),
    '--color-syn-keyword': syn(5),
    '--color-syn-func': syn(4),
    '--color-syn-number': syn(3),
    '--color-syn-type': syn(6),
    '--color-syn-danger': syn(1),
    ...Object.fromEntries(ansi.map((v, i) => [`--color-ansi-${i}`, v])),
    '--color-wall': bg,
  };
}

// ---------------------------------------------------------------- themes

const pretty = (slug) => slug.startsWith('hyprsimple') ? slug.replace('-', ' ') : slug.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ')
  .replace('Rosepine', 'Rosé Pine').replace('Catppuccin Latte', 'Catppuccin Latte').replace('Github', 'GitHub');

async function syncThemes() {
  const wallOut = join(SITE, 'static/wallpapers');
  await mkdir(wallOut, { recursive: true });
  const slugs = (await readdir(THEMES, { withFileTypes: true }))
    .filter((d) => d.isDirectory() && d.name !== 'templates')
    .map((d) => d.name)
    .sort();

  const themes = [];
  const css = ['/* Generated by scripts/sync.mjs from .config/hypr/themes. Do not edit. */'];
  for (const slug of slugs) {
    const dir = join(THEMES, slug);
    if (!(await exists(join(dir, 'colors.toml')))) continue;
    const colors = parseToml(await readFile(join(dir, 'colors.toml'), 'utf8'));
    const light = await exists(join(dir, 'light.mode'));
    const walls = (await readdir(join(dir, 'backgrounds'))).filter((f) => /\.(webp|jpe?g|png)$/i.test(f)).sort();

    for (const [suffix, width, quality] of [['', 1600, 70], ['-s', 560, 62]]) {
      const target = join(wallOut, `${slug}${suffix}.webp`);
      if (!(await exists(target))) {
        await sharp(join(dir, 'backgrounds', walls[0])).resize({ width, withoutEnlargement: true }).webp({ quality }).toFile(target);
      }
    }
    const meta = await sharp(join(wallOut, `${slug}.webp`)).metadata();

    const tokens = tokensFor(colors, light);
    css.push(`html[data-hs-theme="${slug}"] {\n  color-scheme: ${light ? 'light' : 'dark'};\n${Object.entries(tokens).map(([k, v]) => `  ${k}: ${v};`).join('\n')}\n}`);
    themes.push({
      slug,
      name: pretty(slug),
      light,
      wallpapers: walls.length,
      wall: { width: meta.width, height: meta.height },
      palette: Object.fromEntries(['accent', 'background', 'foreground', 'cursor', 'selection_foreground', 'selection_background', ...Array.from({ length: 16 }, (_, i) => `color${i}`)].map((k) => [k, colors[k]])),
    });
  }

  await writeFile(join(SITE, 'src/css/themes.generated.css'), css.join('\n\n') + '\n');
  return themes;
}

// ---------------------------------------------------------------- mascot

// Web copies of Hypri from branding/mascot/assets, the full-size art kept in this repository.
const MASCOT = join(SITE, 'branding/mascot/assets');
const MASCOT_OUT = join(SITE, 'static/img/mascot');

async function syncMascot() {
  await mkdir(MASCOT_OUT, { recursive: true });
  const src = (f) => join(MASCOT, f);
  const out = (f) => join(MASCOT_OUT, f);
  // [output, source, make]. A copy is rebuilt whenever its source is newer.
  const jobs = [
    ['favicon.ico', 'hypri-favicon.ico', async (i, o) => writeFile(o, await readFile(i))],
    ['icon-180.png', 'hypri-icon-180.png', (i, o) => sharp(i).png().toFile(o)],
    ['social.jpg', 'hyprsimple-social-1200x630.png', (i, o) => sharp(i).jpeg({ quality: 86, mozjpeg: true }).toFile(o)],
    // The art below is cut out on transparency, so it sits on whichever theme is on.
    ['lost.webp', '404-not-found.png', (i, o) => sharp(i).resize({ width: 1280 }).webp({ quality: 80, alphaQuality: 90 }).toFile(o)],
    ['empty-theme.webp', 'theme-not-found.png', (i, o) => sharp(i).resize({ width: 1024 }).webp({ quality: 80, alphaQuality: 90 }).toFile(o)],
    // Hypri alone, without the "No theme matches" panel, for searches that are not about themes.
    // Hypri alone: the crop keeps her knee, which reaches past the panel's left edge, and a cut shaped to the panel's slanted edge clears the rest of it.
    ['empty.webp', 'theme-not-found.png', async (i, o) => {
      // The crop runs 80px past her shoe so her built-in floor shadow can fade out there instead of stopping at the edge.
      const cut = Buffer.from(`<svg width="880" height="1024">
        <defs><linearGradient id="fade"><stop offset="0" stop-opacity="0"/><stop offset="1" stop-opacity="1"/></linearGradient></defs>
        <polygon points="767,190 880,190 880,700 726,700 714,688"/>
        <rect x="800" y="700" width="80" height="324" fill="url(#fade)"/>
      </svg>`);
      const panelless = await sharp(i).extract({ left: 0, top: 0, width: 880, height: 1024 }).composite([{ input: cut, left: 0, top: 0, blend: 'dest-out' }]).png().toBuffer();
      await sharp(panelless).resize({ width: 572 }).webp({ quality: 80, alphaQuality: 90 }).toFile(o);
    }],
  ];
  for (const [name, from, make] of jobs) {
    const [i, o] = [src(from), out(name)];
    if (!(await exists(o)) || (await stat(i)).mtimeMs > (await stat(o)).mtimeMs) await make(i, o);
  }
  return jobs.length;
}

// ---------------------------------------------------------------- logo

const LOGO = join(SITE, 'branding/logo');
const LOGO_OUT = join(SITE, 'static/img/logo');

const FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <style>
    .stem { fill: #0B0F19; }
    .accent { fill: #0284C7; }
    .sub { fill: #6D28D9; }
    @media (prefers-color-scheme: dark) {
      .stem { fill: #D8D9F7; }
      .accent { fill: #38BDF8; }
      .sub { fill: #B49CF5; }
    }
  </style>
  <rect x="10" y="10" width="13" height="44" rx="4" class="stem"/>
  <rect x="27" y="27" width="10" height="10" rx="3" class="accent"/>
  <rect x="41" y="10" width="13" height="20" rx="4" class="accent"/>
  <rect x="41" y="34" width="13" height="20" rx="4" class="sub"/>
</svg>
`;

const ICON_180_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180" fill="none">
  <rect width="180" height="180" rx="36" fill="#0B0F19"/>
  <g transform="translate(18 18) scale(2.25)">
    <rect x="10" y="10" width="13" height="44" rx="4" fill="#D8D9F7"/>
    <rect x="27" y="27" width="10" height="10" rx="3" fill="#38BDF8"/>
    <rect x="41" y="10" width="13" height="20" rx="4" fill="#38BDF8"/>
    <rect x="41" y="34" width="13" height="20" rx="4" fill="#B49CF5"/>
  </g>
</svg>`;

async function syncLogo() {
  await mkdir(LOGO_OUT, { recursive: true });
  const svgs = (await readdir(LOGO)).filter((f) => f.endsWith('.svg')).sort();
  const copies = [
    ...svgs.map((f) => [join(LOGO, f), join(LOGO_OUT, f)]),
    ...['hypri-dark.png', 'hypri-light.png'].map((f) => [join(MASCOT, f), join(LOGO_OUT, f)]),
  ];
  for (const [i, o] of copies) {
    if (!(await exists(o)) || (await stat(i)).mtimeMs > (await stat(o)).mtimeMs) {
      await writeFile(o, await readFile(i));
    }
  }
  await writeFile(join(LOGO_OUT, 'favicon.svg'), FAVICON_SVG);
  await sharp(Buffer.from(ICON_180_SVG)).png().toFile(join(LOGO_OUT, 'icon-180.png'));
  return copies.length + 2;
}

// ---------------------------------------------------------------- main

if (!(await exists(THEMES))) {
  console.error(`sync: no hyprsimple checkout at ${ROOT}. Clone it beside this repository, or set HYPRSIMPLE_PATH.`);
  process.exit(1);
}
await mkdir(join(SITE, 'src/data'), { recursive: true });
const keySection = await readFile(join(SITE, 'docs/keybindings.md'), 'utf8');
const themes = await syncThemes();
const keys = parseKeys(keySection);
const mascot = await syncMascot();
const logo = await syncLogo();
const template = await readFile(join(THEMES, 'templates/ghostty.conf.tpl'), 'utf8');
const scripts = (await readdir(join(ROOT, '.local/bin'))).filter((f) => !f.startsWith('.')).length;
const version = (await readFile(join(ROOT, 'version'), 'utf8')).trim();

// The default is whatever install.sh applies, so the site opens in the theme a fresh install gets.
const installed = /^DEFAULT_THEME="([^"]+)"$/m.exec(await readFile(join(ROOT, 'install.sh'), 'utf8'))?.[1];
const defaultTheme = themes.some((t) => t.slug === installed) ? installed : themes[0].slug;

// The count in words, for copy like "Forty-one themes", so the pages never state a stale number.
const words = (n) => {
  const ones = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  if (n < 20) return ones[n];
  if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 ? `-${ones[n % 10]}` : '');
  return String(n);
};

await writeFile(join(SITE, 'src/data/themes.json'), JSON.stringify({ defaultTheme, count: themes.length, countWords: words(themes.length), themes }, null, 1));
await writeFile(join(SITE, 'src/data/keys.json'), JSON.stringify(keys, null, 1));
await writeFile(join(SITE, 'src/data/repo.json'), JSON.stringify({ version, scripts, ghosttyTemplate: template }, null, 1));
console.log(`sync: ${ROOT}, ${themes.length} themes, ${keys.reduce((n, g) => n + g.bindings.length, 0)} bindings, ${scripts} scripts, ${mascot} mascot images, ${logo} logo assets, v${version}`);
