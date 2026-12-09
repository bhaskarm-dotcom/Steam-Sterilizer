# Existing URLs & Redirect Map

`next.config.ts` sets `trailingSlash: true`, so every live WordPress URL keeps its exact path. **No redirects are needed.**

| Live URL | New route | Status (homepage phase) |
|---|---|---|
| `/` | `/` | ✅ Built |
| `/about-us/`, `/mds-desk/`, `/r-d/`, `/vision/`, `/mission/`, `/quality/`, `/management/`, `/export/`, `/our-clients/`, `/contact/`, `/feedback/`, `/infrastructure/`, `/network/`, `/gallery/`, `/products/` | same | ⏳ Next phase — currently shows "This page is being rebuilt" (404 status) |
| 21 product URLs (see `products-inventory.md`) | same | ⏳ Next phase |
| `/our-service/` | — | Empty and unlinked on live site — **recommend 301 → `/`** (needs approval) |
| WordPress system URLs (`/feed/`, `/comments/feed/`, `/wp-json/…`, `/xmlrpc.php`) | — | Not migrated; recommend 301 `/feed/` → `/` (needs approval) |

The current `sitemap.xml` lists only `/`; each page is added as it ships.
