"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { faqs } from "@/data/site-content";
import { cn } from "@/lib/cn";

/**
 * FAQ accordion. Every answer is rendered in the server HTML (collapsed with a
 * grid-rows transition, never removed from the DOM) so search and answer
 * engines can read it; the same Q&A feeds the FAQPage JSON-LD.
 */
export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-steel-50 py-24 lg:py-36">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHeading
          id="faq-title"
          eyebrow="FAQ"
          title="Frequently asked questions"
          intro={<p>Quick answers about JB Brothers, our machinery and how to reach us.</p>}
          className="lg:sticky lg:top-28 lg:self-start"
        />

        <Reveal as="ul" stagger={0.08} className="divide-y divide-steel-200 border-y border-steel-200">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            const id = `faq-${i}`;
            return (
              <li key={f.q}>
                <h3>
                  <button
                    type="button"
                    id={`${id}-q`}
                    aria-expanded={isOpen}
                    aria-controls={`${id}-a`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left font-display text-lg font-bold text-indigo-900 transition-colors hover:text-cyan-700"
                  >
                    {f.q}
                    <span
                      className={cn(
                        "flex size-10 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,border-color,color] duration-500 ease-[var(--ease-out-expo)]",
                        isOpen ? "rotate-45 border-indigo-700 bg-indigo-700 text-white" : "border-steel-200 text-indigo-700",
                      )}
                    >
                      <Plus aria-hidden="true" className="size-5" />
                    </span>
                  </button>
                </h3>
                <div
                  id={`${id}-a`}
                  role="region"
                  aria-labelledby={`${id}-q`}
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-out-expo)]",
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="overflow-hidden" inert={!isOpen}>
                    <p className="max-w-2xl pb-7 leading-relaxed text-steel-600">{f.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
