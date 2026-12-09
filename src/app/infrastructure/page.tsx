import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/animations/Reveal";
import { Counter } from "@/components/animations/Counter";
import { ExploreMore } from "@/components/common/ExploreMore";
import { about, company } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Infrastructure",
  description: `JB Brothers infrastructure in Ahmedabad: ${company.landAreaSqFt.toLocaleString("en-IN")} sq.ft. total land area and ${company.constructedAreaSqFt.toLocaleString("en-IN")} sq.ft. constructed area.`,
  alternates: { canonical: "/infrastructure/" },
};

/** The live page says "Coming Soon"; only verified company-profile facts are shown. */
export default function InfrastructurePage() {
  return (
    <>
      <PageHero
        title="Infrastructure"
        eyebrow="Our Facility"
        crumbs={[{ label: "Infrastructure", href: "/infrastructure/" }]}
        image="/images/banners/Infrastructure.webp"
      />
      <section aria-label="Infrastructure" className="py-20 lg:py-28">
        <div className="container-x">
          <Reveal stagger={0.1} className="grid gap-5 sm:grid-cols-2">
            {[
              { value: company.landAreaSqFt, label: "Sq.ft. Total Land Area" },
              { value: company.constructedAreaSqFt, label: "Sq.ft. Constructed Area" },
            ].map((s) => (
              <div key={s.label} className="rounded-[28px] border border-steel-200 bg-white p-10">
                <Counter value={s.value} className="font-display text-5xl font-black text-indigo-700" />
                <p className="mt-3 text-steel-600">{s.label}</p>
              </div>
            ))}
          </Reveal>
          <Reveal as="p" className="mt-10 max-w-3xl text-lg leading-relaxed text-steel-600">
            {about.infrastructure}
          </Reveal>
          <Reveal as="p" className="mt-6 inline-block rounded-full bg-cyan-100 px-5 py-2 text-sm font-bold text-indigo-900">
            More details coming soon.
          </Reveal>
        </div>
      </section>
      <ExploreMore current="/infrastructure/" />
    </>
  );
}
