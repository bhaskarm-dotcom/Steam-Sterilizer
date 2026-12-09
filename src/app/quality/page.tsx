import type { Metadata } from "next";
import { ShieldCheck, Target } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/animations/Reveal";
import { ExploreMore } from "@/components/common/ExploreMore";
import { quality } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Quality",
  description:
    "JB Brothers quality objective and quality policy: Total Quality Management, computer aided machineries and in-house testing laboratories.",
  alternates: { canonical: "/quality/" },
};

export default function QualityPage() {
  const blocks = [
    { icon: Target, title: "Quality Objective", text: quality.objective },
    { icon: ShieldCheck, title: "Quality Policy", text: quality.policy },
  ];
  return (
    <>
      <PageHero
        title="Quality"
        eyebrow="Quality Objective & Policy"
        crumbs={[{ label: "Quality", href: "/quality/" }]}
        image="/images/banners/cookies-factory-PXE45ME-1.webp"
      />
      <section aria-label="Quality" className="py-20 lg:py-28">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          {blocks.map((b, i) => (
            <Reveal
              key={b.title}
              as="article"
              variant={i === 0 ? "left" : "right"}
              aria-labelledby={`q-${i}`}
              className="rounded-[28px] border border-steel-200 bg-white p-8 sm:p-12"
            >
              <span className="flex size-16 items-center justify-center rounded-2xl bg-indigo-700 text-white">
                <b.icon aria-hidden="true" className="size-7" />
              </span>
              <h2 id={`q-${i}`} className="mt-8 font-display text-3xl font-extrabold text-indigo-900">
                {b.title}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-steel-600">{b.text}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <ExploreMore current="/quality/" />
    </>
  );
}
