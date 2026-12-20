# Hyprsimple brand identity

This specification defines the logo geometry, color palettes, typography, and mascot polarity rules for hyprsimple.

## Logo geometry

The mark is a tiled `H` built on a `64x64` canvas (`viewBox="0 0 64 64"`), reflecting Hyprland window tiling. It uses a 10px outer margin (44x44 active area) and a 4px gap between tiles.

| Tile | Position (`x`, `y`) | Size (`w` x `h`) | Radius | Dark fill | Light fill |
| --- | --- | --- | --- | --- | --- |
| Left column | `10, 10` | `13 x 44` | `4` | `#D8D9F7` | `#0B0F19` |
| Center bridge | `27, 27` | `10 x 10` | `3` | `#38BDF8` | `#0284C7` |
| Top-right tile | `41, 10` | `13 x 20` | `4` | `#38BDF8` | `#0284C7` |
| Bottom-right tile | `41, 34` | `13 x 20` | `4` | `#B49CF5` | `#6D28D9` |

Monochrome marks fill all four tiles with `#F1F5FF` on dark surfaces (`mark-mono-dark.svg`) and `#0B0F19` on light surfaces (`mark-mono-light.svg`).

Source exports live in `branding/logo/`:

- `mark-dark.svg` and `mark-light.svg` for standalone icon usage.
- `mark-mono-dark.svg` and `mark-mono-light.svg` for single-ink contexts.
- `lockup-horizontal-dark.svg` and `lockup-horizontal-light.svg` for horizontal mark plus wordmark lockups.
- `badge-dark.svg` for dark pill badge usage.

## Color palettes

### Dark palette

Derived from the default hyprsimple `colors.toml`.

| Role | Hex | Usage |
| --- | --- | --- |
| Background | `#0B0F19` | Base canvas and badge fill |
| Surface | `#1E2437` | Elevated cards and panels |
| Muted | `#5C6589` | Secondary metadata and rules |
| Foreground | `#D8D9F7` | Primary text and dark mark left stem |
| Highlight | `#F1F5FF` | Wordmark, headings, and mono dark mark |
| Cyan accent | `#38BDF8` | Focus, active border, center and top-right tiles |
| Lavender accent | `#B49CF5` | Secondary accent and bottom-right tile |
| Blue | `#7AA2F7` | Primary links and interactive states |
| Amber | `#F2C47E` | Warnings and numeric highlights |
| Rose | `#F27A9B` | Errors and destructive states |
| Mint | `#8BD5A8` | Success and string highlights |

### Light palette

Tuned for contrast on light surfaces and light themes.

| Role | Hex | Usage |
| --- | --- | --- |
| Background | `#F5F7FC` | Base page canvas |
| Surface | `#FFFFFF` | Cards and elevated containers |
| Border | `#DCE2F0` | Dividers and panel outlines |
| Ink | `#0B0F19` | Primary text, light mark left stem, and mono light mark |
| Muted ink | `#525C7A` | Secondary text and captions |
| Cyan accent | `#0284C7` | Primary accent, center and top-right tiles |
| Violet accent | `#6D28D9` | Secondary accent and bottom-right tile |

## Typography

| Role | Family | Weights |
| --- | --- | --- |
| Display and headings | Familjen Grotesk | 500, 600 |
| Body and UI | IBM Plex Sans | 400, 500, 600 |
| Code, keybindings, and wordmark | JetBrains Mono | 400, 500 |

## Mascot polarity

Hypri is the hyprsimple mascot, specified in `branding/mascot/CHARACTER.md`. Pair the portrait export with the active theme polarity so contrast stays clean against the page background.

- Use `branding/mascot/assets/hypri-dark.png` on dark themes and dark surfaces.
- Use `branding/mascot/assets/hypri-light.png` on light themes and light surfaces.
