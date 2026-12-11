import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { StatsSection } from "@/components/home/StatsSection";
import { AboutSection } from "@/components/home/AboutSection";
import { ProductsSection } from "@/components/home/ProductsSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { CapabilitiesSection } from "@/components/home/CapabilitiesSection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { MdsDesk } from "@/components/home/MdsDesk";
import { ClientsSection } from "@/components/home/ClientsSection";
import { GallerySection } from "@/components/home/GallerySection";
import { RndExportSection } from "@/components/home/RndExportSection";
import { ContactSection } from "@/components/home/ContactSection";
import { FaqSection } from "@/components/home/FaqSection";
import { homeJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd()).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <ProductShowcase />
      <IndustriesSection />
      <ProductsSection />
      <AboutSection />
      <StatsSection />
      <CapabilitiesSection />
      <WhyChooseUs />
      <MdsDesk />
      <ClientsSection />
      <GallerySection />
      <RndExportSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
