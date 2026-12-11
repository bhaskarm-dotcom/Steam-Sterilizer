"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";

export function GallerySection() {
  const [videoPlaying, setVideoPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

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
      </div>
    </section>
  );
}
