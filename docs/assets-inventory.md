# Assets Inventory

All assets were downloaded from `https://www.steamsterilizer.in/wp-content/uploads/` (2018–2020 uploads). 2017 uploads were excluded — they are demo files from the "nah" WordPress theme, not JB Brothers content.

| Folder | Contents | Source |
|---|---|---|
| `public/images/brand/` | Logo (colour + white), icon (colour + white) | `2018/01/logo.png`, `logo_white-1.png`, `icon.png`, `icon_white.png` |
| `public/images/hero/` | Two homepage slider photographs (spices), semi-continuous steam sterilizer plant photo | `2018/02/new_banner-1.jpg`, `second_banner.jpg`, `2018/01/semi-continuous-steam-sterilizer.jpg` (downscaled to 1600px) |
| `public/images/products/` | Product photographs (500×500 originals) + batch sterilizer chamber (`batch-steam-sterilizer-1.png` → jpg) | product pages |
| `public/images/industries/` | 64px industry icons (salad, textile, fabrication, chemical) + food industry photo | homepage "What We Do" |
| `public/images/clients/` | 15 client logos shown on the live homepage | `2020/06/*` |
| `public/images/banners/` | 1920×600 page-header banners (about, export, infrastructure, mission…) | inner pages |
| `public/images/gallery/strip-*.jpg` | 20 × 1920×600 inner-page header banners | inner pages — **generic stock-style photos, not JB machinery**; only `strip-13` is used (Textile industry tile) |
| `public/media/jb-brothers.mp4` | Company video, 640×352, 1:41, 13.6 MB | homepage gallery |
| `public/media/jb-brothers-poster.jpg` | Poster frame generated from the video | derived |

## Not used / flagged
- Six older client logos attached to the homepage (`arvindlogo`, `ashok`, `bombay_dying`, `ashoka`, `Ashima`, `Hindoostan`) are **not displayed on the live homepage** and were removed — confirm with client if they should return.
- Several hero/banner images (spices, page headers) look like licensed stock photography. They are live-site assets, so they are reused, but **licence status is unknown** — please confirm.
- `jb-brothers.mp4` is 13.6 MB and loads only on click (`preload="none"`). A compressed version is recommended before launch.
