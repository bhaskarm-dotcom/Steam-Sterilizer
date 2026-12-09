import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import { Parallax } from "@/components/animations/Parallax";
import { Counter } from "@/components/animations/Counter";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/common/Button";
import { about, company, listedClientCount } from "@/data/site-content";

const stats = [
  { value: company.established, format: false, suffix: "", label: "Establishment of Company" },
  { value: company.landAreaSqFt, format: true, suffix: "", label: "Sq.ft. Total Land Area" },
  { value: company.constructedAreaSqFt, format: true, suffix: "", label: "Sq.ft. Constructed Area" },
  { value: listedClientCount, format: false, suffix: "", label: "Clients on our valued-client list" },
];

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden py-24 lg:py-36">
      <div aria-hidden="true" className="bg-blueprint-light absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        {/* Image collage */}
        <div className="relative">
          <Reveal variant="clip" className="relative overflow-hidden rounded-[28px]">
            <Parallax className="aspect-[4/5] sm:aspect-[5/5]" amount={16}>
              <Image
                src="/images/products/batch-steam-sterilizer-chamber.webp"
                alt="Stainless steel batch steam sterilizer chamber with operator control console"
                fill
                sizes="(min-width: 1024px) 600px, 100vw"
                className="object-cover"
              />
            </Parallax>
          </Reveal>
          <Reveal
            variant="scale"
            delay={0.3}
            className="absolute -bottom-10 -right-3 w-[46%] overflow-hidden rounded-3xl border-[6px] border-white shadow-2xl sm:-right-8"
          >
            <div className="relative aspect-square">
              <Image
                src="/images/products/steam-sterilizer-1.webp"
                alt="Retort steam sterilizer with radial locking door"
                fill
                sizes="280px"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal
            variant="left"
            delay={0.45}
            className="absolute -left-3 top-8 rounded-2xl bg-indigo-700 px-6 py-5 text-white shadow-xl sm:-left-8"
          >
            <p className="font-display text-4xl font-black leading-none">{company.established}</p>
            <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">Established</p>
          </Reveal>
        </div>

        {/* Copy */}
        <div>
          <SectionHeading
            id="about-title"
            eyebrow="About JB Brothers"
            title="The House of Karsandas Bechardas & Sons"
            intro={<p>{about.intro}</p>}
          />
          <Reveal stagger={0.12} className="mt-6 space-y-5 leading-relaxed text-steel-600">
            {about.paragraphs.slice(0, 2).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>

          <Reveal stagger={0.1} className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-steel-200 pt-10">
            {stats.map((s) => (
              <div key={s.label}>
                <Counter
                  value={s.value}
                  format={s.format}
                  suffix={s.suffix}
                  className="font-display text-[clamp(2rem,3.6vw,3rem)] font-black leading-none text-indigo-700"
                />
                <p className="mt-2 text-sm text-steel-600">{s.label}</p>
              </div>
            ))}
          </Reveal>

          <Reveal className="mt-10 flex flex-wrap items-center gap-6">
            <Button href="/about-us/" variant="outline">
              More About Us
            </Button>
            <p className="text-sm text-steel-600">
              Founder: <strong className="text-indigo-900">{company.founder}</strong>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
