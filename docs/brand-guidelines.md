# Brand Guidelines (derived from the existing JB Brothers identity)

## Logo — preserved unchanged
| File | Use |
|---|---|
| `public/images/brand/jb-brothers-logo.png` (937×192) | Colour logo on light backgrounds (sticky header, scrolled state) |
| `public/images/brand/jb-brothers-logo-white.png` | White logo on dark backgrounds (hero header, footer, mobile menu) |
| `public/images/brand/jb-icon.png` / `jb-icon-white.png` (512²) | Favicon, placeholders |

Both are the original files downloaded from the live site. No redraw, recolour or crop.

## Colours
Sampled pixel-exact from `logo.png`:

| Token | Hex | Source |
|---|---|---|
| `brand-indigo` | **#393185** | "JB Brothers" wordmark + frame |
| `brand-cyan` | **#009AD3** | "JB" monogram |

Derived tints/shades (same hue family, used for depth and contrast only):
`indigo-950 #110E2B` · `indigo-900 #1B163F` · `indigo-800 #262059` · `indigo-600 #4A41A3` · `indigo-100 #E9E8F5` · `indigo-50 #F5F4FB` · `cyan-700 #00719B` (AA-safe cyan for text on white) · `cyan-300 #5CC6EE` (cyan text on dark) · `cyan-100 #DCF2FB`. Neutrals: steel scale `#F6F7F9 → #161A22`.

Note: the live WordPress theme also ships a red accent (`#BC0C06`) from the "nah" theme. It is a theme default, not part of the logo, and is not used (red is reserved for form errors only).

## Typography
- **Display:** Montserrat 600–900 (already used by the live hero slider).
- **Body:** Inter 400–700.
- Fluid sizes with `clamp()`; headings `text-wrap: balance`.

## Contrast (WCAG AA)
- White on `indigo-700/900/950` ✔ · `cyan-700` on white ✔ · `cyan-300` on `indigo-900` ✔.
- `brand-cyan #009AD3` is used for large display text, fills and icons — not for small body text on white.
