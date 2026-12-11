import Image from "next/image";
import { Mail, MapPin, Phone, Printer } from "lucide-react";
import { footerNavPart1, footerNavPart2 } from "@/data/navigation";
import { company } from "@/data/site-content";
import { getMenuProducts, productHref } from "@/data/products";
import { Reveal } from "@/components/animations/Reveal";
import { FooterLink } from "./FooterLink";

const linkCls =
  "inline-flex min-h-8 items-center text-white/70 transition-colors duration-300 hover:text-white focus-visible:text-white";

export function Footer() {
  // Footer shows the flagship machines only; the full list lives on /products/
  const products = getMenuProducts().slice(0, 8);
  return (
    <footer className="bg-blueprint relative overflow-hidden bg-indigo-950 text-white">
      <div className="container-x pt-20 pb-10">
        <Reveal stagger={0.1} className="grid gap-12 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)] lg:gap-20">
          <div>
            <Image
              src="/images/brand/jb-brothers-logo-white.webp"
              alt="JB Brothers"
              width={220}
              height={45}
              className="h-auto w-[200px]"
            />
            <p className="mt-6 max-w-sm leading-relaxed text-white/70">
              {company.tagline}. Established {company.established}, Ahmedabad, Gujarat, India.
            </p>
            <ul className="mt-8 space-y-4 text-sm">
              <li className="flex gap-3 text-white/80">
                <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-cyan-300" />
                <address className="not-italic">
                  {company.address.lines.join(" ")} {company.address.region}
                </address>
              </li>
              <li className="flex items-center gap-3">
                <Mail aria-hidden="true" className="size-4 shrink-0 text-cyan-300" />
                <a className={linkCls} href={`mailto:${company.email}`}>
                  {company.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone aria-hidden="true" className="size-4 shrink-0 text-cyan-300" />
                <span className="flex flex-wrap gap-x-2">
                  {company.mobiles.map((m, i) => (
                    <a key={m.href} className={linkCls} href={m.href}>
                      {m.display}
                      {i < company.mobiles.length - 1 && <span aria-hidden="true">&nbsp;/</span>}
                    </a>
                  ))}
                </span>
              </li>
            </ul>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:w-full lg:max-w-[720px] lg:grid-cols-[1.5fr_0.8fr_0.8fr] lg:justify-self-end">
            <nav aria-label="Products">
              <h2 className="mb-5 font-display text-sm font-bold tracking-wide text-cyan-300">Products</h2>
              <ul className="text-sm">
                {products.map((p) => (
                  <li key={p.slug}>
                    <FooterLink className={`${linkCls} py-0.5 leading-snug`} href={productHref(p.slug)}>
                      {p.name}
                    </FooterLink>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Company">
              <h2 className="mb-5 font-display text-sm font-bold tracking-wide text-cyan-300">Company</h2>
              <ul className="space-y-1.5 text-sm">
                {footerNavPart1.map((l) => (
                  <li key={l.href}>
                    <FooterLink className={linkCls} href={l.href}>
                      {l.label}
                    </FooterLink>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="More">
              <h2 className="mb-5 font-display text-sm font-bold tracking-wide text-cyan-300">Quick Links</h2>
              <ul className="space-y-1.5 text-sm">
                {footerNavPart2.map((l) => (
                  <li key={l.label}>
                    <FooterLink className={linkCls} href={l.href}>
                      {l.label}
                    </FooterLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </Reveal>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-start justify-between gap-3 py-6 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>Copyright {new Date().getFullYear()} by JB Brothers. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <Printer aria-hidden="true" className="size-3.5" /> Fax: {company.fax}
          </p>
        </div>
      </div>
    </footer>
  );
}
