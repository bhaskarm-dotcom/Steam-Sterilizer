import type { Metadata } from "next";
import { Quote } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/animations/Reveal";
import { ExploreMore } from "@/components/common/ExploreMore";
import { mdsDesk } from "@/data/site-content";

export const metadata: Metadata = {
  title: "MD's Desk",
  description: "A message from the Managing Director of JB Brothers, Ahmedabad — food processing machinery manufacturer.",
  alternates: { canonical: "/mds-desk/" },
};

export default function MdsDeskPage() {
  return (
    <>
      <PageHero
        title="MD's Desk"
        eyebrow="Message from the Managing Director"
        crumbs={[{ label: "MD's Desk", href: "/mds-desk/" }]}
      />
      <section aria-label="Message" className="py-20 lg:py-28">
        <div className="container-x grid gap-10 lg:grid-cols-[auto_1fr] lg:gap-20">
          <Reveal variant="scale">
            <span className="flex size-24 items-center justify-center rounded-full bg-cyan-700 lg:size-32">
              <Quote aria-hidden="true" className="size-10 text-white lg:size-14" />
            </span>
          </Reveal>
          <blockquote className="max-w-4xl">
            <Reveal as="p" className="font-display text-[clamp(1.5rem,3vw,2.5rem)] font-bold leading-snug text-indigo-900">
              {mdsDesk[0]}
            </Reveal>
            <Reveal stagger={0.15} className="mt-10 space-y-6 text-lg leading-relaxed text-steel-600">
              {mdsDesk.slice(1).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
          </blockquote>
        </div>
      </section>
      <ExploreMore current="/mds-desk/" />
    </>
  );
}
