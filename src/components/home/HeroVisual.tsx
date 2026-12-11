"use client";

import { useRef } from "react";
import Image from "next/image";
import { AppLink as Link } from "@/components/common/AppLink";
import { company } from "@/data/site-content";

const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as React.CSSProperties;

/** Resting pose: a slight turn so the card reads as a 3D object even without a pointer. */
const REST = { x: 3, y: -7 };

/**
 * Hero photograph on a 3D card. Layers sit at different depths (backing plate,
 * photo, floating badges) and the whole card tilts toward the pointer. Touch and
 * reduced-motion users get the resting pose only.
 */
export function HeroVisual() {
  const tilt = useRef<HTMLDivElement>(null);
  const frame = useRef<number | null>(null);

  const apply = (rx: number, ry: number, gx: number, gy: number, smooth: boolean) => {
    const el = tilt.current;
    if (!el) return;
    el.style.transition = smooth ? "transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)" : "transform 0.12s ease-out";
    el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    el.style.setProperty("--gx", `${gx}%`);
    el.style.setProperty("--gy", `${gy}%`);
  };

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - box.left) / box.width - 0.5;
    const py = (e.clientY - box.top) / box.height - 0.5;
    if (frame.current) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => apply(-py * 14, px * 18, (px + 0.5) * 100, (py + 0.5) * 100, false));
  };

  const onLeave = () => {
    if (frame.current) cancelAnimationFrame(frame.current);
    apply(REST.x, REST.y, 50, 30, true);
  };

  return (
    <div
      className="relative mx-auto w-full max-w-[780px] [perspective:1400px] lg:mx-0 lg:justify-self-end"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div
        ref={tilt}
        className="relative [transform-style:preserve-3d]"
        style={{ transform: `rotateX(${REST.x}deg) rotateY(${REST.y}deg)`, ["--gx" as string]: "50%", ["--gy" as string]: "30%" }}
      >
        {/* Photograph */}
        <div className="hero-anim-figure relative aspect-[4/3] overflow-hidden rounded-btn shadow-[0_50px_90px_-30px_rgb(17_14_43/0.55)]">
          <div className="hero-figure-inner absolute inset-x-0 -top-[8%] -bottom-[8%]">
            <Image
              src="/images/hero/food-industry-impeller.webp"
              alt="Polished stainless steel impeller blades of a JB Brothers food processing machine"
              fill
              fetchPriority="high"
              loading="eager"
              quality={80}
              sizes="(min-width: 1024px) 780px, 92vw"
              className="object-cover"
            />
          </div>
          {/* Moving highlight that follows the pointer */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 mix-blend-soft-light"
            style={{ background: "radial-gradient(circle at var(--gx) var(--gy), rgb(255 255 255 / 0.55), transparent 55%)" }}
          />
        </div>

        {/* Floating badges, lifted toward the viewer */}
        <div className="absolute -left-4 bottom-8 sm:-left-10" style={{ transform: "translateZ(80px)" }}>
          <Link
            href="/#industries"
            className="hero-anim-pop block max-w-[220px] rounded-btn border border-indigo-900/10 bg-white/90 p-4 text-indigo-950 shadow-xl shadow-indigo-900/20 backdrop-blur-xl transition-colors hover:bg-white"
            style={delay(1.4)}
          >
            <span className="block text-[0.7rem] font-bold tracking-wide text-cyan-700">Industries we serve</span>
            <span className="mt-1 block font-display text-sm font-bold leading-snug">Food Industry</span>
          </Link>
        </div>
        <div className="absolute -right-3 -top-6 sm:-right-8" style={{ transform: "translateZ(110px)" }}>
          <div
            className="hero-anim-pop flex size-28 flex-col items-center justify-center rounded-full bg-brand-cyan text-center shadow-xl shadow-cyan-500/30"
            style={delay(1.55)}
          >
            <span className="text-[0.7rem] font-bold tracking-wide text-indigo-950">Since</span>
            <span className="font-display text-3xl font-bold leading-none text-indigo-950">{company.established}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
