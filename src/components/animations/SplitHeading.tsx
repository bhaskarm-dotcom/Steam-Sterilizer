"use client";

import { useRef, type ElementType } from "react";
import { gsap, SplitText, useGSAP, MOTION_OK } from "@/lib/gsap";
import { observeOnce, REVEAL_MARGIN } from "@/lib/observe";

interface SplitHeadingProps {
  as?: ElementType;
  children: string;
  className?: string;
  /** "words" for section titles, "chars" for short display text */
  by?: "words" | "chars";
  id?: string;
}

/**
 * Masked line/word reveal for section headings (GSAP SplitText).
 * SplitText keeps an aria-label with the original text so screen readers read
 * the heading normally.
 *
 * Performance: the DOM split is created lazily, only when the heading scrolls
 * into view (IntersectionObserver — no layout reads). Splitting a dozen
 * headings at hydration was the main source of mobile Total Blocking Time.
 */
export function SplitHeading({
  as: Tag = "h2",
  children,
  className,
  by = "words",
  id,
}: SplitHeadingProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        let split: SplitText | undefined;
        const stop = observeOnce(el, () => {
          split = SplitText.create(el, {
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
          });
        }, REVEAL_MARGIN);
        return () => {
          stop();
          split?.revert();
        };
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
