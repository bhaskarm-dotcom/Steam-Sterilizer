import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ContactSection } from "@/components/home/ContactSection";
import { company } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact JB Brothers: ${company.address.lines.join(" ")} ${company.address.region}. Phone ${company.phone.display}, mobile ${company.mobiles[0].display}.`,
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Us"
        eyebrow="Contact us anytime"
        intro="Visit our Ahmedabad office, call us, or send an enquiry below."
        crumbs={[{ label: "Contact Us", href: "/contact/" }]}
        image="/images/banners/contact_us.webp"
      />
      <ContactSection />
    </>
  );
}
