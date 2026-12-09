import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { TextBlock } from "@/components/common/TextBlock";
import { ExploreMore } from "@/components/common/ExploreMore";
import { vision } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Vision",
  description: "The vision of JB Brothers: high proficiency and honesty in our dealings, and transparent, accountable practice for our customers.",
  alternates: { canonical: "/vision/" },
};

export default function VisionPage() {
  return (
    <>
      <PageHero title="Vision" eyebrow="Our Vision" crumbs={[{ label: "Vision", href: "/vision/" }]} />
      <section aria-label="Vision" className="py-20 lg:py-28">
        <div className="container-x">
          <TextBlock lead paragraphs={vision} className="max-w-4xl" />
        </div>
      </section>
      <ExploreMore current="/vision/" />
    </>
  );
}
