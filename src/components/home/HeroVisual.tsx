import Image from "next/image";

/** Hero product photograph: the original photo with its background removed, standing on a soft floor tone. */
export function HeroVisual() {
  return (
    <div className="relative mx-auto flex w-full max-w-[820px] justify-center lg:mx-0 lg:justify-self-end">
      <div className="relative aspect-[708/917] h-[min(60svh,540px)] lg:h-[min(80svh,880px)]">
        {/* Soft floor tone under the base: an oval that fades out on every side (no hard edges) */}
        <div
          aria-hidden="true"
          className="absolute -left-[6%] -right-[6%] -bottom-[3%] h-[9%] bg-[#cfd6e0] [mask-image:radial-gradient(ellipse_50%_50%_at_center,black_35%,transparent_100%)]"
        />
        <Image
          src="/images/hero/semi-continuous-cutout.webp"
          alt="JB Brothers semi continuous steam sterilizer on its steel platform"
          fill
          priority
          fetchPriority="high"
          quality={95}
          sizes="(min-width: 1024px) 700px, 90vw"
          className="z-10 object-contain"
        />
      </div>
    </div>
  );
}
