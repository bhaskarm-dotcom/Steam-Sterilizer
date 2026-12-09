# Implementation Plan

| Phase | Scope | Gate |
|---|---|---|
| 1 ✅ | Audit live site, collect assets, inventories, brand, architecture | — |
| 2 ✅ | Design system + animation system + **homepage** | **Human approval (current)** |
| 3 | Shared inner-page template (`PageHero`, breadcrumbs, page transition) + company pages: About Us, MD's Desk, R&D, Vision, Mission, Quality, Management, Export, Our Clients, Contact, Feedback, Infrastructure, Network, Gallery, Products index | Review |
| 4 | Product detail template + 21 product pages (features, specs, gallery, related products, enquiry CTA, Product JSON-LD where verified) | Review |
| 5 | Full test pass, Lighthouse, code review, final report | **Human approval before any deployment** |

## Open decisions for the client (blocking later phases, not the homepage)
1. Fix spelling in product names (e.g. "Sterllizer", "Mixuture", "Ribben")? Names double as URLs — renaming would need redirects.
2. Primary email: `j.b.brothers@hotmail.com` (home/footer) vs `kbsons@hotmail.com` (Contact page).
3. Mission text mentions "bags" — likely copied from another company; confirm.
4. Company age: About says "five decades", Vision says "47 years", profile says "Est. 1945". Homepage uses only "Est. 1945".
5. Enquiry delivery: keep mailto, or provide an email/CRM endpoint.
6. Product categories used in the homepage filter are **new** groupings — approve or rename.
7. Industry pages (Food/Textile/Fabrication/Chemical Vessel) do not exist on the live site — create or keep as homepage-only?
