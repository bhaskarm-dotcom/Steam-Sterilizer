import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { AppLink as Link } from "@/components/common/AppLink";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/common/Button";
import { productHref, products } from "@/data/products";
import { cn } from "@/lib/cn";

/** Hand-picked flagship machines — photographs lead, text stays minimal. */
const picks: { slug: string; image: string; alt: string }[] = [
  {
    slug: "semi-continues-steam-sterllizer",
    image: "/images/products/semi-continuous-steam-sterilizer.webp",
    alt: "Semi continuous steam sterilizer manufactured by JB Brothers",
  },
  {
    slug: "batch-steam-sterilizer-2",
    image: "/images/products/batch-steam-sterilizer.webp",
    alt: "Batch steam sterilizer with touchscreen control and trolley",
  },
  {
    slug: "continuous-steam-sterilizer-with-dryer",
    image: "/images/products/continuous-steam-sterilizer-3.webp",
    alt: "Continuous steam sterilizer with its door open",
  },
  {
    slug: "retort-steam-sterilizer",
    image: "/images/products/retort-steam-sterilizer-large.webp",
    alt: "Retort steam sterilizer pressure vessel",
  },
  {
    slug: "eto-sterilizer",
    image: "/images/products/eto.webp",
    alt: "ETO sterilizer chambers loaded with sacks",
  },
];

const items = picks.flatMap((pick) => {
  const product = products.find((p) => p.slug === pick.slug);
  return product ? [{ ...pick, name: product.name }] : [];
});

export function ProductShowcase() {
  return (
    <section id="showcase" aria-labelledby="showcase-title" className="bg-steel-50 py-20 lg:py-28">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading id="showcase-title" eyebrow="Our Machinery" title="Steam sterilizers and food processing machines" />
          <Reveal className="shrink-0">
            <Button href="/products/" variant="outline">
              View All Products
            </Button>
          </Reveal>
        </div>

        <Reveal
          as="ul"
          stagger={0.1}
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[minmax(270px,1fr)]"
        >
          {items.map((item, i) => (
            <li key={item.slug} className={cn(i === 0 ? "sm:col-span-2 lg:row-span-2" : "")}>
              <Link
                href={productHref(item.slug)}
                className={cn(
                  "group relative block h-full overflow-hidden rounded-[28px] bg-white",
                  i === 0 ? "min-h-[420px] lg:min-h-[560px]" : "min-h-[270px]",
                )}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  quality={85}
                  sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
                  className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-indigo-950/80 via-indigo-950/10 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                  <h3 className={cn("font-display font-bold leading-snug text-white", i === 0 ? "text-2xl" : "text-lg")}>
                    {item.name}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-indigo-900 transition-colors duration-300 group-hover:bg-brand-cyan group-hover:text-white"
                  >
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
