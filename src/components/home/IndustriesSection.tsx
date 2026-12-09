"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { industries } from "@/data/site-content";
import { cn } from "@/lib/cn";

/**
 * "What We Do" — the four industries from the live homepage.
 * Desktop: interactive list with a swapping image panel. Mobile: stacked cards.
 */
export function IndustriesSection() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const current = industries[active];

  return (
    <section
      id="industries"
      aria-labelledby="industries-title"
      className="bg-blueprint relative overflow-hidden bg-indigo-900 py-24 text-white lg:py-36"
    >
      <div aria-hidden="true" className="absolute -right-40 -top-40 size-[520px] rounded-full bg-brand-cyan/20 blur-[120px]" />
      <div className="container-x relative">
        <SectionHeading
          id="industries-title"
          tone="dark"
          eyebrow="What We Do"
          title="Industries we serve"
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal as="ul" stagger={0.1} className="border-t border-white/15">
            {industries.map((ind, i) => {
              const isActive = i === active;
              return (
                <li key={ind.id} className="border-b border-white/15">
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-pressed={isActive}
                    className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-6 py-7 text-left"
                  >
                    <span
                      className={cn(
                        "font-display text-sm font-bold tabular-nums transition-colors duration-300",
                        isActive ? "text-cyan-300" : "text-white/40",
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <span
                        className={cn(
                          "block font-display text-[clamp(1.6rem,3.4vw,2.75rem)] font-extrabold leading-tight transition-[color,transform] duration-500 ease-[var(--ease-out-expo)]",
                          isActive ? "translate-x-2 text-white" : "text-white/55 group-hover:text-white/80",
                        )}
                      >
                        {ind.title}
                      </span>
                      {ind.note && (
                        <span
                          className={cn(
                            "grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-out-expo)]",
                            isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                          )}
                        >
                          <span className="overflow-hidden">
                            <span className="block max-w-lg pt-3 text-base leading-relaxed text-white/70">{ind.note}</span>
                          </span>
                        </span>
                      )}
                    </span>
                    <span
                      className={cn(
                        "flex size-14 items-center justify-center rounded-full border transition-[background-color,border-color] duration-500",
                        isActive ? "border-brand-cyan bg-brand-cyan" : "border-white/20 bg-white/5",
                      )}
                    >
                      <Image src={ind.icon} alt="" width={28} height={28} className="brightness-0 invert" />
                    </span>
                  </button>
                </li>
              );
            })}
          </Reveal>

          <Reveal variant="clip" className="relative hidden overflow-hidden rounded-[28px] lg:block">
            <div className="relative aspect-[4/5]">
              <AnimatePresence initial={false} mode="sync">
                <motion.div
                  key={current.id}
                  className="absolute inset-0"
                  initial={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)", scale: 1.1 }}
                  animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 1, zIndex: 0 }}
                  style={{ zIndex: 1 }}
                  transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
                >
                  <Image src={current.image} alt="" fill sizes="(min-width: 1024px) 520px, 0px" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/85 via-indigo-950/10 to-transparent" />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-x-0 bottom-0 z-10 p-8">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
                  {String(active + 1).padStart(2, "0")} / {String(industries.length).padStart(2, "0")}
                </p>
                <p className="mt-2 font-display text-3xl font-extrabold">{current.title}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
