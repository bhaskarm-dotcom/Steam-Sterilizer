import { about, company, exportContent, faqs } from "@/data/site-content";
import { productHref, products } from "@/data/products";

/**
 * Homepage JSON-LD as a single @graph (Organization, WebSite, WebPage,
 * product catalogue, FAQPage). Only verified live-site facts are used.
 *
 */
const ORG_ID = `${company.url}/#organization`;
const SITE_ID = `${company.url}/#website`;
const PAGE_ID = `${company.url}/#webpage`;

export function homeJsonLd() {
  const abs = (p: string) => `${company.url}${p}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: company.name,
        alternateName: "JB Food Processing Machinery",
        url: `${company.url}/`,
        logo: { "@type": "ImageObject", url: abs("/images/brand/jb-brothers-logo.webp"), width: 937, height: 192 },
        image: abs("/og/jb-brothers-og.jpg"),
        description:
          "Ahmedabad-based manufacturer of food processing machinery: steam sterilizers, ETO sterilizers, MBR fumigation machines, blenders, mixers, dryers and food handling equipment.",
        foundingDate: String(company.established),
        foundingLocation: { "@type": "Place", name: "Ahmedabad, Gujarat, India" },
        founder: { "@type": "Person", name: company.founder.replace(/^Mr\.\s*/, "") },
        email: company.email,
        telephone: "+91-79-22200977",
        faxNumber: "+91-79-22200593",
        address: {
          "@type": "PostalAddress",
          streetAddress: company.address.street,
          addressLocality: company.address.locality,
          postalCode: company.address.postalCode,
          addressRegion: company.address.state,
          addressCountry: company.address.country,
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            telephone: "+91-9825009661",
            email: company.email,
            areaServed: ["IN", "Europe", "Africa", "RU", "Asia"],
            availableLanguage: ["English"],
          },
        ],
        award: about.achievements,
        knowsAbout: [
          "Steam sterilization of spices, herbs and seeds",
          "ETO sterilization",
          "MBR fumigation",
          "Food processing machinery",
          "Textile processing machinery",
        ],
        areaServed: exportContent.regions,
        hasOfferCatalog: { "@id": `${company.url}/#products` },
      },
      {
        "@type": "WebSite",
        "@id": SITE_ID,
        url: `${company.url}/`,
        name: company.name,
        inLanguage: "en-IN",
        publisher: { "@id": ORG_ID },
      },
      {
        "@type": "WebPage",
        "@id": PAGE_ID,
        url: `${company.url}/`,
        name: company.siteTitle,
        isPartOf: { "@id": SITE_ID },
        about: { "@id": ORG_ID },
        inLanguage: "en-IN",
        primaryImageOfPage: abs("/images/hero/semi-continuous-steam-sterilizer-plant.webp"),
      },
      {
        "@type": "OfferCatalog",
        "@id": `${company.url}/#products`,
        name: "JB Brothers food processing machinery",
        numberOfItems: products.length,
        itemListElement: products.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Product",
            name: p.name,
            url: abs(productHref(p.slug)),
            ...(p.summary ? { description: p.summary } : {}),
            ...(p.image ? { image: abs(p.image) } : {}),
            brand: { "@id": ORG_ID },
            manufacturer: { "@id": ORG_ID },
          },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${company.url}/#faq`,
        isPartOf: { "@id": PAGE_ID },
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
