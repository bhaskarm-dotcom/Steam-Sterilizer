"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Expand, Play } from "lucide-react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { observeBatch } from "@/lib/observe";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { Lightbox } from "@/components/common/Lightbox";
import { cn } from "@/lib/cn";

/** Genuine JB Brothers machinery photographs from the live product pages. */
export const galleryImages = [
  { src: "/images/products/769A5317-photo.webp", alt: "Semi continuous steam sterilizer on steel platform" },
  { src: "/images/products/batch-steam-sterilizer.webp", alt: "Batch steam sterilizer chamber with loading trolley" },
  { src: "/images/products/continuous-steam-sterilizer-3.webp", alt: "Continuous steam sterilizer autoclave with door open" },
  { src: "/images/products/continuous-steam-sterilizer-4.webp", alt: "Continuous fluid bed dryer" },
  { src: "/images/products/ribbon-paddle-blender.webp", alt: "Mass ribben paddle blender" },
  { src: "/images/products/mbr.webp", alt: "MBR fumigation machine" },
  { src: "/images/products/eto-chamber-wide.webp", alt: "ETO sterilizer chambers with loaded material trolley" },
  { src: "/images/products/retort-steam-sterilizer-large.webp", alt: "Retort steam sterilizer with radial locking door" },
  { src: "/images/products/conveyor-dryer.webp", alt: "Continuous conveyor dryer" },
  { src: "/images/products/cone-mixture.webp", alt: "Cone mixuture double cone blender" },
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
        const tiles = gsap.utils.toArray<HTMLElement>(".gallery-tile");
        gsap.set(tiles, { clipPath: "inset(100% 0% 0% 0% round 24px)", opacity: 1 });
        return observeBatch(tiles, (batch) =>
          gsap.to(batch, { clipPath: "inset(0% 0% 0% 0% round 24px)", duration: 1.2, ease: "expo.out", stagger: 0.08 }),
        );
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
              poster="/media/jb-brothers-poster.webp"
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
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  quality={90}
                  className="object-cover transition-transform duration-1000 ease-[var(--ease-out-expo)] group-hover:scale-110"
                />
                <span className="sr-only">, open larger view</span>
                <span aria-hidden="true" className="absolute inset-0 flex items-end bg-gradient-to-t from-indigo-950/80 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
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

      <Lightbox images={galleryImages} index={index} setIndex={setIndex} />
    </section>
  );
}
