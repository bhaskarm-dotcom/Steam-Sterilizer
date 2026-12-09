# Component Inventory

| Component | Path | Client? | Notes |
|---|---|---|---|
| Header | `components/layout/Header.tsx` | ✔ | Transparent → solid on scroll, hides on scroll-down, product mega menu with image preview, active state |
| MobileMenu | `components/layout/MobileMenu.tsx` | ✔ | Slide-in dialog, focus trap, Escape, products accordion |
| Footer / FooterWordmark | `components/layout/` | wordmark ✔ | Live footer menus + all 21 product links, scrubbed wordmark |
| Button | `components/common/Button.tsx` | — | Pill CTA, colour sweep + arrow, 4 variants |
| SectionHeading | `components/common/SectionHeading.tsx` | — | Eyebrow + SplitHeading + intro |
| ProductCard | `components/common/ProductCard.tsx` | — | Reused by homepage, later by product index/related products |
| EnquiryForm | `components/common/EnquiryForm.tsx` | ✔ | Validation, aria-invalid/describedby, focus first error |
| Reveal, SplitHeading, Parallax, Counter, SmoothScroll | `components/animations/` | ✔ | Animation system (see `animation-guidelines.md`) |
| Hero, AboutSection, ProductsSection, IndustriesSection, CapabilitiesSection, WhyChooseUs, MdsDesk, ClientsSection, GallerySection (+Lightbox), RndExportSection, ContactSection | `components/home/` | mixed | One per homepage section |

Planned (later phases): `PageHero`, `Breadcrumbs`, `PageTransition` (`app/template.tsx`), `SpecTable`, `ProductGallery`, `RelatedProducts`.
