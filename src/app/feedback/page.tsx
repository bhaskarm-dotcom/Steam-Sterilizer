import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { EnquiryForm } from "@/components/common/EnquiryForm";
import { company } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Feedback",
  description: "Share your feedback with JB Brothers, Ahmedabad.",
  alternates: { canonical: "/feedback/" },
};

export default function FeedbackPage() {
  return (
    <>
      <PageHero
        title="Feedback"
        eyebrow="We value your feedback"
        crumbs={[{ label: "Feedback", href: "/feedback/" }]}
        image="/images/banners/feedback.webp"
      />
      <section aria-labelledby="feedback-title" className="bg-blueprint bg-indigo-900 py-20 text-white lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <SectionHeading id="feedback-title" tone="dark" eyebrow="Feedback" title="Tell us what you think" />
            <Reveal className="mt-10 flex gap-4 text-white/80">
              <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0 text-cyan-300" />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">Address</p>
                <address className="mt-1.5 not-italic leading-relaxed">
                  {company.address.lines.join(" ")} {company.address.region}
                </address>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <EnquiryForm variant="feedback" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
