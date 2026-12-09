"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { cn } from "@/lib/cn";

interface ParallaxProps {
  children: React.ReactNode;
  className?: string;
  /** Total vertical travel in percent of the element height (default 14) */
  amount?: number;
}

/**
 * Subtle scrubbed parallax for images. The wrapper must clip overflow; the inner
 * layer is oversized by `amount` so no gaps appear at the edges.
 */
export function Parallax({ children, className, amount = 14 }: ParallaxProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          inner.current,
          { yPercent: -amount / 2 },
          {
            yPercent: amount / 2,
            ease: "none",
            scrollTrigger: { trigger: wrap.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    },
    { scope: wrap },
  );

  return (
    <div ref={wrap} className={cn("relative overflow-hidden", className)}>
      <div
        ref={inner}
        className="absolute inset-x-0 will-change-transform"
        style={{ top: `-${amount / 2}%`, bottom: `-${amount / 2}%` }}
      >
        {children}
      </div>
    </div>
  );
}
