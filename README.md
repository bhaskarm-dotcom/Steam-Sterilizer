# JB Brothers — Food Processing Machinery Website

A redesign of [steamsterilizer.in](https://www.steamsterilizer.in) for **JB Brothers**, Ahmedabad (est. 1945): an animated, mobile-first website built with Next.js.

**Live preview:** https://bhaskar-steam-sterilizer.vercel.app/

The live WordPress site is the source of truth for all content. Product names, specifications, company text, client names and photographs come from it. Nothing is invented.

---

## Highlights

- **36 pages at the same URLs as the live site.** All 15 company pages and 21 product pages keep their original addresses (e.g. `/eto-sterilizer/`, `/about-us/`), so no redirects are needed.
- **Product detail template.** Each product page has:
  - a photo gallery with an enlarged view (lightbox)
  - features and specification tables
  - flow diagrams
  - an enquiry form with the product already selected
  - related products
- **Animation.** Animations play on page load and on scroll:
  - GSAP: scroll effects, split text and parallax.
  - Motion: menus, filters, the lightbox and page transitions.
  - Lenis: smooth scrolling.
  - Everything respects `prefers-reduced-motion`.
- **Fast first paint.** The hero entrance is pure CSS and runs without JavaScript. Scroll reveals use `IntersectionObserver`.
- **SEO, AEO and GEO:**
  - one JSON-LD graph: Organization, WebSite, Product, OfferCatalog, BreadcrumbList and FAQPage
  - `sitemap.xml` and `robots.txt`; AI crawlers are explicitly allowed
  - `llms.txt` generated from the site's data
  - canonical URLs and Open Graph tags
- **Accessibility:**
  - semantic landmarks, one H1 per page, a skip link
  - keyboard-operable menus and lightbox, with focus kept inside them while open
  - WCAG AA colour contrast
- **Images.** Every image is WebP, converted by `scripts/optimize-images.mjs`.

## Tech stack

| Area | Tools |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack, static generation), React 19, TypeScript |
| Styling | Tailwind CSS v4, Montserrat + Inter via `next/font` |
| Animation | GSAP 3 (ScrollTrigger, SplitText, `@gsap/react`), Motion for React, Lenis |
| Icons | lucide-react |
| Testing | Vitest + Testing Library, Playwright + axe-core |
| Hosting | Vercel |

## Getting started

Requirements: Node.js 20 or later (developed on Node 24).

```bash
npm install
npm run dev          # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

### Environment variables

Copy `.env.example` to `.env.local`:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_GA_ID` | Optional GA4 Measurement ID. Analytics loads only when this is set. The enquiry form sends a `generate_lead` event. |

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build (prerenders every page) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Type-check the app and the tests |
| `npm test` | Unit tests (Vitest) |
| `npm run test:e2e` | End-to-end and accessibility tests (Playwright; run `npx playwright install chromium` once) |
| `node scripts/optimize-images.mjs` | Convert new JPG/PNG files in `public/images` to WebP |

## Project structure

```
src/
  app/                  Routes: home, company pages, [slug] product template,
                        sitemap, robots, llms.txt, manifest, icons
  components/
    animations/         Reveal, SplitHeading, SplitChars, Parallax, Counter, SmoothScroll
    common/             Button, ProductCard, EnquiryForm, Lightbox, Breadcrumbs, JsonLd, ...
    home/               Homepage sections
    layout/             Header (mega menu), MobileMenu, Footer, PageHero
    products/           ProductGallery, DetailSections
  data/                 All site content (single source of truth)
    products.ts         21 products: names, slugs, summaries, categories
    product-details.ts  Features, specifications, galleries, diagrams
    site-content.ts     Company info, About, MD's Desk, Quality, Export, FAQ, ...
    clients.ts          The 105-entry client list
    navigation.ts       Header and footer menus (mirror the live site)
  lib/                  GSAP setup, routes and active-link helpers, structured data, form validation
public/images/          WebP assets taken from the live site
docs/                   Audit, inventories, brand, architecture and animation guidelines
tests/                  unit/ (Vitest) and e2e/ (Playwright)
```

## Editing content

All text and product data live in `src/data/`. Edit there, not in the components.

- **Add a product:**
  1. Add an entry to `products.ts`, plus its slug in `productMenuOrder`.
  2. Add its details to `product-details.ts`.
  3. Put its photos in `public/images/products/` and run the image script.
  The page, menus, sitemap, `llms.txt` and structured data update automatically.
- **Change contact details:** edit `company` in `site-content.ts`. The header, footer, contact page and structured data all read from it.

## Deployment

Vercel deploys automatically on every push to `main`.

## Documentation

See [`docs/`](docs):
- [website audit](docs/website-audit.md)
- [pages inventory](docs/pages-inventory.md)
- [products inventory](docs/products-inventory.md)
- [assets inventory](docs/assets-inventory.md)
- [brand guidelines](docs/brand-guidelines.md)
- [architecture](docs/architecture.md)
- [animation guidelines](docs/animation-guidelines.md)
- [implementation plan](docs/implementation-plan.md), which includes the open content decisions for the client

## Notes

- **Enquiry form:** there is no backend endpoint yet. A valid enquiry opens the visitor's email app, addressed to the company and pre-filled with the form contents.
- **Live-site wording:** product names keep the live site's spelling (e.g. "Sterllizer", "Mixuture") because they are part of the URLs. Any correction needs client approval and redirects.

## License

Proprietary. Content, images and the JB Brothers logo belong to JB Brothers.
