import Image from "next/image";
import { Cpu, FlaskConical, Ruler, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { Parallax } from "@/components/animations/Parallax";
import { SectionHeading } from "@/components/common/SectionHeading";
import { company, quality } from "@/data/site-content";

/** All statements below are taken from the live About Us, Quality and Management pages. */
const capabilities = [
  {
    icon: Cpu,
    title: "Computer aided machineries",
    text: "Computer aided machineries and talented and experienced people, who has a constant watch on product and quality at each levels of manufacturing.",
    source: "Quality",
  },
  {
    icon: FlaskConical,
    title: "Own testing laboratories",
    text: "It has its own testing laboratories which helps in dominating the performance to the prescribed standards applicable.",
    source: "Quality",
  },
  {
    icon: ShieldCheck,
    title: "Total quality management",
    text: quality.tqm,
    source: "Management",
  },
  {
    icon: Ruler,
    title: `${company.landAreaSqFt.toLocaleString("en-IN")} sq.ft. site`,
    text: `Total land area of ${company.landAreaSqFt.toLocaleString("en-IN")} sq.ft. with ${company.constructedAreaSqFt.toLocaleString("en-IN")} sq.ft. constructed area in Ahmedabad, Gujarat.`,
    source: "About Us",
  },
];

export function CapabilitiesSection() {
  return (
    <section id="capabilities" aria-labelledby="capabilities-title" className="py-24 lg:py-36">
      <div className="container-x grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="capabilities-title"
            eyebrow="Manufacturing Capabilities"
            title="Engineered in-house, checked at every level"
            intro={<p>{quality.objective}</p>}
          />
          <Reveal variant="clip" delay={0.1} className="mt-10 overflow-hidden rounded-btn">
            <Parallax className="aspect-[16/10]" amount={18}>
              <Image
                src="/images/products/continuous-steam-sterilizer-4.webp"
                alt="Continuous fluid bed dryer line built by JB Brothers"
                fill
                sizes="(min-width: 1024px) 520px, 100vw"
                className="object-cover"
              />
            </Parallax>
          </Reveal>
        </div>

        <Reveal as="ol" stagger={0.12} className="grid content-start gap-5 sm:grid-cols-2 lg:self-end">
          {capabilities.map((c, i) => (
            <li
              key={c.title}
              className="group relative overflow-hidden rounded-btn border border-steel-200 bg-white p-8 transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-1 hover:border-brand-cyan/40 hover:shadow-[0_24px_50px_-28px_rgb(57_49_133/0.5)] sm:odd:translate-y-10 sm:odd:hover:translate-y-9"
            >
              <span
                aria-hidden="true"
                className="absolute -right-4 -top-6 font-display text-[7rem] font-bold leading-none text-indigo-50 transition-colors duration-500 group-hover:text-cyan-100"
              >
                {i + 1}
              </span>
              <span className="relative flex size-14 items-center justify-center rounded-btn bg-indigo-700 text-white transition-[background-color,transform] duration-500 group-hover:rotate-[-6deg] group-hover:bg-brand-cyan">
                <c.icon aria-hidden="true" className="size-6" />
              </span>
              <h3 className="relative mt-8 font-display text-xl font-bold text-indigo-900">{c.title}</h3>
              <p className="relative mt-3 text-sm leading-relaxed text-steel-600">{c.text}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
