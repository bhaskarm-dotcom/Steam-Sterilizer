import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ProductsSection } from "@/components/home/ProductsSection";
import { JsonLd } from "@/components/common/JsonLd";
import { company } from "@/data/site-content";
import { productHref, products } from "@/data/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "All JB Brothers machinery: steam sterilizers, ETO sterilizer, MBR fumigation machine, blenders, mixers, pumps, dryers, filling machines, kettles, washers, conveyers and walk-in cold rooms.",
  alternates: { canonical: "/products/" },
};

export default function ProductsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "JB Brothers products",
          numberOfItems: products.length,
          itemListElement: products.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: p.name,
            url: `${company.url}${productHref(p.slug)}`,
          })),
        }}
      />
      <PageHero
        title="Our Products"
        eyebrow="Food Processing Machinery"
        intro={`${products.length} machines across sterilization, fumigation, mixing, drying and food processing & handling.`}
        crumbs={[{ label: "Products", href: "/products/" }]}
      />
      <ProductsSection catalog />
    </>
  );
}
