"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AppLink as Link } from "@/components/common/AppLink";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, Phone } from "lucide-react";
import { headerNav } from "@/data/navigation";
import { company } from "@/data/site-content";
import { getMenuProducts, productCategories, productHref, type Product } from "@/data/products";
import { cn } from "@/lib/cn";
import { isActivePath, isSamePath } from "@/lib/routes";
import { MobileMenu } from "./MobileMenu";

const menuProducts = getMenuProducts();
const groups = productCategories
  .filter((c) => c.id !== "all")
  .map((c) => ({ ...c, items: menuProducts.filter((p) => p.category === c.id) }));

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      // Hide when scrolling down past the hero, show on any upward scroll
      setHidden(y > 480 && y > lastY.current + 4);
      if (y < lastY.current - 4 || y <= 480) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Header style depends on scroll position only — opening Products must not shift the bar (same as other items)
  const solid = scrolled;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow,backdrop-filter] duration-500 ease-[var(--ease-out-expo)]",
          solid ? "bg-white/90 shadow-[0_8px_30px_-12px_rgb(17_14_43/0.25)] backdrop-blur-xl" : "bg-transparent",
          hidden && !productsOpen && !mobileOpen ? "-translate-y-full" : "translate-y-0",
        )}
      >
        {/* Top contact strip — collapses when scrolled */}
        <div
          className={cn(
            "hidden overflow-hidden border-b text-xs transition-[max-height,opacity] duration-500 xl:block",
            solid ? "max-h-0 border-transparent opacity-0" : "max-h-10 border-white/15 opacity-100",
          )}
        >
          <div className="container-x flex h-10 items-center justify-between text-white/80">
            <p>
              {company.address.street}, {company.address.locality} – {company.address.region}
            </p>
            <div className="flex items-center gap-6">
              <a href={`mailto:${company.email}`} className="hover:text-white">
                {company.email}
              </a>
              <a href={company.mobiles[0].href} className="flex items-center gap-2 hover:text-white">
                <Phone aria-hidden="true" className="size-3.5" />
                {company.mobiles[0].display}
              </a>
            </div>
          </div>
        </div>

        <div
          className={cn(
            "container-x flex items-center justify-between gap-4 transition-[height] duration-500 2xl:gap-6",
            solid ? "h-[72px]" : "h-[84px]",
          )}
        >
          <Link href="/" className="relative block h-9 w-[176px] shrink-0 sm:h-10 sm:w-[196px]" aria-label="JB Brothers — Home">
            <Image
              src="/images/brand/jb-brothers-logo-white.webp"
              alt=""
              fill
              fetchPriority="high"
              sizes="200px"
              className={cn("object-contain object-left transition-opacity duration-500", solid ? "opacity-0" : "opacity-100")}
            />
            <Image
              src="/images/brand/jb-brothers-logo.webp"
              alt=""
              fill
              loading="eager"
              sizes="200px"
              className={cn("object-contain object-left transition-opacity duration-500", solid ? "opacity-100" : "opacity-0")}
            />
          </Link>

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center 2xl:gap-2">
              {headerNav.map((item) =>
                item.hasProductMenu ? (
                  <ProductsMenu
                    key={item.label}
                    label={item.label}
                    active={isActivePath(pathname, "/products/")}
                    pathname={pathname}
                    open={productsOpen}
                    setOpen={setProductsOpen}
                    solid={solid}
                  />
                ) : (
                  <li key={item.label}>
                    <NavLink href={item.href} active={isActivePath(pathname, item.href)} solid={solid}>
                      {item.label}
                    </NavLink>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact/"
              className={cn(
                "hidden min-h-11 items-center whitespace-nowrap rounded-full px-5 font-display 2xl:px-6 text-sm font-bold transition-colors duration-300 sm:inline-flex",
                solid
                  ? "bg-indigo-700 text-white hover:bg-cyan-700"
                  : "bg-white text-indigo-900 hover:bg-cyan-700 hover:text-white",
              )}
            >
              Contact Us
            </Link>
            <button
              type="button"
              className={cn(
                "relative flex size-12 items-center justify-center rounded-full xl:hidden",
                solid ? "text-indigo-900" : "text-white",
              )}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((o) => !o)}
            >
              <Hamburger open={mobileOpen} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} groups={groups} pathname={pathname} />
    </>
  );
}

function NavLink({
  href,
  active,
  solid,
  children,
}: {
  href: string;
  active: boolean;
  solid: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group relative inline-flex min-h-11 items-center whitespace-nowrap px-2.5 font-display text-[0.8rem] font-bold uppercase tracking-[0.04em] transition-colors duration-300 2xl:px-3 2xl:tracking-[0.08em]",
        solid ? "text-indigo-900 hover:text-cyan-700" : "text-white hover:text-cyan-300",
      )}
    >
      {children}
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-x-2.5 bottom-1.5 h-[2px] 2xl:inset-x-3 origin-left bg-brand-cyan transition-transform duration-500 ease-[var(--ease-out-expo)]",
          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
        )}
      />
    </Link>
  );
}

