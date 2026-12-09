"use client";

import { useRef } from "react";
import Image from "next/image";
import { AppLink as Link } from "@/components/common/AppLink";
import { ArrowDown } from "lucide-react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { Button } from "@/components/common/Button";
import { SplitChars } from "@/components/animations/SplitChars";
import { company } from "@/data/site-content";
import { productHref } from "@/data/products";

/** The three machines featured on the live homepage, in the live order (03 → 01). */
const featured = [
  { no: "01", name: "Continues Steam Sterlizer", slug: "continuous-steam-sterilizer-with-dryer", image: "/images/products/continuous-steam-sterilizer-3.webp" },
  { no: "02", name: "Batch Steam Sterlizer", slug: "batch-steam-sterilizer-2", image: "/images/products/batch-steam-sterilizer.webp" },
  { no: "03", name: "Semi Continues Steam Sterlizer", slug: "semi-continues-steam-sterllizer", image: "/images/products/769A5317-photo.webp" },
];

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
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-indigo-950 text-white"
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
          className="object-cover opacity-30"
        />
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_40%,rgb(0_154_211/0.28),transparent_55%),linear-gradient(100deg,var(--color-indigo-950)_30%,rgb(17_14_43/0.75)_60%,rgb(17_14_43/0.5))]"
      />
      <div aria-hidden="true" className="bg-blueprint absolute inset-0 -z-10 opacity-60" />

      <div className="container-x grid flex-1 items-center gap-12 pt-36 pb-10 lg:grid-cols-[1.15fr_0.85fr] lg:pt-40">
        <div className="hero-copy max-w-2xl">
          <p className="hero-anim-up eyebrow mb-6 text-cyan-300" style={delay(0.2)}>
            Est. {company.established} · Ahmedabad, India
          </p>
          <h1
            id="hero-title"
            className="font-display text-[clamp(2rem,10vw,5.25rem)] lg:text-[clamp(3rem,5.6vw,5.25rem)] font-black uppercase leading-[0.92] tracking-tight"
          >
            <SplitChars text="Food Processing" />{" "}
            <SplitChars text="Machinery" offset={14} className="text-brand-cyan" />
          </h1>
          <p className="hero-anim-lcp mt-8 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">
            Steam sterilizers, fumigation, blending, drying and food-handling machinery — designed and
            manufactured by JB Brothers in Ahmedabad, Gujarat.
          </p>
          <div className="hero-anim-up mt-10 flex flex-wrap gap-4" style={delay(0.95)}>
            <Button href="/#products" variant="primary">
              Explore Products
            </Button>
            <Button href="/contact/" variant="outline-light">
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
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-indigo-950/70 via-transparent to-transparent" />
          </div>

          <Link
            href={productHref("semi-continues-steam-sterllizer")}
            className="hero-anim-pop absolute -left-4 bottom-10 max-w-[220px] rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xl transition-colors hover:bg-white/20 sm:-left-10"
            style={delay(1.4)}
          >
            <span className="block text-[0.65rem] font-bold uppercase tracking-[0.2em] text-cyan-300">Featured</span>
            <span className="mt-1 block font-display text-sm font-bold leading-snug">Semi Continues Steam Sterllizer</span>
          </Link>
          <div
            className="hero-anim-pop absolute -right-3 top-8 flex size-28 flex-col items-center justify-center rounded-full bg-brand-cyan text-center shadow-xl shadow-cyan-500/30 sm:-right-8"
            style={delay(1.55)}
          >
            <span className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-indigo-950">Since</span>
            <span className="font-display text-3xl font-black leading-none text-indigo-950">{company.established}</span>
          </div>
        </div>
      </div>

      {/* Featured strip — mirrors the live homepage 01/02/03 boxes */}
      <div className="container-x pb-10">
        <ul className="grid gap-3 sm:grid-cols-3">
          {featured.map((f, i) => (
            <li key={f.no} className="hero-anim-up" style={delay(1.1 + i * 0.1)}>
              <Link
                href={productHref(f.slug)}
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-3 pr-5 backdrop-blur-md transition-[background-color,border-color,transform] duration-500 hover:-translate-y-1 hover:border-cyan-300/50 hover:bg-white/10"
              >
                <span className="relative size-16 shrink-0 overflow-hidden rounded-xl">
                  <Image
                    src={f.image}
                    alt=""
                    fill
                    sizes="64px"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-xs font-bold text-cyan-300">{f.no}</span>
                  <span className="block font-display text-sm font-bold leading-snug">{f.name}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <a
          href="#about"
          className="hero-anim-up mx-auto mt-8 hidden w-fit items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white/60 hover:text-white md:flex"
          style={delay(1.6)}
        >
          <ArrowDown aria-hidden="true" className="size-4" /> Scroll to discover
        </a>
      </div>
    </section>
  );
}
