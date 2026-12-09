# Website Audit — steamsterilizer.in (JB Brothers)

Audit date: 2026-12-09. Method: HTTP fetch of the live homepage, the public WordPress REST API (`/wp-json/wp/v2/pages`, `/wp-json/wp/v2/media`) and the gallery page. The live site was **read only** — nothing was changed.

## Platform
- WordPress, theme **"nah"**, WPBakery (js_composer) page builder, Revolution Slider.
- 38 published pages (see `pages-inventory.md`).
- Font loaded: Montserrat 700 (Google Fonts) for slider titles.

## Homepage sections (live, in order)
1. Header — white logo, main menu (Home, Products ▾, Management, Quality, Export, Infrastructure, Mission, Network), search.
2. Revolution Slider hero — title "FOOD PROCESSING MACHINERY" over spice photography (`new_banner-1.jpg`, `second_banner.jpg`).
3. Featured products strip — Semi Continues Steam Sterlizer (03), Batch Steam Sterlizer (02), Continues Steam Sterlizer (01).
4. "What We Do" — Food Insustry, Textile Industry, Fabrication, Chemical Vessal (icons only, no copy).
5. "The Gallery" — company video `jb_brothers.mp4` + a WPBakery media grid that **renders empty** (grid shortcode reports `failed_to_get_id`).
6. Testimonial slider — **empty** (no testimonials in markup).
7. "MD's Desk" — three-paragraph message over parallax image.
8. "Our Clients" — 15 client logos.
9. Contact Us — address, email, phone.
10. Footer — two link columns, copyright "Copyright 2018 by JB Brothers".

## Content issues found (presentation-only fixes allowed; meaning preserved)
| Issue | Where | Handling in redesign |
|---|---|---|
| Spelling: "Sterllizer", "Sterlizer", "Continues", "Mixuture", "Ribben", "Insustry", "Vessal", "Procesing", "Plasting" | Product names, homepage labels, MD's Desk | **Kept as-is for now** — product names are URLs/brand content. Flagged for client decision (see Open Questions). |
| Two different emails: `j.b.brothers@hotmail.com` (home/footer) and `kbsons@hotmail.com` (Contact page) | Home vs Contact | Both shown; client must confirm which is primary. |
| Contact page has extra Phone `+91 – 79 – 22200977` and Fax `+91-79 – 22200593` not on homepage | Contact | Included in homepage contact block. |
| Mission text mentions "We donot want to manufacture only bags" | Mission | Out of homepage scope; flag for client. |
| "Coming Soon" pages: Network, Infrastructure, Tray dryer, Fruits & vegetable Cutting machine | Various | Pages to be preserved later; products shown on home without a description. |
| Empty pages: Gallery, Products, Our Service (no content in REST) | — | Unavailable; homepage gallery built from genuine product photographs + company video. |
| Feedback page contains only the word "Address" (form likely plugin-rendered) | Feedback | Out of homepage scope; inspect in page phase. |
| Hero "machinery" slider uses spice stock imagery, not machines | Hero | Redesign pairs real machine photo (semi-continuous plant) with the spice imagery. |

## SEO / accessibility observations
- Multiple `<h1>` on homepage (every section title is an `h1`).
- Product images lack descriptive alt text on product pages (alt = file name style).
- Title: "JB Brothers – Leading Food Processing Machinary Company" ("Machinary" typo).
- No meta description found on homepage.
- Video has no captions/transcript.
- Footer copyright year frozen at 2018.

## Unavailable / not verified
- The full Gallery page contents (AJAX grid fails on live site).
- Any product "short description" — product pages contain only feature lists; cards use the first feature line where it is descriptive.
- Social media links — **none found** on the live site.
- Infrastructure / manufacturing capability content — page is "Coming Soon". Homepage "Manufacturing Capabilities" uses verified About Us company-profile facts only.
- No certifications listed anywhere; none shown.

## Text edits applied in the redesign (meaning unchanged — please confirm)
- About Us: "Nylon **Two** washing machine" → "Nylon **Tow**" (the same page and award text use "Tow"); "far **sighed**" → "far **sighted**".
- Site title: "Food Processing **Machinary**" → "**Machinery**".
- MD's Desk paragraphs, product names, Vision/Export text: **unchanged**, including original spelling.
