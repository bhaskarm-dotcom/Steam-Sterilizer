"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { observeBatch } from "@/lib/observe";
import { Lightbox, type LightboxImage } from "@/components/common/Lightbox";

/** Masonry-style photo grid; every tile opens the shared lightbox. */
export function GalleryGrid({ images }: { images: LightboxImage[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const ref = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tiles = gsap.utils.toArray<HTMLElement>(".g-tile", ref.current);
        gsap.set(tiles, { clipPath: "inset(100% 0% 0% 0% round 24px)", opacity: 1 });
        return observeBatch(tiles, (batch) =>
          gsap.to(batch, { clipPath: "inset(0% 0% 0% 0% round 24px)", duration: 1.1, ease: "expo.out", stagger: 0.06 }),
        );
      });
    },
    { scope: ref },
  );

  return (
    <>
      <ul ref={ref} className="columns-2 gap-4 sm:columns-3 lg:columns-4">
        {images.map((img, i) => (
          <li key={img.src} className="g-tile mb-4 break-inside-avoid overflow-hidden rounded-3xl" data-reveal="">
            <button type="button" onClick={() => setIndex(i)} className="group relative block w-full overflow-hidden bg-white">
              <Image
                src={img.src}
                alt={img.alt}
                width={600}
                height={600}
                quality={90}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                className="h-auto w-full transition-transform duration-1000 ease-[var(--ease-out-expo)] group-hover:scale-105"
              />
              <span className="sr-only">, open larger view</span>
              <span
                aria-hidden="true"
                className="absolute inset-0 flex items-end bg-gradient-to-t from-indigo-950/80 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                <span className="flex w-full items-center justify-between gap-3 text-left text-sm font-bold text-white">
                  {img.alt}
                  <Expand className="size-4 shrink-0" />
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Lightbox images={images} index={index} setIndex={setIndex} />
    </>
  );
}
