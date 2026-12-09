"use client";

import { useEffect, useRef, useState } from "react";
import { AppLink as Link } from "@/components/common/AppLink";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, Mail, Phone, X } from "lucide-react";
import { headerNav } from "@/data/navigation";
import { company } from "@/data/site-content";
import { productHref, type Product } from "@/data/products";
import { useLenis } from "@/components/animations/SmoothScroll";
import { cn } from "@/lib/cn";
import { isActivePath, isSamePath } from "@/lib/routes";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  groups: { id: string; label: string; items: Product[] }[];
  pathname: string;
}

/** Full-height slide-in navigation for < 1024px. Traps focus while open. */
export function MobileMenu({ open, onClose, groups, pathname }: MobileMenuProps) {
  const reduce = useReducedMotion();
  const lenis = useLenis();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [productsOpen, setProductsOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      lenis?.start();
      previouslyFocused?.focus();
    };
  }, [open, onClose, lenis]);

  const item = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, x: 40 },
    show: (i: number) => ({ opacity: 1, x: 0, transition: { delay: 0.15 + i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } }),
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-menu"
          className="fixed inset-0 z-[60] xl:hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 1, transition: { duration: 0.5 } }}
        >
          <motion.div
            className="absolute inset-0 bg-indigo-950/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            ref={panelRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={reduce ? { opacity: 0 } : { x: "100%" }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="bg-blueprint absolute inset-y-0 right-0 flex w-full max-w-md flex-col overflow-y-auto bg-indigo-900 text-white"
          >
            <div className="flex h-[84px] shrink-0 items-center justify-between px-5 sm:px-8">
              <Image src="/images/brand/jb-brothers-logo-white.webp" alt="JB Brothers" width={176} height={36} />
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="flex size-12 items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-white hover:text-indigo-900"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex-1 px-5 pb-10 sm:px-8">
              <ul className="divide-y divide-white/10 border-y border-white/10">
                {headerNav.map((nav, i) => (
                  <motion.li key={nav.label} custom={i} variants={item} initial="hidden" animate="show">
                    {nav.hasProductMenu ? (
                      <>
                        <button
                          type="button"
                          aria-expanded={productsOpen}
                          aria-controls="mobile-products"
                          onClick={() => setProductsOpen((o) => !o)}
                          className={cn(
                            "flex min-h-14 w-full items-center justify-between font-display text-xl font-bold",
                            isActivePath(pathname, "/products/") && "text-cyan-300",
                          )}
                        >
                          {nav.label}
                          <ChevronDown
                            aria-hidden="true"
                            className={cn("size-5 transition-transform duration-300", productsOpen && "rotate-180")}
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {productsOpen && (
                            <motion.div
                              id="mobile-products"
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                              className="overflow-hidden"
                            >
                              <div className="space-y-5 pb-6">
                                <Link
                                  href="/products/"
                                  onClick={onClose}
                                  aria-current={isSamePath(pathname, "/products/") ? "page" : undefined}
                                  className={cn(
                                    "block py-2 font-bold hover:text-white",
                                    isSamePath(pathname, "/products/") ? "text-white underline underline-offset-4" : "text-cyan-300",
                                  )}
                                >
                                  View all products →
                                </Link>
                                {groups.map((g) => (
                                  <div key={g.id}>
                                    <p className="mb-2 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-cyan-300">
                                      {g.label}
                                    </p>
                                    <ul>
                                      {g.items.map((p) => (
                                        <li key={p.slug}>
                                          <Link
                                            href={productHref(p.slug)}
                                            onClick={onClose}
                                            aria-current={isSamePath(pathname, productHref(p.slug)) ? "page" : undefined}
                                            className={cn(
                                              "block py-2 text-[0.95rem] hover:text-white",
                                              isSamePath(pathname, productHref(p.slug))
                                                ? "border-l-2 border-cyan-300 pl-3 font-bold text-cyan-300"
                                                : "text-white/75",
                                            )}
                                          >
                                            {p.name}
                                          </Link>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        href={nav.href}
                        onClick={onClose}
                        aria-current={isActivePath(pathname, nav.href) ? "page" : undefined}
                        className={cn(
                          "flex min-h-14 items-center font-display text-xl font-bold transition-colors hover:text-cyan-300",
                          isActivePath(pathname, nav.href) && "text-cyan-300",
                        )}
                      >
                        {nav.label}
                      </Link>
                    )}
                  </motion.li>
                ))}
              </ul>

              <motion.div
                custom={headerNav.length}
                variants={item}
                initial="hidden"
                animate="show"
                className="mt-10 space-y-4 text-sm text-white/75"
              >
                <Link
                  href="/contact/"
                  onClick={onClose}
                  className="inline-flex min-h-12 items-center rounded-full bg-cyan-700 px-7 font-display font-bold text-white"
                >
                  Contact Us
                </Link>
                <a href={company.mobiles[0].href} className="flex items-center gap-3 pt-4 hover:text-white">
                  <Phone aria-hidden="true" className="size-4 text-cyan-300" /> {company.mobiles[0].display}
                </a>
                <a href={`mailto:${company.email}`} className="flex items-center gap-3 hover:text-white">
                  <Mail aria-hidden="true" className="size-4 text-cyan-300" /> {company.email}
                </a>
              </motion.div>
            </nav>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
