import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { TextBlock } from "@/components/common/TextBlock";
import { ExploreMore } from "@/components/common/ExploreMore";
import { mission } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Mission",
  description: "The mission of JB Brothers: good corporate culture, moral values, ethics and transparency, and effective solutions for client requirements.",
  alternates: { canonical: "/mission/" },
};

export default function MissionPage() {
  return (
    <>
      <PageHero
        title="Mission"
        eyebrow="Our Mission"
        crumbs={[{ label: "Mission", href: "/mission/" }]}
        image="/images/banners/mission.webp"
      />
      <section aria-label="Mission" className="py-20 lg:py-28">
        <div className="container-x">
          <TextBlock lead paragraphs={mission} className="max-w-4xl" />
        </div>
      </section>
      <ExploreMore current="/mission/" />
    </>
  );
}
