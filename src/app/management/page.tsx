import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { TextBlock } from "@/components/common/TextBlock";
import { ExploreMore } from "@/components/common/ExploreMore";
import { management } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Management",
  description:
    "Management at JB Brothers: technical support and quality products for international and Indian markets, with a total quality management programme.",
  alternates: { canonical: "/management/" },
};

export default function ManagementPage() {
  return (
    <>
      <PageHero
        title="Management"
        eyebrow="Our Management"
        crumbs={[{ label: "Management", href: "/management/" }]}
        image="/images/banners/managment.webp"
      />
      <section aria-label="Management" className="py-20 lg:py-28">
        <div className="container-x">
          <TextBlock lead paragraphs={[management]} className="max-w-4xl" />
        </div>
      </section>
      <ExploreMore current="/management/" />
    </>
  );
}
