import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/animations/Reveal";
import { productDetails } from "@/data/product-details";
import { productMenuOrder } from "@/data/products";
import { GalleryGrid } from "./GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photographs of JB Brothers machinery — steam sterilizers, ETO sterilizers, fumigation machines, blenders, dryers and more — plus the company video.",
  alternates: { canonical: "/gallery/" },
};

/** Every genuine product photograph, in product-menu order, de-duplicated. */
const images = (() => {
  const seen = new Set<string>();
  return productMenuOrder
    .flatMap((slug) => productDetails[slug]?.gallery ?? [])
    .filter((img) => (seen.has(img.src) ? false : (seen.add(img.src), true)));
})();

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="Gallery"
        eyebrow="The Gallery"
        intro="Photographs of our machinery and the JB Brothers company video."
        crumbs={[{ label: "Gallery", href: "/gallery/" }]}
      />
      <section aria-labelledby="video-title" className="pt-20 lg:pt-28">
        <div className="container-x">
          <Reveal as="h2" id="video-title" className="font-display text-2xl font-extrabold text-indigo-900 sm:text-3xl">
            Company Video
          </Reveal>
          <Reveal variant="clip" className="mt-6 overflow-hidden rounded-[28px] bg-indigo-950">
            <video
              className="aspect-video w-full"
              src="/media/jb-brothers.mp4"
              poster="/media/jb-brothers-poster.webp"
              preload="none"
              controls
              playsInline
              aria-label="JB Brothers company video"
            />
          </Reveal>
        </div>
      </section>
      <section aria-labelledby="photos-title" className="py-20 lg:py-28">
        <div className="container-x">
          <Reveal as="h2" id="photos-title" className="mb-8 font-display text-2xl font-extrabold text-indigo-900 sm:text-3xl">
            Machinery Photographs
          </Reveal>
          <GalleryGrid images={images} />
        </div>
      </section>
    </>
  );
}
