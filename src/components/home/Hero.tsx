"use client";

import { useRef } from "react";
import Image from "next/image";
import { AppLink as Link } from "@/components/common/AppLink";
import { ArrowDown } from "lucide-react";
import { gsap, SplitText, useGSAP, MOTION_OK } from "@/lib/gsap";
import { Button } from "@/components/common/Button";
import { company } from "@/data/site-content";
import { productHref } from "@/data/products";

/** The three machines featured on the live homepage, in the live order (03 → 01). */
const featured = [
  { no: "01", name: "Continues Steam Sterlizer", slug: "continuous-steam-sterilizer-with-dryer", image: "/images/products/continuous-steam-sterilizer-3.jpg" },
  { no: "02", name: "Batch Steam Sterlizer", slug: "batch-steam-sterilizer-2", image: "/images/products/batch-steam-sterilizer.jpg" },
  { no: "03", name: "Semi Continues Steam Sterlizer", slug: "semi-continues-steam-sterllizer", image: "/images/products/769A5317-photo.jpg" },
];

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const split = SplitText.create(".hero-title", { type: "words,chars", mask: "words", aria: "auto" });
        const lede = SplitText.create(".hero-lede", { type: "lines", mask: "lines", aria: "auto" });

        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        gsap.set("[data-hero-hidden]", { autoAlpha: 1 });

        tl.from(".hero-bg", { scale: 1.25, autoAlpha: 0, duration: 2.2, ease: "power2.out" }, 0)
          .from(".hero-eyebrow", { y: 20, autoAlpha: 0, duration: 0.8 }, 0.2)
          .from(split.chars, { yPercent: 120, rotate: 8, duration: 1.1, stagger: 0.022 }, 0.3)
          .from(lede.lines, { yPercent: 100, duration: 0.9, stagger: 0.08 }, 0.75)
          .from(".hero-cta > *", { y: 30, autoAlpha: 0, duration: 0.8, stagger: 0.1 }, 0.95)
          .fromTo(
            ".hero-figure",
            { clipPath: "inset(100% 0% 0% 0% round 28px)" },
            { clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 1.6, ease: "expo.inOut" },
            0.35,
          )
          .from(".hero-figure img", { scale: 1.35, duration: 2, ease: "expo.out" }, 0.6)
          .from(".hero-badge", { scale: 0.6, autoAlpha: 0, duration: 0.8, stagger: 0.15, ease: "back.out(1.7)" }, 1.4)
          .from(".hero-card", { y: 60, autoAlpha: 0, duration: 1, stagger: 0.1 }, 1.1)
          .from(".hero-scroll", { autoAlpha: 0, y: -10, duration: 0.6 }, 1.6);

        // Scroll-linked depth: copy drifts up and fades, photo moves slower than the page
        gsap.to(".hero-copy", {
          yPercent: -18,
          autoAlpha: 0.15,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to(".hero-figure-inner", {
          yPercent: 12,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to(".hero-bg", {
          yPercent: 20,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });

        return () => {
          split.revert();
          lede.revert();
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-hero-hidden]", { autoAlpha: 1 });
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
      <div className="hero-bg absolute inset-0 -z-20" data-hero-hidden="">
        <Image
          src="/images/hero/spices-banner-2.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={70}
          className="object-cover opacity-30"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_40%,rgb(0_154_211/0.28),transparent_55%),linear-gradient(100deg,var(--color-indigo-950)_30%,rgb(17_14_43/0.75)_60%,rgb(17_14_43/0.5))]"
      />
      <div aria-hidden="true" className="bg-blueprint absolute inset-0 -z-10 opacity-60" />

      <div className="container-x grid flex-1 items-center gap-12 pt-36 pb-10 lg:grid-cols-[1.15fr_0.85fr] lg:pt-40">
        <div className="hero-copy max-w-2xl">
          <p className="hero-eyebrow eyebrow mb-6 text-cyan-300" data-hero-hidden="">
            Est. {company.established} · Ahmedabad, India
          </p>
          <h1
            id="hero-title"
            className="hero-title font-display text-[clamp(2rem,10vw,5.25rem)] lg:text-[clamp(3rem,5.6vw,5.25rem)] font-black uppercase leading-[0.92] tracking-tight"
            data-hero-hidden=""
          >
            Food Processing <span className="text-brand-cyan">Machinery</span>
          </h1>
          <p className="hero-lede mt-8 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl" data-hero-hidden="">
            Steam sterilizers, fumigation, blending, drying and food-handling machinery — designed and
            manufactured by JB Brothers in Ahmedabad, Gujarat.
          </p>
          <div className="hero-cta mt-10 flex flex-wrap gap-4" data-hero-hidden="">
            <Button href="/#products" variant="primary">
              Explore Products
            </Button>
            <Button href="/#contact" variant="outline-light">
              Contact Us
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[460px] lg:mx-0 lg:justify-self-end">
          <div
            className="hero-figure relative aspect-[4/5] overflow-hidden rounded-[28px] shadow-2xl shadow-black/40"
            data-hero-hidden=""
          >
            <div className="hero-figure-inner absolute inset-x-0 -top-[8%] -bottom-[8%]">
              <Image
                src="/images/hero/semi-continuous-steam-sterilizer-plant.jpg"
                alt="JB Brothers semi continuous steam sterilizer installed at a processing plant"
                fill
                priority
                sizes="(min-width: 1024px) 460px, 90vw"
                quality={80}
                className="object-cover object-top"
              />
            </div>
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-indigo-950/70 via-transparent to-transparent" />
          </div>

          <Link
            href={productHref("semi-continues-steam-sterllizer")}
            className="hero-badge absolute -left-4 bottom-10 max-w-[220px] rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xl transition-colors hover:bg-white/20 sm:-left-10"
            data-hero-hidden=""
          >
            <span className="block text-[0.65rem] font-bold uppercase tracking-[0.2em] text-cyan-300">Featured</span>
            <span className="mt-1 block font-display text-sm font-bold leading-snug">Semi Continues Steam Sterllizer</span>
          </Link>
          <div
            className="hero-badge absolute -right-3 top-8 flex size-28 flex-col items-center justify-center rounded-full bg-brand-cyan text-center shadow-xl shadow-cyan-500/30 sm:-right-8"
            data-hero-hidden=""
          >
            <span className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-indigo-950">Since</span>
            <span className="font-display text-3xl font-black leading-none text-indigo-950">{company.established}</span>
          </div>
        </div>
      </div>

      {/* Featured strip — mirrors the live homepage 01/02/03 boxes */}
      <div className="container-x pb-10">
        <ul className="grid gap-3 sm:grid-cols-3">
          {featured.map((f) => (
            <li key={f.no} className="hero-card" data-hero-hidden="">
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
          className="hero-scroll mx-auto mt-8 hidden w-fit items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white/60 hover:text-white md:flex"
          data-hero-hidden=""
        >
          <ArrowDown aria-hidden="true" className="size-4" /> Scroll to discover
        </a>
      </div>
    </section>
  );
}
