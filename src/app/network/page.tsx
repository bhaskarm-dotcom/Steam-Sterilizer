import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/common/Button";
import { ExploreMore } from "@/components/common/ExploreMore";

export const metadata: Metadata = {
  title: "Network",
  description: "JB Brothers network — details coming soon. Contact our Ahmedabad office for enquiries.",
  alternates: { canonical: "/network/" },
};

/** The live page says "Coming Soon" — no content is invented. */
export default function NetworkPage() {
  return (
    <>
      <PageHero
        title="Network"
        eyebrow="Our Network"
        crumbs={[{ label: "Network", href: "/network/" }]}
        image="/images/banners/network.webp"
      />
      <section aria-label="Network" className="py-20 lg:py-28">
        <div className="container-x max-w-3xl">
          <Reveal as="p" className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-bold text-indigo-900">
            Details coming soon.
          </Reveal>
          <Reveal as="p" className="mt-4 text-lg text-steel-600">
            For enquiries in your region, please contact our Ahmedabad office.
          </Reveal>
          <Reveal className="mt-8">
            <Button href="/contact/">Contact Us</Button>
          </Reveal>
        </div>
      </section>
      <ExploreMore current="/network/" />
    </>
  );
}
