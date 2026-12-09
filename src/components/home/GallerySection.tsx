"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Expand, Play, X } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { useLenis } from "@/components/animations/SmoothScroll";
import { cn } from "@/lib/cn";

/** Genuine JB Brothers machinery photographs from the live product pages. */
export const galleryImages = [
  { src: "/images/products/769A5317-photo.jpg", alt: "Semi continuous steam sterilizer on steel platform" },
  { src: "/images/products/batch-steam-sterilizer.jpg", alt: "Batch steam sterilizer chamber with loading trolley" },
  { src: "/images/products/continuous-steam-sterilizer-3.jpg", alt: "Continuous steam sterilizer autoclave with door open" },
  { src: "/images/products/continuous-steam-sterilizer-4.jpg", alt: "Continuous fluid bed dryer" },
  { src: "/images/products/ribbon-paddle-blender.jpg", alt: "Mass ribben paddle blender" },
  { src: "/images/products/mbr.jpg", alt: "MBR fumigation machine" },
  { src: "/images/products/eto.jpg", alt: "ETO sterilizer" },
  { src: "/images/products/steam-sterilizer-1.jpg", alt: "Retort steam sterilizer" },
  { src: "/images/products/conveyor-dryer.jpg", alt: "Continuous conveyor dryer" },
  { src: "/images/products/cone-mixture.jpg", alt: "Cone mixuture double cone blender" },
];

const spans = [
  "sm:col-span-2 sm:row-span-2",
  "",
  "",
  "sm:row-span-2",
  "",
  "",
  "sm:col-span-2",
  "",
  "",
  "",
];

export function GallerySection() {
  const [index, setIndex] = useState<number | null>(null);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const gridRef = useRef<HTMLUListElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        ScrollTrigger.batch(".gallery-tile", {
          start: "top 88%",
          once: true,
          onEnter: (batch) =>
            gsap.fromTo(
              batch,
              { clipPath: "inset(100% 0% 0% 0% round 24px)", opacity: 1 },
              { clipPath: "inset(0% 0% 0% 0% round 24px)", duration: 1.2, ease: "expo.out", stagger: 0.08 },
            ),
        });
      });
    },
    { scope: gridRef },
  );

  const playVideo = () => {
    setVideoPlaying(true);
    requestAnimationFrame(() => videoRef.current?.play());
  };

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="bg-indigo-50/60 py-24 lg:py-36">
      <div className="container-x">
        <SectionHeading id="gallery-title" eyebrow="The Gallery" title="Inside our machinery" />

        {/* Company video from the live homepage gallery */}
        <Reveal variant="clip" className="relative mt-14 overflow-hidden rounded-[28px] bg-indigo-950">
          <div className="relative aspect-video">
            <video
              ref={videoRef}
              className="absolute inset-0 size-full object-cover"
              src="/media/jb-brothers.mp4"
              poster="/media/jb-brothers-poster.jpg"
              preload="none"
              controls={videoPlaying}
              playsInline
              aria-label="JB Brothers company video"
            />
            {!videoPlaying && (
              <button
                type="button"
                onClick={playVideo}
                className="group absolute inset-0 flex items-center justify-center bg-indigo-950/40 transition-colors hover:bg-indigo-950/20"
                aria-label="Play JB Brothers company video"
              >
                <span className="relative flex size-24 items-center justify-center rounded-full bg-brand-cyan text-white transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-110 sm:size-28">
                  <span aria-hidden="true" className="absolute inset-0 rounded-full border border-white/50 transition-transform duration-700 group-hover:scale-125" />
                  <Play aria-hidden="true" className="ml-1 size-9 fill-current" />
                </span>
              </button>
            )}
          </div>
        </Reveal>

        <ul ref={gridRef} className="mt-6 grid auto-rows-[200px] grid-cols-2 gap-4 sm:auto-rows-[220px] sm:grid-cols-4">
          {galleryImages.map((img, i) => (
            <li key={img.src} className={cn("gallery-tile overflow-hidden rounded-3xl", spans[i])} data-reveal="">
              <button
                type="button"
                onClick={() => setIndex(i)}
                className="group relative block size-full overflow-hidden bg-white"
                aria-label={`Open image: ${img.alt}`}
              >
                <Image
                  src={img.src}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 25vw, 50vw"
                  className="object-cover transition-transform duration-1000 ease-[var(--ease-out-expo)] group-hover:scale-110"
                />
                <span className="absolute inset-0 flex items-end bg-gradient-to-t from-indigo-950/80 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="flex w-full items-center justify-between gap-3 text-left text-sm font-bold text-white">
                    {img.alt}
                    <Expand aria-hidden="true" className="size-4 shrink-0" />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Lightbox index={index} setIndex={setIndex} />
    </section>
  );
}

function Lightbox({ index, setIndex }: { index: number | null; setIndex: (i: number | null) => void }) {
  const reduce = useReducedMotion();
  const lenis = useLenis();
  const [direction, setDirection] = useState(1);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const open = index !== null;
  const count = galleryImages.length;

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

  const img = index !== null ? galleryImages[index] : null;

  return (
    <AnimatePresence>
      {open && img && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-indigo-950/95 p-4 backdrop-blur-md sm:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setIndex(null);
          }}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={() => setIndex(null)}
            aria-label="Close image viewer"
            className="absolute right-4 top-4 z-10 flex size-12 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white hover:text-indigo-900 sm:right-8 sm:top-8"
          >
            <X aria-hidden="true" className="size-5" />
          </button>

          <div className="relative flex h-full max-h-[80vh] w-full max-w-4xl items-center justify-center overflow-hidden">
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
                <div className="relative w-full flex-1 overflow-hidden rounded-3xl bg-white">
                  <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 900px, 100vw" className="object-contain p-4" />
                </div>
                <figcaption className="mt-4 text-center text-sm text-white/80">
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
    </AnimatePresence>
  );
}
