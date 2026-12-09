"use client";

import { useRef, type ElementType, type ComponentPropsWithoutRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { observeOnce, REVEAL_MARGIN } from "@/lib/observe";

export type RevealVariant = "up" | "fade" | "left" | "right" | "clip" | "scale";

type RevealProps<T extends ElementType> = {
  as?: T;
  variant?: RevealVariant;
  /** Animate direct children one after another instead of the element itself */
  stagger?: number;
  delay?: number;
  /** IntersectionObserver rootMargin; default reveals at 85% of viewport height */
  rootMargin?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

const FROM: Record<RevealVariant, gsap.TweenVars> = {
  up: { y: 48, opacity: 0 },
  fade: { opacity: 0 },
  left: { x: -60, opacity: 0 },
  right: { x: 60, opacity: 0 },
  clip: { clipPath: "inset(0% 0% 100% 0%)", opacity: 1, scale: 1.08 },
  scale: { scale: 0.92, opacity: 0 },
};

const TO: Record<RevealVariant, gsap.TweenVars> = {
  up: { y: 0, opacity: 1 },
  fade: { opacity: 1 },
  left: { x: 0, opacity: 1 },
  right: { x: 0, opacity: 1 },
  clip: { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, scale: 1, duration: 1.3, ease: "expo.out" },
  scale: { scale: 1, opacity: 1 },
};

/**
 * The one scroll-reveal primitive used across the site. Elements are hidden
 * by CSS (`[data-reveal]`) only while JS + motion are available, so content is
 * never lost if scripts fail or reduced motion is requested.
 */
export function Reveal<T extends ElementType = "div">({
  as,
  variant = "up",
  stagger,
  delay = 0,
  rootMargin = REVEAL_MARGIN,
  children,
  ...rest
}: RevealProps<T>) {
  const Tag = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const targets = stagger ? Array.from(el.children) : el;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.set(targets, FROM[variant]);
        const stop = observeOnce(
          el,
          () => {
            gsap.to(targets, {
              ...TO[variant],
              delay,
              stagger: stagger ?? 0,
              duration: TO[variant].duration ?? 0.9,
            });
          },
          rootMargin,
        );
        return stop;
      });
      // Reduced motion: make sure nothing stays hidden
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(targets, { clearProps: "all", opacity: 1 });
      });
    },
    { scope: ref },
  );

  const dataAttr = stagger ? { "data-reveal-stagger": "" } : { "data-reveal": "" };

  return (
    <Tag ref={ref} {...dataAttr} {...rest}>
      {children}
    </Tag>
  );
}
