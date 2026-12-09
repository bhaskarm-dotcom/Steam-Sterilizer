import Image from "next/image";
import { SplitChars } from "@/components/animations/SplitChars";
import { Breadcrumbs, type Crumb } from "@/components/common/Breadcrumbs";

interface PageHeroProps {
  title: string;
  eyebrow?: string;
  intro?: string;
  crumbs: Crumb[];
  /** Banner photo from the matching live page (optional) */
  image?: string;
}

/**
 * Inner-page hero. Entrance is CSS-only (breadcrumb + letters + intro) so the
 * title paints immediately; the banner photo eases in behind a dark overlay.
 */
export function PageHero({ title, eyebrow, intro, crumbs, image }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-indigo-950 pt-36 pb-16 text-white sm:pb-20 lg:pt-44 lg:pb-24">
      {image && (
        <div className="hero-anim-bg absolute inset-0 -z-20">
          <Image src={image} alt="" fill sizes="100vw" loading="eager" className="object-cover opacity-25" />
        </div>
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_30%,rgb(0_154_211/0.25),transparent_55%),linear-gradient(100deg,var(--color-indigo-950)_35%,rgb(17_14_43/0.7))]"
      />
      <div aria-hidden="true" className="bg-blueprint absolute inset-0 -z-10 opacity-60" />

      <div className="container-x">
        <div className="hero-anim-up" style={{ "--d": "0.1s" } as React.CSSProperties}>
          <Breadcrumbs items={crumbs} />
        </div>
        {eyebrow && (
          <p className="hero-anim-up eyebrow mt-8 text-cyan-300" style={{ "--d": "0.2s" } as React.CSSProperties}>
            {eyebrow}
          </p>
        )}
        <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.25rem,6vw,4.75rem)] font-black leading-[1.02] tracking-tight">
          <SplitChars text={title} delay={0.25} />
        </h1>
        {intro && (
          <p
            className="hero-anim-up mt-6 max-w-2xl text-lg leading-relaxed text-white/75"
            style={{ "--d": "0.6s" } as React.CSSProperties}
          >
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}
