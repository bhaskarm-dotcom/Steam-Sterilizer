import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/animations/Reveal";
import { ExploreMore } from "@/components/common/ExploreMore";
import { clientLogos, listedClientCount } from "@/data/site-content";
import { ClientList } from "./ClientList";

export const metadata: Metadata = {
  title: "Our Clients",
  description: `Some of the ${listedClientCount} valued clients of JB Brothers, including textile mills and food & spice companies across India.`,
  alternates: { canonical: "/our-clients/" },
};

export default function ClientsPage() {
  return (
    <>
      <PageHero
        title="Our Clients"
        eyebrow="List of some of our valued clients"
        crumbs={[{ label: "Our Clients", href: "/our-clients/" }]}
        image="/images/banners/our_clients.webp"
      />
      <section aria-labelledby="logos-title" className="py-20 lg:py-24">
        <div className="container-x">
          <Reveal as="h2" id="logos-title" className="font-display text-2xl font-extrabold text-indigo-900 sm:text-3xl">
            Food &amp; spice industry clients
          </Reveal>
          <Reveal as="ul" stagger={0.04} className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {clientLogos.map((c) => (
              <li key={c.name} className="flex h-28 items-center justify-center rounded-2xl border border-steel-200 bg-white p-5 grayscale transition-[filter] duration-500 hover:grayscale-0">
                <Image src={c.src} alt={c.name} width={160} height={80} className="h-auto max-h-16 w-auto max-w-full object-contain" />
              </li>
            ))}
          </Reveal>
        </div>
      </section>
      <section aria-labelledby="register-title" className="bg-steel-50 py-20 lg:py-24">
        <div className="container-x">
          <Reveal as="h2" id="register-title" className="mb-8 font-display text-2xl font-extrabold text-indigo-900 sm:text-3xl">
            Valued client list
          </Reveal>
          <ClientList />
        </div>
      </section>
      <ExploreMore current="/our-clients/" />
    </>
  );
}
