import { Award, Factory, Medal, Microscope } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { about, company } from "@/data/site-content";

/** Reasons are restatements of verified facts from About Us, Quality and R&D pages. */
const reasons = [
  {
    icon: Factory,
    title: `Manufacturing since ${company.established}`,
    text: `Founded by ${company.founder} in Ahmedabad — the former Manchester of India.`,
  },
  {
    icon: Medal,
    title: "Award-winning engineering",
    text: about.achievements[0],
  },
  {
    icon: Award,
    title: "Recognised by industry",
    text: about.achievements[1],
  },
  {
    icon: Microscope,
    title: "Constant R&D",
    text: "Consistent Research and Development has lead to the creation of new products and have also ensured improvements in the existing products.",
  },
];

export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-title" className="relative overflow-hidden bg-steel-50 py-24 lg:py-36">
      <div className="container-x">
        <SectionHeading
          id="why-title"
          align="center"
          eyebrow="Why Choose Us"
          title="Decades of trust in every machine"
          className="mx-auto"
        />

        <Reveal as="ul" stagger={0.1} className="mt-16 grid gap-px overflow-hidden rounded-[28px] bg-steel-200 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r) => (
            <li key={r.title} className="group relative bg-white p-8 transition-colors duration-500 hover:bg-indigo-900 lg:p-10">
              <r.icon
                aria-hidden="true"
                className="size-10 text-brand-cyan transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-1 group-hover:scale-110"
                strokeWidth={1.5}
              />
              <h3 className="mt-8 font-display text-xl font-bold text-indigo-900 transition-colors duration-500 group-hover:text-white">
                {r.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-steel-600 transition-colors duration-500 group-hover:text-white/75">
                {r.text}
              </p>
            </li>
          ))}
        </Reveal>

        <Reveal className="mx-auto mt-12 max-w-3xl rounded-3xl border border-cyan-500/30 bg-cyan-100/50 p-6 text-center text-sm leading-relaxed text-indigo-900 sm:p-8">
          <strong className="font-display">Gold Medal for Import Substitution</strong> — awarded by The Association of
          Merchants (India), Mumbai, for the manufacture of the drum type Nylon Tow Washing machine.
        </Reveal>
      </div>
    </section>
  );
}
