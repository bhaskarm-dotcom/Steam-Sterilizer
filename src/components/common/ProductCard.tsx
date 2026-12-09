import Image from "next/image";
import { AppLink as Link } from "@/components/common/AppLink";
import { ArrowRight } from "lucide-react";
import { productCategories, productHref, type Product } from "@/data/products";
import { cn } from "@/lib/cn";

interface ProductCardProps {
  product: Product;
  index: number;
  className?: string;
  /** Adds the CSS pre-reveal state for the GSAP scroll stagger */
  reveal?: boolean;
}

const categoryLabel = (id: Product["category"]) => productCategories.find((c) => c.id === id)?.label ?? "";

/** Product card: original photo, name, live summary, View Details CTA. */
export function ProductCard({ product, index, className, reveal }: ProductCardProps) {
  const headingId = `product-${product.slug}`;
  return (
    <article
      aria-labelledby={headingId}
      data-reveal={reveal ? "" : undefined}
      className={cn(
        "product-card group relative flex h-full flex-col overflow-hidden rounded-3xl border border-steel-200 bg-white transition-[transform,box-shadow,border-color] duration-500 ease-[var(--ease-out-expo)]",
        "hover:-translate-y-2 hover:border-brand-cyan/50 hover:shadow-[0_30px_60px_-25px_rgb(57_49_133/0.45)] focus-within:border-brand-cyan/50",
        className,
      )}
    >
      <div className="relative aspect-[4/3.4] overflow-hidden bg-steel-50">
        {product.image ? (
          <Image
            src={product.image}
            alt={`${product.name} manufactured by JB Brothers`}
            fill
            sizes="(min-width: 1280px) 300px, (min-width: 768px) 45vw, 90vw"
            quality={90}
            className="object-contain p-4 mix-blend-multiply transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-110"
          />
        ) : (
          <div className="bg-blueprint-light flex h-full flex-col items-center justify-center gap-3 bg-indigo-50">
            <Image src="/images/brand/jb-icon.webp" alt="" width={72} height={72} className="opacity-50" />
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-700/70">Photo coming soon</span>
          </div>
        )}
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 font-display text-[0.7rem] font-bold text-indigo-700 backdrop-blur">
          {String(index + 1).padStart(2, "0")}
        </span>
        {/* Hover sweep line */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand-cyan to-indigo-700 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-cyan-700">{categoryLabel(product.category)}</p>
        <h3 id={headingId} className="mt-2 font-display text-lg font-bold leading-snug text-indigo-900">
          {product.name}
        </h3>
        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-steel-600">
          {product.summary ?? "Details coming soon."}
        </p>
        <Link
          href={productHref(product.slug)}
          aria-label={`View Details: ${product.name}`}
          className="mt-6 inline-flex min-h-11 items-center gap-2 self-start font-display text-sm font-bold text-indigo-700 after:absolute after:inset-0 after:content-[''] hover:text-cyan-700"
        >
          View Details
          <span className="flex size-8 items-center justify-center rounded-full bg-indigo-50 transition-[background-color,transform] duration-500 group-hover:translate-x-1 group-hover:bg-brand-cyan group-hover:text-white">
            <ArrowRight aria-hidden="true" className="size-4" />
          </span>
        </Link>
      </div>
    </article>
  );
}
