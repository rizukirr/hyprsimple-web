import React from 'react';
import Layout from '@theme/Layout';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Logo from '@site/src/components/Logo';

type Asset = {
  file: string;
  label: string;
  note: string;
};

type Swatch = {
  role: string;
  hex: string;
  usage: string;
};

type Specimen = {
  family: string;
  role: string;
  weights: string;
  sample: string;
  className: string;
};

const LOGO_ASSETS: Asset[] = [
  { file: 'mark-dark.svg', label: 'Mark, dark', note: 'Standalone icon on dark surfaces' },
  { file: 'mark-light.svg', label: 'Mark, light', note: 'Standalone icon on light surfaces' },
  { file: 'mark-mono-dark.svg', label: 'Mono mark, dark', note: 'Single-ink mark on dark surfaces' },
  { file: 'mark-mono-light.svg', label: 'Mono mark, light', note: 'Single-ink mark on light surfaces' },
  { file: 'lockup-horizontal-dark.svg', label: 'Horizontal lockup, dark', note: 'Mark and wordmark on dark surfaces' },
  { file: 'lockup-horizontal-light.svg', label: 'Horizontal lockup, light', note: 'Mark and wordmark on light surfaces' },
  { file: 'badge-dark.svg', label: 'Badge, dark', note: 'Pill badge for dark headers and docs' },
];

const DARK_PALETTE: Swatch[] = [
  { role: 'Background', hex: '#0B0F19', usage: 'Base canvas and badge fill' },
  { role: 'Surface', hex: '#1E2437', usage: 'Elevated cards and panels' },
  { role: 'Muted', hex: '#5C6589', usage: 'Secondary metadata and rules' },
  { role: 'Foreground', hex: '#D8D9F7', usage: 'Primary text and dark mark left stem' },
  { role: 'Highlight', hex: '#F1F5FF', usage: 'Wordmark, headings, and mono dark mark' },
  { role: 'Cyan accent', hex: '#38BDF8', usage: 'Focus, active border, center and top-right tiles' },
  { role: 'Lavender accent', hex: '#B49CF5', usage: 'Secondary accent and bottom-right tile' },
  { role: 'Blue', hex: '#7AA2F7', usage: 'Primary links and interactive states' },
  { role: 'Amber', hex: '#F2C47E', usage: 'Warnings and numeric highlights' },
  { role: 'Rose', hex: '#F27A9B', usage: 'Errors and destructive states' },
  { role: 'Mint', hex: '#8BD5A8', usage: 'Success and string highlights' },
];

const LIGHT_PALETTE: Swatch[] = [
  { role: 'Background', hex: '#F5F7FC', usage: 'Base page canvas' },
  { role: 'Surface', hex: '#FFFFFF', usage: 'Cards and elevated containers' },
  { role: 'Border', hex: '#DCE2F0', usage: 'Dividers and panel outlines' },
  { role: 'Ink', hex: '#0B0F19', usage: 'Primary text, light mark left stem, and mono light mark' },
  { role: 'Muted ink', hex: '#525C7A', usage: 'Secondary text and captions' },
  { role: 'Cyan accent', hex: '#0284C7', usage: 'Primary accent, center and top-right tiles' },
  { role: 'Violet accent', hex: '#6D28D9', usage: 'Secondary accent and bottom-right tile' },
];

const SPECIMENS: Specimen[] = [
  {
    family: 'Familjen Grotesk',
    role: 'Display and headings',
    weights: '500, 600',
    sample: 'Hyprland on Arch, nothing extra.',
    className: 'hs-brand-specimen__sample--display',
  },
  {
    family: 'IBM Plex Sans',
    role: 'Body and UI',
    weights: '400, 500, 600',
    sample: 'One colors.toml recolours the bar, terminal, lock screen, and system monitor together.',
    className: 'hs-brand-specimen__sample--body',
  },
  {
    family: 'JetBrains Mono',
    role: 'Code, keybindings, and wordmark',
    weights: '400, 500',
    sample: 'hyprsimple-update --channel stable',
    className: 'hs-brand-specimen__sample--mono',
  },
];

function AssetDownload({ asset }: { asset: Asset }): React.ReactNode {
  const href = useBaseUrl(`/img/logo/${asset.file}`);
  return (
    <li>
      <a className="hs-brand-download" href={href} download={asset.file}>
        <span className="hs-brand-download__label">{asset.label}</span>
        <span className="hs-brand-download__note">{asset.note}</span>
        <span className="hs-brand-download__file">{asset.file}</span>
      </a>
    </li>
  );
}

