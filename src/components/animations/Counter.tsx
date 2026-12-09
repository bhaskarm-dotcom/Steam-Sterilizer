"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { observeOnce } from "@/lib/observe";

interface CounterProps {
  value: number;
  /** Use thousands separators (en-IN) */
  format?: boolean;
  suffix?: string;
  className?: string;
}

/** Counts up from 0 when scrolled into view. Renders the final value on the server. */
export function Counter({ value, format = true, suffix = "", className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const display = (n: number) => (format ? Math.round(n).toLocaleString("en-IN") : String(Math.round(n)));

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const obj = { n: 0 };
        el.textContent = display(0) + suffix;
        const stop = observeOnce(
          el,
          () =>
            gsap.to(obj, {
              n: value,
              duration: 2,
              ease: "power2.out",
              onUpdate: () => {
                el.textContent = display(obj.n) + suffix;
              },
              onComplete: () => {
                el.textContent = display(value) + suffix;
              },
            }),
          "0px 0px -10% 0px",
        );
        return () => {
          stop();
          el.textContent = display(value) + suffix;
        };
      });
    },
    { scope: ref },
  );

  return (
    <span className={className}>
      <span ref={ref} aria-hidden="true">
        {display(value)}
        {suffix}
      </span>
      <span className="sr-only">
        {display(value)}
        {suffix}
      </span>
    </span>
  );
}
