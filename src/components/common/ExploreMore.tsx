import { ArrowUpRight } from "lucide-react";
import { AppLink as Link } from "@/components/common/AppLink";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/common/Button";
import { company } from "@/data/site-content";

const companyPages = [
  { label: "About Us", href: "/about-us/" },
  { label: "MD's Desk", href: "/mds-desk/" },
  { label: "Vision", href: "/vision/" },
  { label: "Mission", href: "/mission/" },
  { label: "Quality", href: "/quality/" },
  { label: "Management", href: "/management/" },
  { label: "R & D", href: "/r-d/" },
  { label: "Export", href: "/export/" },
  { label: "Our Clients", href: "/our-clients/" },
  { label: "Infrastructure", href: "/infrastructure/" },
];

/** Cross-links between company pages + contact CTA. Shown at the bottom of company pages. */
export function ExploreMore({ current }: { current: string }) {
  const links = companyPages.filter((p) => p.href !== current);
  return (
    <section aria-labelledby="explore-title" className="bg-steel-50 py-20 lg:py-24">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Reveal as="p" variant="fade" className="eyebrow text-cyan-700">
              Explore JB Brothers
            </Reveal>
            <Reveal as="h2" id="explore-title" className="mt-4 font-display text-[clamp(1.8rem,3.4vw,2.75rem)] font-extrabold text-indigo-900">
              Learn more about our company
            </Reveal>
          </div>
          <Reveal className="flex flex-wrap gap-3">
            <Button href="/products/">View Products</Button>
            <Button href="/contact/" variant="outline">
              Contact Us
            </Button>
          </Reveal>
        </div>
        <Reveal as="ul" stagger={0.05} className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="group flex min-h-16 items-center justify-between rounded-2xl border border-steel-200 bg-white px-6 font-display font-bold text-indigo-900 transition-[border-color,transform,color] duration-500 hover:-translate-y-1 hover:border-brand-cyan/50 hover:text-cyan-700"
              >
                {l.label}
                <ArrowUpRight aria-hidden="true" className="size-5 transition-transform duration-500 group-hover:rotate-45" />
              </Link>
            </li>
          ))}
        </Reveal>
        <p className="mt-10 text-sm text-steel-600">
          {company.name} · {company.address.lines.join(" ")} {company.address.region}
        </p>
      </div>
    </section>
  );
}
