import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Mail, Phone } from "lucide-react";
import { SplitChars } from "@/components/animations/SplitChars";
import { Reveal } from "@/components/animations/Reveal";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Button } from "@/components/common/Button";
import { EnquiryForm } from "@/components/common/EnquiryForm";
import { JsonLd } from "@/components/common/JsonLd";
import { ProductCard } from "@/components/common/ProductCard";
import { SectionHeading } from "@/components/common/SectionHeading";
import { DetailSections } from "@/components/products/DetailSections";
import { ProductGallery } from "@/components/products/ProductGallery";
import { getProductDetail } from "@/data/product-details";
import { productCategories, productHref, products } from "@/data/products";
import { company } from "@/data/site-content";

/**
 * Product detail template. Lives at the site root so every live product URL
 * (e.g. /eto-sterilizer/) is preserved. Only the 21 known slugs are built;
 * anything else 404s.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

function load(slug: string) {
  const product = products.find((p) => p.slug === slug);
  const detail = getProductDetail(slug);
  return product && detail ? { product, detail } : null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const data = load(slug);
  if (!data) return {};
  const { product, detail } = data;
  const description = product.summary
    ? `${product.summary} ${product.name} manufactured by JB Brothers, Ahmedabad, India.`
    : `${product.name} by JB Brothers, Ahmedabad, India — food processing machinery manufacturer since 1945.`;
  const image = detail.gallery[0]?.src;
  return {
    title: product.name,
    description: description.slice(0, 160),
    alternates: { canonical: productHref(slug) },
    openGraph: {
      type: "website",
      url: productHref(slug),
      title: `${product.name} | JB Brothers`,
      description: description.slice(0, 200),
      images: image ? [{ url: image, alt: detail.gallery[0].alt }] : undefined,
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = load(slug);
  if (!data) notFound();
  const { product, detail } = data;
  const category = productCategories.find((c) => c.id === product.category)!;
  const related = [
    ...products.filter((p) => p.category === product.category && p.slug !== slug),
    ...products.filter((p) => p.category !== product.category),
  ].slice(0, 4);
  const abs = (p: string) => `${company.url}${p}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          "@id": `${abs(productHref(slug))}#product`,
          name: product.name,
          url: abs(productHref(slug)),
          ...(product.summary ? { description: product.summary } : {}),
          ...(detail.gallery.length ? { image: detail.gallery.map((g) => abs(g.src)) } : {}),
          category: category.label,
          brand: { "@type": "Brand", name: company.name },
          manufacturer: { "@id": `${company.url}/#organization` },
        }}
      />

      {/* Product hero */}
      <section className="relative isolate overflow-hidden bg-indigo-950 pt-36 pb-16 text-white lg:pt-44 lg:pb-24">
        <div aria-hidden="true" className="bg-blueprint absolute inset-0 -z-10 opacity-60" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_40%,rgb(0_154_211/0.25),transparent_55%)]"
        />
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          <div>
            <div className="hero-anim-up" style={{ "--d": "0.1s" } as React.CSSProperties}>
              <Breadcrumbs
                items={[
                  { label: "Products", href: "/products/" },
                  { label: product.name, href: productHref(slug) },
                ]}
              />
            </div>
            <p className="hero-anim-up eyebrow mt-8 text-cyan-300" style={{ "--d": "0.2s" } as React.CSSProperties}>
              {category.label}
            </p>
            <h1 className="mt-5 font-display text-[clamp(2.1rem,5vw,4.25rem)] font-black leading-[1.04] tracking-tight">
              <SplitChars text={product.name} delay={0.25} />
            </h1>
            {(detail.overview ?? (product.summary ? [product.summary] : [])).map((p) => (
              <p
                key={p}
                className="hero-anim-up mt-6 max-w-xl text-lg leading-relaxed text-white/75"
                style={{ "--d": "0.6s" } as React.CSSProperties}
              >
                {p}
              </p>
            ))}
            {product.comingSoon && (
              <p className="hero-anim-up mt-6 max-w-xl text-lg text-white/75" style={{ "--d": "0.6s" } as React.CSSProperties}>
                Details coming soon. Contact us for information about this machine.
              </p>
            )}
            <div className="hero-anim-up mt-10 flex flex-wrap gap-4" style={{ "--d": "0.8s" } as React.CSSProperties}>
              <Button href="#enquiry">Request an Enquiry</Button>
              <Button href={company.mobiles[0].href} variant="outline-light">
                Call {company.mobiles[0].display}
              </Button>
            </div>
          </div>

          <div className="hero-anim-up" style={{ "--d": "0.4s" } as React.CSSProperties}>
            {detail.gallery.length ? (
              <ProductGallery images={detail.gallery} name={product.name} />
            ) : (
              <div className="bg-blueprint-light flex aspect-square flex-col items-center justify-center gap-4 rounded-[28px] bg-white">
                <Image src="/images/brand/jb-icon.webp" alt="" width={110} height={110} className="opacity-40" />
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-700/70">Photo coming soon</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Details */}
      {(detail.sections.length > 0 || detail.diagram || detail.video) && (
        <section aria-label={`${product.name} details`} className="py-20 lg:py-28">
          <div className="container-x grid gap-14 lg:grid-cols-[1fr_340px] lg:gap-16">
            <div className="min-w-0 space-y-16">
              <DetailSections sections={detail.sections} />

              {detail.diagram && (
                <section aria-labelledby="diagram-title">
                  <Reveal as="h2" id="diagram-title" className="font-display text-2xl font-extrabold text-indigo-900 sm:text-3xl">
                    {detail.diagram.title}
                  </Reveal>
                  <div className={detail.diagram.legend ? "mt-6 grid gap-8 md:grid-cols-[0.8fr_1fr]" : "mt-6"}>
                    <Reveal variant="clip" className="overflow-hidden rounded-3xl border border-steel-200 bg-white p-4">
                      <Image
                        src={detail.diagram.image.src}
                        alt={detail.diagram.image.alt}
                        width={1200}
                        height={1200}
                        quality={90}
                        sizes="(min-width: 1024px) 560px, 92vw"
                        className="h-auto w-full"
                      />
                    </Reveal>
                    {detail.diagram.legend && (
                      <Reveal as="ol" stagger={0.03} className="grid content-start gap-2 sm:grid-cols-2 md:grid-cols-1">
                        {detail.diagram.legend.map((item, i) => (
                          <li key={`${item}-${i}`} className="flex items-center gap-3 rounded-xl bg-steel-50 px-4 py-2.5 text-sm text-indigo-900">
                            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-indigo-700 font-display text-xs font-bold text-white">
                              {i + 1}
                            </span>
                            {item}
                          </li>
                        ))}
                      </Reveal>
                    )}
                  </div>
                </section>
              )}

              {detail.video && (
                <section aria-labelledby="video-title">
                  <Reveal as="h2" id="video-title" className="font-display text-2xl font-extrabold text-indigo-900 sm:text-3xl">
                    Company Video
                  </Reveal>
                  <Reveal variant="clip" className="mt-6 overflow-hidden rounded-3xl bg-indigo-950">
                    <video
                      className="aspect-video w-full"
                      src="/media/jb-brothers.mp4"
                      poster="/media/jb-brothers-poster.webp"
                      preload="none"
                      controls
                      playsInline
                      aria-label="JB Brothers company video"
                    />
                  </Reveal>
                </section>
              )}
            </div>

            {/* Sticky enquiry card */}
            <aside aria-label="Enquire about this product" className="lg:sticky lg:top-28 lg:self-start">
              <Reveal variant="right" className="rounded-3xl bg-indigo-900 p-8 text-white">
                <p className="eyebrow text-cyan-300">Enquiry</p>
                <p className="mt-4 font-display text-2xl font-extrabold leading-tight">Interested in the {product.name}?</p>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  Talk to our team in Ahmedabad about capacity and configuration.
                </p>
                <ul className="mt-6 space-y-3 text-sm">
                  {company.mobiles.map((m) => (
                    <li key={m.href}>
                      <a href={m.href} className="flex items-center gap-3 hover:text-cyan-300">
                        <Phone aria-hidden="true" className="size-4 text-cyan-300" />
                        {m.display}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a href={`mailto:${company.email}`} className="flex items-center gap-3 break-all hover:text-cyan-300">
                      <Mail aria-hidden="true" className="size-4 shrink-0 text-cyan-300" />
                      {company.email}
                    </a>
                  </li>
                </ul>
                <Button href="#enquiry" variant="light" className="mt-8 w-full justify-center">
                  Request an Enquiry
                </Button>
              </Reveal>
            </aside>
          </div>
        </section>
      )}

      {/* Enquiry form */}
      <section id="enquiry" aria-labelledby="enquiry-title" className="bg-blueprint bg-indigo-900 py-20 text-white lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            id="enquiry-title"
            tone="dark"
            eyebrow="Request an Enquiry"
            title={`Enquire about the ${product.name}`}
            intro={<p>Send us your requirement and our team will get back to you.</p>}
          />
          <Reveal delay={0.1}>
            <EnquiryForm defaultProduct={product.name} />
          </Reveal>
        </div>
      </section>

      {/* Related products */}
      <section aria-labelledby="related-title" className="bg-steel-50 py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading id="related-title" eyebrow="Related Products" title="You may also need" />
          <Reveal as="ul" stagger={0.08} className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {related.map((p) => (
              <li key={p.slug}>
                <ProductCard product={p} index={products.indexOf(p)} />
              </li>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
