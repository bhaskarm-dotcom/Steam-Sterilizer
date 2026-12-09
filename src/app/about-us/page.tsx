import type { Metadata } from "next";
import Image from "next/image";
import { Award, Medal, Trophy } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/animations/Reveal";
import { Counter } from "@/components/animations/Counter";
import { Parallax } from "@/components/animations/Parallax";
import { TextBlock } from "@/components/common/TextBlock";
import { ExploreMore } from "@/components/common/ExploreMore";
import { about, company } from "@/data/site-content";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "JB Brothers, Ahmedabad: established in 1945 by Mr. Ramanlal K. Panchal. Company profile, history and awards of the food and textile processing machinery manufacturer.",
  alternates: { canonical: "/about-us/" },
};

const icons = [Medal, Trophy, Award];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Us"
        eyebrow={`Established ${company.established}`}
        intro="Manufacturers of food processing, textile processing and woollen machinery in Ahmedabad — former Manchester of India."
        crumbs={[{ label: "About Us", href: "/about-us/" }]}
        image="/images/banners/about_us.webp"
      />

      <section aria-labelledby="history-title" className="py-20 lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <TextBlock
            id="history-title"
            eyebrow="Our History"
            title="The House of Karsandas Bechardas & Sons"
            lead
            paragraphs={[about.intro, ...about.paragraphs.slice(0, 2), ...about.moreParagraphs, about.paragraphs[2]]}
          />
          <div className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <Reveal variant="clip" className="overflow-hidden rounded-[28px]">
              <Parallax className="aspect-[4/5]" amount={14}>
                <Image
                  src="/images/products/batch-steam-sterilizer-chamber.webp"
                  alt="Stainless steel batch steam sterilizer chamber with operator control console"
                  fill
                  sizes="(min-width: 1024px) 480px, 100vw"
                  className="object-cover"
                />
              </Parallax>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="profile-title" className="bg-blueprint bg-indigo-900 py-20 text-white lg:py-28">
        <div className="container-x">
          <Reveal as="p" variant="fade" className="eyebrow text-cyan-300">
            Company Profile
          </Reveal>
          <Reveal as="h2" id="profile-title" className="mt-4 font-display text-[clamp(1.8rem,3.4vw,2.75rem)] font-extrabold">
            JB Brothers at a glance
          </Reveal>
          <Reveal stagger={0.1} className="mt-12 grid gap-px overflow-hidden rounded-[28px] bg-white/10 sm:grid-cols-3">
            {[
              { value: company.established, format: false, label: "Establishment of Company" },
              { value: company.landAreaSqFt, format: true, label: "Sq.ft. Total Land Area" },
              { value: company.constructedAreaSqFt, format: true, label: "Sq.ft. Constructed Area" },
            ].map((s) => (
              <div key={s.label} className="bg-indigo-900 p-8 lg:p-10">
                <Counter value={s.value} format={s.format} className="font-display text-5xl font-black text-cyan-300" />
                <p className="mt-3 text-white/70">{s.label}</p>
              </div>
            ))}
          </Reveal>
          <Reveal as="dl" stagger={0.08} className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-white/15 p-7">
              <dt className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">Name of Founder</dt>
              <dd className="mt-2 font-display text-xl font-bold">{company.founder}</dd>
            </div>
            <div className="rounded-3xl border border-white/15 p-7">
              <dt className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">Partners of Company</dt>
              {company.partners.map((p) => (
                <dd key={p.name} className="mt-2 font-display text-xl font-bold">
                  {p.name} <span className="font-sans text-base font-normal text-white/70">{p.qualification}</span>
                </dd>
              ))}
            </div>
          </Reveal>
          <Reveal as="p" className="mt-8 max-w-3xl text-white/70">
            {about.infrastructure}
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="awards-title" className="py-20 lg:py-28">
        <div className="container-x">
          <Reveal as="p" variant="fade" className="eyebrow text-cyan-700">
            Achievements
          </Reveal>
          <Reveal as="h2" id="awards-title" className="mt-4 font-display text-[clamp(1.8rem,3.4vw,2.75rem)] font-extrabold text-indigo-900">
            Recognised for engineering excellence
          </Reveal>
          <Reveal as="ul" stagger={0.12} className="mt-12 grid gap-5 md:grid-cols-3">
            {about.achievements.map((a, i) => {
              const Icon = icons[i % icons.length];
              return (
                <li key={a} className="group rounded-3xl border border-steel-200 bg-white p-8 transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-brand-cyan/40">
                  <span className="flex size-14 items-center justify-center rounded-2xl bg-indigo-700 text-white transition-colors duration-500 group-hover:bg-cyan-700">
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  <p className="mt-6 leading-relaxed text-indigo-900">{a}</p>
                </li>
              );
            })}
          </Reveal>
        </div>
      </section>

      <ExploreMore current="/about-us/" />
    </>
  );
}
