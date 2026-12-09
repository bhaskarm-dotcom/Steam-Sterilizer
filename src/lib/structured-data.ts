import { company } from "@/data/site-content";
import { products, productHref } from "@/data/products";

/** schema.org Organization built only from verified live-site details. */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    url: company.url,
    logo: `${company.url}/images/brand/jb-brothers-logo.png`,
    foundingDate: String(company.established),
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
    makesOffer: products.map((p) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Product", name: p.name, url: `${company.url}${productHref(p.slug)}` },
    })),
  };
}
