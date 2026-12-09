"use client";

import { useRef } from "react";
import Image from "next/image";
import { Quote } from "lucide-react";
import { gsap, ScrollTrigger, SplitText, useGSAP, MOTION_OK } from "@/lib/gsap";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/common/Button";
import { mdsDesk } from "@/data/site-content";

/**
 * Editorial MD's Desk. The lead paragraph "inks in" word by word as it scrolls
 * through the viewport (scrubbed opacity only — no layout change, no scroll-jacking).
 */
export function MdsDesk() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // Split lazily (near the viewport) to keep the initial main thread free.
        let split: SplitText | undefined;
        const prepare = ScrollTrigger.create({
          trigger: ".md-lead",
          start: "top bottom+=300",
          once: true,
          onEnter: () => {
            split = SplitText.create(".md-lead", { type: "words", aria: "hidden" });
            gsap.fromTo(
              split.words,
              { opacity: 0.18 },
              {
                opacity: 1,
                stagger: 0.04,
                ease: "none",
                scrollTrigger: { trigger: ".md-lead", start: "top 80%", end: "bottom 45%", scrub: true },
              },
            );
          },
        });
        gsap.fromTo(
          ".md-bg",
          { yPercent: -12 },
          {
            yPercent: 12,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
        return () => {
          prepare.kill();
          split?.revert();
        };
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="mds-desk"
      aria-labelledby="md-title"
      className="relative isolate overflow-hidden bg-indigo-950 py-24 text-white lg:py-40"
    >
      <div aria-hidden="true" className="md-bg absolute -inset-y-[15%] inset-x-0 -z-10">
        <Image src="/images/hero/spices-banner-1.webp" alt="" fill sizes="100vw" quality={85} className="object-cover opacity-15" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-indigo-950 via-indigo-950/80 to-indigo-950" />

      <div className="container-x grid gap-12 lg:grid-cols-[auto_1fr] lg:gap-20">
        <Reveal variant="scale" className="flex lg:block">
          <span className="flex size-24 items-center justify-center rounded-full bg-brand-cyan lg:size-32">
            <Quote aria-hidden="true" className="size-10 text-white lg:size-14" />
          </span>
        </Reveal>

        <div>
          <Reveal as="p" variant="fade" className="eyebrow text-cyan-300">
            Message from the Managing Director
          </Reveal>
          <h2 id="md-title" className="mt-4 font-display text-sm font-bold uppercase tracking-[0.3em] text-white/60">
            MD&apos;s Desk
          </h2>
          <blockquote className="mt-8">
            <p className="md-lead font-display text-[clamp(1.6rem,3.4vw,2.9rem)] font-bold leading-[1.2] tracking-tight">
              {mdsDesk[0]}
            </p>
            <Reveal stagger={0.15} className="mt-10 grid gap-6 text-lg leading-relaxed text-white/70 md:grid-cols-2">
              {mdsDesk.slice(1).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
          </blockquote>
          <Reveal className="mt-12">
            <Button href="/mds-desk/" variant="outline-light">
              Read MD&apos;s Desk
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
