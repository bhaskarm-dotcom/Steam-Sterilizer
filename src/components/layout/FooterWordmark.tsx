"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { observeOnce } from "@/lib/observe";

/**
 * Oversized outlined wordmark that rises into view when the footer is reached.
 * Plays once via IntersectionObserver (not a scrubbed ScrollTrigger), so it
 * can't get stuck half-hidden when the page height changes after load or after
 * client-side navigation. Decorative.
 */
export function FooterWordmark() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const word = el.querySelector(".wordmark");
        gsap.set(word, { yPercent: 60 });
        const stop = observeOnce(
          el,
          () => gsap.to(word, { yPercent: 0, duration: 1.4, ease: "expo.out" }),
          "0px 0px -5% 0px",
        );
        return () => {
          stop();
          gsap.set(word, { clearProps: "transform" });
        };
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none select-none overflow-hidden">
      <p
        className="wordmark -mb-[0.18em] whitespace-nowrap text-center font-display font-black leading-none tracking-tighter text-transparent"
        style={{ fontSize: "clamp(2.5rem, 11.5vw, 13rem)", WebkitTextStroke: "1px rgb(92 198 238 / 0.35)" }}
      >
        JB BROTHERS
      </p>
    </div>
  );
}
