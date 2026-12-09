import type { Metadata } from "next";
import { Globe2, Mail } from "lucide-react";
import { AppLink as Link } from "@/components/common/AppLink";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/animations/Reveal";
import { TextBlock } from "@/components/common/TextBlock";
import { ExploreMore } from "@/components/common/ExploreMore";
import { company, exportContent } from "@/data/site-content";
import { productHref, products } from "@/data/products";

export const metadata: Metadata = {
  title: "Export",
  description:
    "JB Brothers exports steam sterilizers, ETO sterilizers, MBR fumigation machines, blenders, pumps and dryers, focusing on European, African, Russian and other Asian countries.",
  alternates: { canonical: "/export/" },
};

/** Products named in the live Export text, in the same order. */
const exported = [
  "batch-steam-sterilizer-2",
  "retort-steam-sterilizer",
  "eto-sterilizer",
  "continuous-steam-sterilizer-with-dryer",
  "mbr-fumigation-machine",
  "mass-ribben-paddle-blender",
  "cone-mixuture",
  "s-s-liquid-mixing",
  "s-s-centrifugal-pump",
  "vacuum-dryer",
  "continuous-conveyor-dryer",
  "tray-dryer",
].map((slug) => products.find((p) => p.slug === slug)!);

export default function ExportPage() {
  return (
    <>
      <PageHero
        title="Export"
        eyebrow="Worldwide Enquiries"
        crumbs={[{ label: "Export", href: "/export/" }]}
        image="/images/banners/export.webp"
      />
      <section aria-labelledby="export-title" className="py-20 lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <TextBlock id="export-title" eyebrow="Export" title="Enquiries from various parts of the world" paragraphs={[exportContent.text, exportContent.focus]} />
            <Reveal className="mt-8 flex flex-wrap items-center gap-3 text-lg text-steel-600">
              {exportContent.mailLine}
              <a href={`mailto:${company.email}`} className="inline-flex items-center gap-2 font-bold text-cyan-700 underline underline-offset-4 hover:text-indigo-700">
                <Mail aria-hidden="true" className="size-5" />
                {company.email}
              </a>
            </Reveal>
          </div>
          <Reveal variant="right" className="bg-blueprint rounded-[28px] bg-indigo-900 p-8 text-white sm:p-10 lg:self-start">
            <Globe2 aria-hidden="true" className="size-10 text-cyan-300" />
            <h2 className="mt-6 font-display text-2xl font-extrabold">Export focus</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {exportContent.regions.map((r) => (
                <li key={r} className="rounded-full border border-white/20 px-4 py-2 text-sm font-bold">
                  {r}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="exported-title" className="pb-20 lg:pb-28">
        <div className="container-x">
          <Reveal as="h2" id="exported-title" className="font-display text-2xl font-extrabold text-indigo-900 sm:text-3xl">
            Machinery supplied for export
          </Reveal>
          <Reveal as="ul" stagger={0.04} className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {exported.map((p) => (
              <li key={p.slug}>
                <Link
                  href={productHref(p.slug)}
                  className="flex min-h-14 items-center justify-between gap-4 rounded-2xl border border-steel-200 bg-white px-5 font-bold text-indigo-900 transition-[border-color,color] hover:border-brand-cyan/50 hover:text-cyan-700"
                >
                  {p.name}
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </Reveal>
        </div>
      </section>
      <ExploreMore current="/export/" />
    </>
  );
}