function ProductsMenu({
  label,
  active,
  pathname,
  open,
  setOpen,
  solid,
}: {
  label: string;
  active: boolean;
  pathname: string;
  open: boolean;
  setOpen: (v: boolean) => void;
  solid: boolean;
}) {
  const reduce = useReducedMotion();
  const panelId = useId();
  const closeTimer = useRef<number | undefined>(undefined);
  const current = menuProducts.find((p) => isSamePath(pathname, productHref(p.slug)));
  const [preview, setPreview] = useState<Product>(current ?? menuProducts[0]);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const openNow = () => {
    window.clearTimeout(closeTimer.current);
    // Preview starts on the product being viewed
    if (!open) setPreview(current ?? menuProducts[0]);
    setOpen(true);
  };
  const closeSoon = () => {
    closeTimer.current = window.setTimeout(() => setOpen(false), 160);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  return (
    <li
      onMouseEnter={openNow}
      onMouseLeave={closeSoon}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
        className={cn(
          "group relative inline-flex min-h-11 items-center gap-1 whitespace-nowrap px-2.5 font-display text-[0.8rem] font-bold uppercase tracking-[0.04em] transition-colors duration-300 2xl:px-3 2xl:tracking-[0.08em]",
          solid ? "text-indigo-900 hover:text-cyan-700" : "text-white hover:text-cyan-300",
        )}
      >
        {label}
        <ChevronDown
          aria-hidden="true"
          className={cn("size-4 transition-transform duration-300", open && "rotate-180")}
        />
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-x-2.5 bottom-1.5 h-[2px] origin-left bg-brand-cyan transition-transform duration-500 ease-[var(--ease-out-expo)] 2xl:inset-x-3",
            active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
          )}
        />
        {active && <span className="sr-only">(current section)</span>}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={panelId}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -12, clipPath: "inset(0 0 100% 0)" }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 top-full border-t border-steel-100 bg-white shadow-[0_30px_60px_-20px_rgb(17_14_43/0.35)]"
          >
            <div className="container-x grid grid-cols-[1fr_280px] gap-10 py-10">
              <div className="grid grid-cols-4 gap-8">
                {groups.map((g, gi) => (
                  <motion.div
                    key={g.id}
                    initial={reduce ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + gi * 0.05, duration: 0.4 }}
                  >
                    <p className="mb-4 font-display text-[0.7rem] font-bold uppercase tracking-[0.18em] text-cyan-700">
                      {g.label}
                    </p>
                    <ul className="space-y-1">
                      {g.items.map((p) => {
                        const isCurrent = p.slug === current?.slug;
                        return (
                          <li key={p.slug}>
                            <Link
                              href={productHref(p.slug)}
                              aria-current={isCurrent ? "page" : undefined}
                              onMouseEnter={() => setPreview(p)}
                              onFocus={() => setPreview(p)}
                              onClick={() => setOpen(false)}
                              className={cn(
                                "group/link flex items-center gap-2 py-1.5 text-sm transition-colors hover:text-indigo-700",
                                isCurrent ? "font-bold text-indigo-700" : "text-steel-600",
                              )}
                            >
                              <span
                                className={cn(
                                  "h-[2px] shrink-0 bg-brand-cyan transition-all duration-300",
                                  isCurrent ? "w-3" : "w-0 group-hover/link:w-3",
                                )}
                              />
                              {p.name}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </motion.div>
                ))}
                <div className="col-span-4 border-t border-steel-100 pt-5">
                  <Link
                    href="/products/"
                    aria-current={isSamePath(pathname, "/products/") ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "inline-flex min-h-11 items-center gap-2 font-display text-sm font-bold hover:text-cyan-700",
                      isSamePath(pathname, "/products/") ? "text-cyan-700 underline decoration-2 underline-offset-8" : "text-indigo-700",
                    )}
                  >
                    View all products <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
              <div className="relative overflow-hidden rounded-2xl bg-steel-50">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={preview.slug}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    {preview.image ? (
                      <Image src={preview.image} alt="" fill sizes="280px" className="object-cover" />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-indigo-50 p-10">
                        <Image src="/images/brand/jb-icon.webp" alt="" width={96} height={96} className="opacity-40" />
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-indigo-950/90 to-transparent p-5 pt-16">
                  <p className="font-display text-sm font-bold text-white">{preview.name}</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

function Hamburger({ open }: { open: boolean }) {
  return (
    <span aria-hidden="true" className="relative block h-3.5 w-6">
      <span
        className={cn(
          "absolute left-0 top-0 h-0.5 w-6 rounded bg-current transition-transform duration-500 ease-[var(--ease-out-expo)]",
          open && "translate-y-[6px] rotate-45",
        )}
      />
      <span
        className={cn(
          "absolute bottom-0 right-0 h-0.5 rounded bg-current transition-all duration-500 ease-[var(--ease-out-expo)]",
          open ? "w-6 -translate-y-[6px] -rotate-45" : "w-4",
        )}
      />
    </span>
  );
}
