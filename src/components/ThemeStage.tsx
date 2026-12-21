import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { THEMES, openPicker, stepTheme, useTheme } from '@site/src/lib/theme';
import { Swatches } from './ThemePicker';

// The active theme's wallpaper, with its name and the keys to change it.
export default function ThemeStage() {
  const theme = useTheme();
  const src = useBaseUrl(`/wallpapers/${theme.slug}.webp`);
  const index = THEMES.findIndex((t) => t.slug === theme.slug) + 1;

  return (
    <figure className="hs-stage">
      <div className="hs-stage__frame" data-slot="hero" data-kind="product">
        <img src={src} alt={`${theme.name} wallpaper`} width={theme.wall.width} height={theme.wall.height} fetchPriority="high" decoding="async" />
      </div>
      <figcaption className="hs-stage__bar">
        <span className="hs-stage__name">
          <Swatches theme={theme} />
          <span>{theme.name}</span>
          <span className="hs-stage__count">{index} of {THEMES.length}</span>
        </span>
        <span className="hs-stage__keys">
          <button type="button" className="hs-key hs-key--small" onClick={() => stepTheme(-1)} aria-label="Previous theme">[</button>
          <button type="button" className="hs-key hs-key--small" onClick={() => stepTheme(1)} aria-label="Next theme">]</button>
          <button type="button" className="hs-key hs-key--small" onClick={openPicker}>All themes</button>
        </span>
      </figcaption>
    </figure>
  );
}
