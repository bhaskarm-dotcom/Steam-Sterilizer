"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Expand } from "lucide-react";
import { Lightbox, type LightboxImage } from "@/components/common/Lightbox";
import { cn } from "@/lib/cn";

/** Main product photo with thumbnail switcher; the main photo opens the lightbox. */
export function ProductGallery({ images, name }: { images: LightboxImage[]; name: string }) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const current = images[active];

  return (
    <div>
      <button
        type="button"
        onClick={() => setLightbox(active)}
        className="group relative block aspect-square w-full overflow-hidden rounded-[28px] bg-white shadow-2xl shadow-black/30"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={current.src}
            className="absolute inset-0"
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <Image
              src={current.src}
              alt={current.alt}
              fill
              fetchPriority={active === 0 ? "high" : undefined}
              sizes="(min-width: 1024px) 520px, 92vw"
              quality={90}
              className="object-contain p-6 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-105"
            />
          </motion.span>
        </AnimatePresence>
        <span className="absolute right-4 bottom-4 flex items-center gap-2 rounded-full bg-indigo-950/80 px-4 py-2 text-xs font-bold text-white backdrop-blur">
          <Expand aria-hidden="true" className="size-3.5" />
          View larger<span className="sr-only">: {name} photo</span>
        </span>
      </button>

      {images.length > 1 && (
        <ul className="mt-4 grid grid-cols-4 gap-3" aria-label={`${name} photos`}>
          {images.map((img, i) => (
            <li key={img.src}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={i === active}
                aria-label={`Show photo ${i + 1}: ${img.alt}`}
                className={cn(
                  "relative block aspect-square w-full overflow-hidden rounded-2xl border-2 bg-white transition-[border-color,transform] duration-300 hover:-translate-y-0.5",
                  i === active ? "border-brand-cyan" : "border-transparent opacity-80 hover:opacity-100",
                )}
              >
                <Image src={img.src} alt="" fill sizes="120px" className="object-contain p-1.5" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <Lightbox images={images} index={lightbox} setIndex={setLightbox} />
    </div>
  );
}
