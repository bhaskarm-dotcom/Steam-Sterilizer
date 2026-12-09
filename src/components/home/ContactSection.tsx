import { Mail, MapPin, Phone, Printer, Smartphone } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { EnquiryForm } from "@/components/common/EnquiryForm";
import { company } from "@/data/site-content";

const linkCls = "text-white transition-colors hover:text-cyan-300";

export function ContactSection() {
  const mapQuery = encodeURIComponent(`${company.address.lines.join(" ")} ${company.address.region}`);
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-blueprint relative overflow-hidden bg-indigo-900 py-24 text-white lg:py-36"
    >
      <div aria-hidden="true" className="absolute -left-40 bottom-0 size-[480px] rounded-full bg-brand-cyan/20 blur-[120px]" />
      <div className="container-x relative grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <SectionHeading
            id="contact-title"
            tone="dark"
            eyebrow="Contact Us"
            title="Let’s discuss your requirement"
            intro={<p>Send us an enquiry or reach our Ahmedabad office directly.</p>}
          />

          <Reveal as="ul" stagger={0.1} className="mt-12 space-y-7">
            <li className="flex gap-5">
              <IconBox><MapPin aria-hidden="true" className="size-5" /></IconBox>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">Our Location</p>
                <address className="mt-1.5 not-italic leading-relaxed text-white/85">
                  {company.address.lines.map((l) => (
                    <span key={l} className="block">{l}</span>
                  ))}
                  <span className="block">{company.address.region}</span>
                </address>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-sm font-bold text-cyan-300 underline underline-offset-4 hover:text-white"
                >
                  Open in Google Maps<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </li>
            <li className="flex gap-5">
              <IconBox><Phone aria-hidden="true" className="size-5" /></IconBox>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">Phone</p>
                <a href={company.phone.href} className={`mt-1.5 block ${linkCls}`}>{company.phone.display}</a>
              </div>
            </li>
            <li className="flex gap-5">
              <IconBox><Smartphone aria-hidden="true" className="size-5" /></IconBox>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">Mobile</p>
                {company.mobiles.map((m) => (
                  <a key={m.href} href={m.href} className={`mt-1.5 block ${linkCls}`}>{m.display}</a>
                ))}
              </div>
            </li>
            <li className="flex gap-5">
              <IconBox><Mail aria-hidden="true" className="size-5" /></IconBox>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">Email</p>
                <a href={`mailto:${company.email}`} className={`mt-1.5 block ${linkCls}`}>{company.email}</a>
                <a href={`mailto:${company.emailAlt}`} className={`mt-1 block ${linkCls}`}>{company.emailAlt}</a>
              </div>
            </li>
            <li className="flex gap-5">
              <IconBox><Printer aria-hidden="true" className="size-5" /></IconBox>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">Fax</p>
                <p className="mt-1.5 text-white/85">{company.fax}</p>
              </div>
            </li>
          </Reveal>
        </div>

        <Reveal variant="up" delay={0.15} className="text-left">
          <EnquiryForm />
        </Reveal>
      </div>
    </section>
  );
}

function IconBox({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-cyan-300">
      {children}
    </span>
  );
}
