"use client";

import { useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { observeBatch } from "@/lib/observe";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProductCard } from "@/components/common/ProductCard";
import { getProductsByCategory, productCategories, products, type ProductCategory } from "@/data/products";
import { cn } from "@/lib/cn";

const INITIAL_VISIBLE = 8;

/** `catalog` = full Products page: all products shown, no section heading (page hero has the H1). */
export function ProductsSection({ catalog = false }: { catalog?: boolean }) {
  const [category, setCategory] = useState<ProductCategory | "all">("all");
  const [expanded, setExpanded] = useState(catalog);
  const [interacted, setInteracted] = useState(false);
  const reduce = useReducedMotion();
  const gridRef = useRef<HTMLUListElement>(null);

  const list = getProductsByCategory(category);
  const visible = category === "all" && !expanded ? list.slice(0, INITIAL_VISIBLE) : list;

  // First-view stagger, batched so cards entering together animate together.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const cards = gsap.utils.toArray<HTMLElement>(".product-card[data-reveal]");
        gsap.set(cards, { y: 60, opacity: 0 });
        return observeBatch(cards, (batch) =>
          gsap.to(batch, { y: 0, opacity: 1, duration: 1, ease: "expo.out", stagger: 0.08, clearProps: "transform" }),
        );
      });
    },
    { scope: gridRef },
  );

  const markInteracted = () => {
    if (!interacted) {
      gsap.set(".product-card", { opacity: 1, clearProps: "transform" });
      setInteracted(true);
    }
  };

  const choose = (id: ProductCategory | "all") => {
    markInteracted();
    setCategory(id);
  };

  return (
    <section
      id={catalog ? "catalog" : "products"}
      aria-labelledby={catalog ? undefined : "products-title"}
      aria-label={catalog ? "All products" : undefined}
      className={catalog ? "bg-steel-50 py-16 lg:py-24" : "bg-steel-50 py-24 lg:py-36"}
    >
      <div className="container-x">
        {!catalog && (
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <SectionHeading
            id="products-title"
            eyebrow="Our Products"
            title="Machinery for every stage of food processing"
            intro={
              <p>
                {products.length} machines across sterilization, fumigation, mixing, drying and food processing &amp;
                handling.
              </p>
            }
          />
        </div>
        )}

        <LayoutGroup>
          <div role="group" aria-label="Filter products by category" className={catalog ? "flex flex-wrap gap-2" : "mt-12 flex flex-wrap gap-2"}>
            {productCategories.map((c) => {
              const active = c.id === category;
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => choose(c.id)}
                  className={cn(
                    "relative min-h-11 rounded-full px-5 text-sm font-bold transition-colors duration-300",
                    active ? "text-white" : "text-indigo-900 hover:text-cyan-700",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="product-filter-pill"
                      className="absolute inset-0 -z-0 rounded-full bg-indigo-700"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className="relative">
                    {c.label}
                    <span className={cn("ml-1.5 text-xs", active ? "text-cyan-300" : "text-steel-400")}>
                      {getProductsByCategory(c.id).length}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <motion.ul
            ref={gridRef}
            layout={!reduce}
            className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((p) => (
                <motion.li
                  key={p.slug}
                  layout={!reduce}
                  initial={interacted && !reduce ? { opacity: 0, scale: 0.92 } : false}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ProductCard product={p} index={products.indexOf(p)} reveal={!interacted} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </LayoutGroup>
        <p className="sr-only" role="status">
          Showing {visible.length} of {list.length} products
        </p>

        {category === "all" && !catalog && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => {
                markInteracted();
                setExpanded((e) => !e);
              }}
              aria-expanded={expanded}
              className="group inline-flex min-h-12 items-center gap-3 rounded-full border border-indigo-700/30 px-8 font-display text-sm font-bold text-indigo-800 transition-colors duration-300 hover:bg-indigo-700 hover:text-white"
            >
              {expanded ? "Show fewer products" : `View all ${products.length} products`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
