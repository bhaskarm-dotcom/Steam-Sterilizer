import { Reveal } from "@/components/animations/Reveal";
import { Counter } from "@/components/animations/Counter";
import { company, listedClientCount } from "@/data/site-content";

const stats = [
  { value: company.established, format: false, label: "Establishment of Company" },
  { value: company.landAreaSqFt, format: true, label: "Sq.ft. Total Land Area" },
  { value: company.constructedAreaSqFt, format: true, label: "Sq.ft. Constructed Area" },
  { value: listedClientCount, format: false, label: "Clients on our valued-client list" },
];

export function StatsSection() {
  return (
    <section aria-label="JB Brothers in numbers" className="relative isolate overflow-hidden bg-indigo-950 py-16 text-white lg:py-20">
      <div aria-hidden="true" className="bg-blueprint absolute inset-0 -z-10 opacity-60" />
      <div className="container-x">
        <Reveal stagger={0.1} className="grid grid-cols-2 gap-x-6 gap-y-10 text-center lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <Counter
                value={s.value}
                format={s.format}
                className="font-display text-[clamp(2.25rem,4.2vw,3.5rem)] font-bold leading-none text-cyan-300"
              />
              <p className="mt-3 text-sm text-white/70 sm:text-base">{s.label}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
