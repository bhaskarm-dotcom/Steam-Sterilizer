import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import { Counter } from "@/components/animations/Counter";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/common/Button";
import { clientLogos, listedClientCount, sampleTextileClients } from "@/data/site-content";

function LogoRow({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center gap-6 pr-6" aria-hidden={hidden || undefined}>
      {clientLogos.map((c) => (
        <li
          key={c.name}
          className="flex h-28 w-48 shrink-0 items-center justify-center rounded-2xl border border-steel-200 bg-white p-5 grayscale transition-[filter,border-color] duration-500 hover:border-brand-cyan/40 hover:grayscale-0"
        >
          <Image
            src={c.src}
            alt={hidden ? "" : c.name}
            width={160}
            height={80}
            className="h-auto max-h-16 w-auto max-w-full object-contain"
          />
        </li>
      ))}
    </ul>
  );
}

export function ClientsSection() {
  return (
    <section id="clients" aria-labelledby="clients-title" className="overflow-hidden py-24 lg:py-32">
      <div className="container-x flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading id="clients-title" eyebrow="Our Clients" title="Trusted by food and textile manufacturers" />
        <Reveal className="flex items-end gap-5 lg:text-right">
          <Counter value={listedClientCount} format={false} className="font-display text-6xl font-black leading-none text-indigo-700" />
          <p className="max-w-[12rem] text-sm text-steel-600">valued clients listed on our client register</p>
        </Reveal>
      </div>

      {/* Logo marquee: pauses on hover/focus, static wrap for reduced motion */}
      <Reveal variant="fade" className="marquee relative mt-14">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-40" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-40" />
        <div className="marquee-track flex w-max">
          <LogoRow />
          <LogoRow hidden />
        </div>
      </Reveal>

      <div className="container-x mt-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <p className="max-w-3xl text-sm leading-relaxed text-steel-600">
          Including {sampleTextileClients.join(", ")} and many more.
        </p>
        <Button href="/our-clients/" variant="outline" className="shrink-0">
          View Client List
        </Button>
      </div>
    </section>
  );
}
