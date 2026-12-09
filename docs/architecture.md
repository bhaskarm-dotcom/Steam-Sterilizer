# Architecture

## Stack
Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS v4 · GSAP 3.15 (ScrollTrigger, SplitText, `@gsap/react`) · Motion for React 15 · Lenis · lucide-react · Vitest + Testing Library · Playwright + axe-core.

## Rendering
Every page is **statically prerendered** (`○ Static`). Content lives in typed data files, so pages are pure HTML at build time — best for SEO and LCP. Client JS is limited to interactive/animated islands (`"use client"` components).

## Structure
```
src/
  app/                layout.tsx (fonts, header/footer, smooth scroll, motion bootstrap)
                      page.tsx (homepage), not-found.tsx, robots.ts, sitemap.ts
  components/
    animations/       SmoothScroll, Reveal, SplitHeading, Parallax, Counter  ← the animation system
    common/           Button, SectionHeading, ProductCard, EnquiryForm
    layout/           Header (+ mega menu), MobileMenu, Footer, FooterWordmark
    home/             one component per homepage section
  data/               products.ts, site-content.ts, navigation.ts   ← single source of content
  lib/                gsap.ts (plugin registration), enquiry.ts (validation), structured-data.ts, cn.ts
tests/
  unit/               Vitest: data integrity, validation, ProductCard
  e2e/                Playwright: homepage, navigation, responsive, axe
docs/                 audit, inventories, brand, architecture, animation, plan
```

## Routing (planned for later phases)
- Company pages: `app/(pages)/<slug>/page.tsx` using one `PageHero` + content template.
- Products: `app/[product]/page.tsx` with `generateStaticParams` from `products.ts` → keeps root-level live URLs like `/eto-sterilizer/`.

## Responsive breakpoints
Tailwind defaults (`sm 640`, `md 768`, `lg 1024`, `xl 1280`, `2xl 1536`) + fluid `clamp()` type. Desktop nav appears at `xl` (8 menu items + CTA need ~1200px); below that, the slide-in menu. Verified for overflow at 320–1920px by Playwright.

## SEO
Metadata API (title template, description, canonical, Open Graph), `robots.txt`, `sitemap.xml`, Organization JSON-LD with verified details, one `h1` per page, semantic landmarks, skip link.

## Enquiry form
Client-side validation (`lib/enquiry.ts`). **No endpoint invented**: a valid form opens the visitor's email client pre-addressed to `j.b.brothers@hotmail.com`. Swap `onSubmit` for an API route once the client chooses a provider.
