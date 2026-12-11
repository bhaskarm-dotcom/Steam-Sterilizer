"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { Button } from "@/components/common/Button";
import { HeroVisual } from "@/components/home/HeroVisual";
import { SplitChars } from "@/components/animations/SplitChars";
import { company } from "@/data/site-content";

const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as React.CSSProperties;

export function Hero() {
  const root = useRef<HTMLElement>(null);

  // Entrance is pure CSS (see `.hero-anim-*` in globals.css) so the hero paints
  // immediately, without waiting for JavaScript. GSAP only adds scroll depth.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const scrub = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
        // Copy drifts up and fades, photo and background move slower than the page
        gsap.to(".hero-copy", { yPercent: -18, autoAlpha: 0.15, ease: "none", scrollTrigger: scrub });
        gsap.to(".hero-figure-inner", { yPercent: 12, ease: "none", scrollTrigger: { ...scrub } });
        gsap.to(".hero-bg-parallax", { yPercent: 20, ease: "none", scrollTrigger: { ...scrub } });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-white text-indigo-950"
    >
      {/* Background: original homepage slider photograph, darkened */}
      <div className="hero-anim-bg absolute inset-0 -z-20">
        <div className="hero-bg-parallax absolute inset-0">
        <Image
          src="/images/hero/spices-banner-2.webp"
          alt=""
          fill
          sizes="100vw"
          quality={60}
          loading="eager"
          className="object-cover opacity-[0.08]"
        />
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_40%,rgb(0_154_211/0.14),transparent_55%),linear-gradient(100deg,#ffffff_30%,rgb(241_245_251)_100%)]"
      />
      <div aria-hidden="true" className="bg-blueprint-light absolute inset-0 -z-10" />

      <div className="container-x grid flex-1 items-center gap-12 pt-36 pb-10 lg:grid-cols-[1fr_1.2fr] lg:pt-40">
        <div className="hero-copy max-w-2xl">
          <p className="hero-anim-up eyebrow mb-6 text-cyan-700" style={delay(0.2)}>
            Est. {company.established} · Ahmedabad, India
          </p>
          <h1
            id="hero-title"
            className="font-display text-[clamp(2rem,10vw,5.25rem)] lg:text-[clamp(2.75rem,4.8vw,4.5rem)] font-bold leading-[0.92] tracking-tight"
          >
            <SplitChars text="Food Processing" />{" "}
            <SplitChars text="Machinery" offset={14} className="text-brand-cyan" />
          </h1>
          <p className="hero-anim-lcp mt-8 max-w-xl text-lg leading-relaxed text-indigo-950/75 sm:text-xl">
            Steam sterilizers, fumigation, blending, drying and food-handling machinery — designed and
            manufactured by JB Brothers in Ahmedabad, Gujarat.
          </p>
          <div className="hero-anim-up mt-10 flex flex-wrap gap-4" style={delay(0.95)}>
            <Button href="/#products" variant="primary">
              Explore Products
            </Button>
            <Button href="/contact/" variant="outline">
              Contact Us
            </Button>
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
