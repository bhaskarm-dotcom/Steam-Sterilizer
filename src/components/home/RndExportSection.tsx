import Image from "next/image";
import { FlaskConical, Globe2 } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/common/Button";
import { exportContent, rnd } from "@/data/site-content";

export function RndExportSection() {
  return (
    <section aria-label="Research & Development and Export" className="py-24 lg:py-36">
      <div className="container-x grid gap-6 lg:grid-cols-2">
        <Reveal
          as="article"
          variant="left"
          aria-labelledby="rnd-title"
          className="group relative flex flex-col overflow-hidden rounded-[28px] border border-steel-200 bg-white p-8 sm:p-12"
        >
          <span className="flex size-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700 transition-colors duration-500 group-hover:bg-indigo-700 group-hover:text-white">
            <FlaskConical aria-hidden="true" className="size-7" />
          </span>
          <p className="eyebrow mt-10 text-cyan-700">R &amp; D</p>
          <h2 id="rnd-title" className="mt-4 text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-tight text-indigo-900">
            Research and Development
          </h2>
          <p className="mt-6 flex-1 leading-relaxed text-steel-600">{rnd}</p>
          <div className="mt-10">
            <Button href="/r-d/" variant="outline">
              More on R&amp;D
            </Button>
          </div>
        </Reveal>

        <Reveal
          as="article"
          variant="right"
          aria-labelledby="export-title"
          className="relative isolate flex flex-col overflow-hidden rounded-[28px] bg-indigo-900 p-8 text-white sm:p-12"
        >
          <Image
            src="/images/banners/export.webp"
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="-z-10 object-cover opacity-20"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-900 via-indigo-900/90 to-indigo-950/80" />
          <span className="flex size-16 items-center justify-center rounded-2xl bg-white/10 text-cyan-300">
            <Globe2 aria-hidden="true" className="size-7" />
          </span>
          <p className="eyebrow mt-10 text-cyan-300">Export</p>
          <h2 id="export-title" className="mt-4 text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-tight">
            Enquiries from various parts of the world
          </h2>
          <p className="mt-6 leading-relaxed text-white/75">{exportContent.text}</p>
          <p className="mt-4 leading-relaxed text-white/75">{exportContent.focus}</p>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Export focus regions">
            {exportContent.regions.map((r) => (
              <li key={r} className="rounded-full border border-white/20 px-4 py-2 text-sm font-bold">
                {r}
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Button href="/export/" variant="light">
              Export Details
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
