"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLenis } from "@/components/animations/SmoothScroll";

export interface LightboxImage {
  src: string;
  alt: string;
}

/**
 * Accessible image viewer: focus trap, Escape / backdrop click to close, ←/→ to
 * navigate, focus returns to the trigger. Rendered in a portal on <body> so no
 * parent stacking context (isolated sections, transforms) can put it under the
 * fixed header.
 */
export function Lightbox({
  images,
  index,
  setIndex,
}: {
  images: LightboxImage[];
  index: number | null;
  setIndex: (i: number | null) => void;
}) {
  const reduce = useReducedMotion();
  const lenis = useLenis();
  const [direction, setDirection] = useState(1);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const open = index !== null;
  const count = images.length;

  const go = useCallback(
    (delta: number) => {
      if (index === null) return;
      setDirection(delta);
      setIndex((index + delta + count) % count);
    },
    [index, count, setIndex],
  );

  useEffect(() => {
    if (!open) return;
    const trigger = document.activeElement as HTMLElement | null;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
      trigger?.focus();
    };
  }, [open, lenis]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab" && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>("button");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, go, setIndex]);

  const img = index !== null ? images[index] : null;
  // true only in the browser (portal target exists), false during SSR/hydration
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && img && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          {/* Backdrop layer — covers the whole screen (header included); click to close */}
          <div
            aria-hidden="true"
            onClick={() => setIndex(null)}
            className="absolute inset-0 cursor-zoom-out bg-indigo-950/90 backdrop-blur-md"
          />
          <button
            ref={closeRef}
            type="button"
            onClick={() => setIndex(null)}
            aria-label="Close image viewer"
            className="absolute right-4 top-4 z-10 flex size-12 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white hover:text-indigo-900 sm:right-8 sm:top-8"
          >
            <X aria-hidden="true" className="size-5" />
          </button>

          <div className="pointer-events-none relative flex h-full max-h-[82vh] w-full max-w-4xl items-center justify-center overflow-hidden">
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.figure
                key={img.src}
                custom={direction}
                initial={reduce ? { opacity: 0 } : { opacity: 0, x: direction * 80, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, x: direction * -80, scale: 0.96 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex size-full flex-col items-center justify-center"
              >
                <div className="pointer-events-auto relative w-full flex-1 overflow-hidden rounded-3xl bg-white shadow-2xl shadow-black/50">
                  <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 900px, 100vw" quality={90} className="object-contain p-4" />
                </div>
                <figcaption className="pointer-events-auto mt-4 text-center text-sm text-white/80">
                  {img.alt} <span className="text-white/60">· {index! + 1} / {count}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous image"
            className="absolute left-2 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand-cyan sm:left-8 sm:size-14"
          >
            <ChevronLeft aria-hidden="true" className="size-6" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next image"
            className="absolute right-2 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand-cyan sm:right-8 sm:size-14"
          >
            <ChevronRight aria-hidden="true" className="size-6" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
