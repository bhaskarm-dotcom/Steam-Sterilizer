import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/animations/Reveal";
import { Parallax } from "@/components/animations/Parallax";
import { TextBlock } from "@/components/common/TextBlock";
import { ExploreMore } from "@/components/common/ExploreMore";
import { rnd } from "@/data/site-content";

export const metadata: Metadata = {
  title: "R & D",
  description:
    "Research and Development at JB Brothers: constant R&D and adherence to Indian Standards, leading to new products and improvements in existing machinery.",
  alternates: { canonical: "/r-d/" },
};

export default function RndPage() {
  return (
    <>
      <PageHero title="R & D" eyebrow="Research and Development" crumbs={[{ label: "R & D", href: "/r-d/" }]} />
      <section aria-labelledby="rnd-title" className="py-20 lg:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <TextBlock id="rnd-title" eyebrow="R & D" title="Constant Research and Development" lead paragraphs={[rnd]} />
          <Reveal variant="clip" className="overflow-hidden rounded-[28px]">
            <Parallax className="aspect-[4/3]" amount={14}>
              <Image
                src="/images/products/semi-continuous-control-panel.webp"
                alt="Computerized control panel built by JB Brothers"
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </Parallax>
          </Reveal>
        </div>
      </section>
      <ExploreMore current="/r-d/" />
    </>
  );
}