function SwatchGrid({ title, swatches }: { title: string; swatches: Swatch[] }): React.ReactNode {
  return (
    <div className="hs-brand-palette">
      <h3>{title}</h3>
      <ul className="hs-brand-swatches">
        {swatches.map((s) => (
          <li key={`${title}-${s.role}`} className="hs-brand-swatch">
            <span className="hs-brand-swatch__chip" style={{ backgroundColor: s.hex }} aria-hidden="true" />
            <div className="hs-brand-swatch__meta">
              <div className="hs-brand-swatch__head">
                <span className="hs-brand-swatch__role">{s.role}</span>
                <code className="hs-brand-swatch__hex">{s.hex}</code>
              </div>
              <p className="hs-brand-swatch__usage">{s.usage}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Brand(): React.ReactNode {
  const lockupDark = useBaseUrl('/img/logo/lockup-horizontal-dark.svg');
  const lockupLight = useBaseUrl('/img/logo/lockup-horizontal-light.svg');
  const badgeDark = useBaseUrl('/img/logo/badge-dark.svg');
  const hypriDark = useBaseUrl('/img/logo/hypri-dark.png');
  const hypriLight = useBaseUrl('/img/logo/hypri-light.png');

  return (
    <Layout
      title="Brand identity"
      description="Hyprsimple logo marks, lockups, color palettes, typography, and Hypri mascot polarity guidelines."
    >
      <main className="hs-brand-page">
        <header className="hs-section hs-section--top">
          <div className="container">
            <h1 className="hs-page-title">Brand identity</h1>
            <p className="lead">
              Logo geometry, dark and light color tokens, typography, and Hypri mascot polarity rules for hyprsimple.
            </p>
          </div>
        </header>

        <section className="hs-section" aria-labelledby="logos-head">
          <div className="container">
            <div className="hs-split-head">
              <h2 id="logos-head">Logo marks and lockups</h2>
              <p className="lead">
                A tiled H on a 64x64 canvas with a 10px outer margin and 4px gaps, reflecting Hyprland window tiling.
              </p>
            </div>

            <div className="hs-brand-stages">
              <div className="hs-brand-stage hs-brand-stage--dark">
                <span className="hs-brand-stage__label">Dark stage · #0B0F19</span>
                <div className="hs-brand-stage__marks">
                  <Logo size={56} tone="dark" />
                  <Logo size={56} tone="mono-dark" />
                </div>
                <div className="hs-brand-stage__lockups">
                  <img src={lockupDark} alt="Hyprsimple horizontal lockup for dark surfaces" width={260} height={56} />
                  <img src={badgeDark} alt="Hyprsimple dark pill badge" width={210} height={48} />
                </div>
              </div>

              <div className="hs-brand-stage hs-brand-stage--light">
                <span className="hs-brand-stage__label">Light stage · #F5F7FC</span>
                <div className="hs-brand-stage__marks">
                  <Logo size={56} tone="light" />
                  <Logo size={56} tone="mono-light" />
                </div>
                <div className="hs-brand-stage__lockups">
                  <img src={lockupLight} alt="Hyprsimple horizontal lockup for light surfaces" width={260} height={56} />
                </div>
              </div>
            </div>

            <ul className="hs-brand-downloads" aria-label="SVG logo downloads">
              {LOGO_ASSETS.map((asset) => (
                <AssetDownload key={asset.file} asset={asset} />
              ))}
            </ul>
          </div>
        </section>

        <section className="hs-section" aria-labelledby="palettes-head">
          <div className="container">
            <div className="hs-split-head">
              <h2 id="palettes-head">Color palettes</h2>
              <p className="lead">
                Dark tokens come from the default <code>colors.toml</code>. Light tokens are tuned for contrast on light docs and surfaces.
              </p>
            </div>
            <div className="hs-brand-palettes">
              <SwatchGrid title="Dark palette" swatches={DARK_PALETTE} />
              <SwatchGrid title="Light palette" swatches={LIGHT_PALETTE} />
            </div>
          </div>
        </section>

        <section className="hs-section" aria-labelledby="type-head">
          <div className="container">
            <div className="hs-split-head">
              <h2 id="type-head">Typography</h2>
              <p className="lead">
                Three families separate display headings, interface prose, and terminal commands.
              </p>
            </div>
            <div className="hs-brand-type">
              {SPECIMENS.map((s) => (
                <article key={s.family} className="hs-brand-specimen">
                  <div className="hs-brand-specimen__meta">
                    <h3>{s.family}</h3>
                    <span className="hs-brand-specimen__role">{s.role}</span>
                    <span className="hs-brand-specimen__weights">Weights {s.weights}</span>
                  </div>
                  <p className={`hs-brand-specimen__sample ${s.className}`}>{s.sample}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="hs-section hs-brand-mascot-section" aria-labelledby="mascot-head">
          <div className="container">
            <div className="hs-split-head">
              <h2 id="mascot-head">Mascot polarity</h2>
              <p className="lead">
                Pair the Hypri portrait export with the active theme polarity so contrast stays clean against the background.
              </p>
            </div>
            <div className="hs-brand-mascot">
              <figure className="hs-brand-mascot__card">
                <div className="hs-brand-mascot__stage hs-brand-mascot__stage--dark">
                  <img src={hypriDark} alt="Hypri mascot portrait for dark surfaces" loading="lazy" decoding="async" />
                </div>
                <figcaption className="hs-brand-mascot__caption">
                  <strong>Dark polarity</strong>
                  <span>Use <code>hypri-dark.png</code> on dark themes and dark surfaces.</span>
                  <a href={hypriDark} download="hypri-dark.png">Download hypri-dark.png</a>
                </figcaption>
              </figure>

              <figure className="hs-brand-mascot__card">
                <div className="hs-brand-mascot__stage hs-brand-mascot__stage--light">
                  <img src={hypriLight} alt="Hypri mascot portrait for light surfaces" loading="lazy" decoding="async" />
                </div>
                <figcaption className="hs-brand-mascot__caption">
                  <strong>Light polarity</strong>
                  <span>Use <code>hypri-light.png</code> on light themes and light surfaces.</span>
                  <a href={hypriLight} download="hypri-light.png">Download hypri-light.png</a>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
