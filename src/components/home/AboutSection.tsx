import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import { Parallax } from "@/components/animations/Parallax";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/common/Button";
import { about, company } from "@/data/site-content";

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden py-24 lg:py-36">
      <div aria-hidden="true" className="bg-blueprint-light absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      <div className="container-x grid items-start gap-16 lg:grid-cols-2 lg:gap-20">
        {/* Image collage */}
        <div className="relative">
          <Reveal variant="clip" className="relative overflow-hidden rounded-btn">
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
            className="absolute -bottom-10 -right-3 w-[46%] overflow-hidden rounded-btn border-[6px] border-white shadow-2xl sm:-right-8"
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
            className="absolute -left-3 top-8 rounded-btn bg-indigo-700 px-6 py-5 text-white shadow-xl sm:-left-8"
          >
            <p className="font-display text-4xl font-bold leading-none">{company.established}</p>
            <p className="mt-1 text-xs font-bold tracking-wide text-cyan-300">Established</p>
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
