"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

/** Oversized outlined wordmark that rises into view as the footer enters. Decorative. */
export function FooterWordmark() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          ".wordmark",
          { yPercent: 60 },
          {
            yPercent: 0,
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom bottom", scrub: 0.6 },
          },
        );
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none select-none overflow-hidden">
      <p
        className="wordmark -mb-[0.18em] text-center font-display font-black leading-none tracking-tighter text-transparent"
        style={{ fontSize: "clamp(4rem, 17vw, 16rem)", WebkitTextStroke: "1px rgb(92 198 238 / 0.35)" }}
      >
        JB BROTHERS
      </p>
    </div>
  );
}
