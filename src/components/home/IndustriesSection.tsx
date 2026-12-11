import {
  FlaskConical,
  Shirt,
  UtensilsCrossed,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { industries } from "@/data/site-content";

const icons: Record<string, LucideIcon> = {
  food: UtensilsCrossed,
  textile: Shirt,
  fabrication: Wrench,
  chemical: FlaskConical,
};

/** "What We Do" — the four industries from the live homepage: icon, title and short text. */
export function IndustriesSection() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-title"
      className="bg-blueprint relative overflow-hidden bg-indigo-900 py-24 text-white lg:py-32"
    >
      <div
        aria-hidden="true"
        className="absolute -right-40 -top-40 size-[520px] rounded-full bg-brand-cyan/20 blur-[120px]"
      />
      <div className="container-x relative">
        <SectionHeading
          id="industries-title"
          tone="dark"
          eyebrow="What We Do"
          title="Industries we serve"
        />

        <Reveal
          as="ul"
          stagger={0.1}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {industries.map((ind) => {
            const Icon = icons[ind.id];
            return (
              <li
                key={ind.id}
                className="group rounded-btn border border-white/10 bg-white/[0.04] p-8 transition-[background-color,border-color,transform] duration-500 hover:-translate-y-1.5 hover:border-brand-cyan/60 hover:bg-white/[0.08]"
              >
                <span className="flex size-16 items-center justify-center rounded-btn bg-brand-cyan transition-transform duration-500 group-hover:-rotate-6">
                  <Icon
                    aria-hidden="true"
                    className="size-8 text-white"
                    strokeWidth={1.75}
                  />
                </span>
                <h3 className="mt-8 font-display text-2xl font-bold leading-tight">
                  {ind.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-white/70">
                  {ind.note}
                </p>
              </li>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
