"use client";

import { useRef, type ElementType } from "react";
import { gsap, SplitText, useGSAP, MOTION_OK } from "@/lib/gsap";

interface SplitHeadingProps {
  as?: ElementType;
  children: string;
  className?: string;
  /** "words" for section titles, "chars" for short display text */
  by?: "words" | "chars";
  start?: string;
  id?: string;
}

/**
 * Masked line/word reveal for section headings (GSAP SplitText).
 * SplitText keeps an aria-label with the original text so screen readers read
 * the heading normally.
 */
export function SplitHeading({
  as: Tag = "h2",
  children,
  className,
  by = "words",
  start = "top 85%",
  id,
}: SplitHeadingProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const split = SplitText.create(el, {
          type: by === "chars" ? "words,chars" : "lines,words",
          mask: by === "chars" ? "words" : "lines",
          aria: "auto",
        });
        const targets = by === "chars" ? split.chars : split.words;
        gsap.set(el, { opacity: 1 });
        gsap.from(targets, {
          yPercent: 110,
          rotate: by === "chars" ? 6 : 2,
          duration: 1,
          ease: "expo.out",
          stagger: by === "chars" ? 0.018 : 0.06,
          scrollTrigger: { trigger: el, start, once: true },
        });
        return () => split.revert();
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} className={className} data-reveal="">
      {children}
    </Tag>
  );
}
