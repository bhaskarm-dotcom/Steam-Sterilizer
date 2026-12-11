"use client";

import { useRef } from "react";
import Image from "next/image";
import { AppLink as Link } from "@/components/common/AppLink";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { Button } from "@/components/common/Button";
import { SplitChars } from "@/components/animations/SplitChars";
import { company } from "@/data/site-content";
import { productHref } from "@/data/products";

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

      <div className="container-x grid flex-1 items-center gap-12 pt-36 pb-10 lg:grid-cols-[1.15fr_0.85fr] lg:pt-40">
        <div className="hero-copy max-w-2xl">
          <p className="hero-anim-up eyebrow mb-6 text-cyan-700" style={delay(0.2)}>
            Est. {company.established} · Ahmedabad, India
          </p>
          <h1
            id="hero-title"
            className="font-display text-[clamp(2rem,10vw,5.25rem)] lg:text-[clamp(3rem,5.6vw,5.25rem)] font-bold uppercase leading-[0.92] tracking-tight"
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

        <div className="relative mx-auto w-full max-w-[460px] lg:mx-0 lg:justify-self-end">
          <div
            className="hero-anim-figure relative aspect-[4/5] overflow-hidden rounded-[28px] shadow-2xl shadow-black/40"
          >
            <div className="hero-figure-inner absolute inset-x-0 -top-[8%] -bottom-[8%]">
              <Image
                src="/images/hero/semi-continuous-steam-sterilizer-plant.webp"
                alt="JB Brothers semi continuous steam sterilizer installed at a processing plant"
                fill
                fetchPriority="high"
                loading="eager"
                quality={75}
                sizes="(min-width: 1024px) 460px, (min-width: 540px) 460px, 90vw"
                className="object-cover object-top"
              />
            </div>
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-indigo-950/30 via-transparent to-transparent" />
          </div>

          <Link
            href={productHref("semi-continues-steam-sterllizer")}
            className="hero-anim-pop absolute -left-4 bottom-10 max-w-[220px] rounded-2xl border border-indigo-900/10 bg-white/90 p-4 text-indigo-950 shadow-lg shadow-indigo-900/10 backdrop-blur-xl transition-colors hover:bg-white sm:-left-10"
            style={delay(1.4)}
          >
            <span className="block text-[0.65rem] font-bold uppercase tracking-[0.2em] text-cyan-700">Featured</span>
            <span className="mt-1 block font-display text-sm font-bold leading-snug">Semi Continues Steam Sterllizer</span>
          </Link>
          <div
            className="hero-anim-pop absolute -right-3 top-8 flex size-28 flex-col items-center justify-center rounded-full bg-brand-cyan text-center shadow-xl shadow-cyan-500/30 sm:-right-8"
            style={delay(1.55)}
          >
            <span className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-indigo-950">Since</span>
            <span className="font-display text-3xl font-bold leading-none text-indigo-950">{company.established}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
