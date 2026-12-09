import { products, productHref } from "@/data/products";

/** Company pages (live-site URLs, trailing slash preserved). */
export const companyRoutes = [
  "/about-us/",
  "/mds-desk/",
  "/r-d/",
  "/vision/",
  "/mission/",
  "/quality/",
  "/management/",
  "/export/",
  "/our-clients/",
  "/contact/",
  "/feedback/",
  "/infrastructure/",
  "/network/",
  "/gallery/",
  "/products/",
] as const;

/** Every route that exists in the new site. Used for prefetching, the sitemap and llms.txt. */
export const builtRoutes = new Set<string>(["/", ...companyRoutes, ...products.map((p) => productHref(p.slug))]);

/** True for built routes; in-page anchors like "/#contact" resolve to their page path. */
export function isBuiltRoute(href: string): boolean {
  if (/^(https?:|mailto:|tel:)/.test(href)) return true;
  const path = href.split(/[?#]/)[0] || "/";
  return builtRoutes.has(path);
}

const productPaths = new Set(products.map((p) => productHref(p.slug)));
const strip = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p);

/**
 * Is `href` the current page? usePathname() returns "/management" while links
 * use the live-site form "/management/", so trailing slashes are ignored.
 * "Products" (/products/ or /#products) is also active on every product page.
 */
export function isActivePath(pathname: string, href: string): boolean {
  const current = strip(pathname || "/");
  const target = strip(href.split(/[?#]/)[0] || "/");
  if (href.includes("#products") || target === "/products") {
    return current === "/products" || productPaths.has(`${current}/`);
  }
  return current === target;
}

/** Exact page match (trailing slash ignored) — e.g. "View all products" only on /products/. */
export function isSamePath(pathname: string, href: string): boolean {
  return strip(pathname || "/") === strip(href.split(/[?#]/)[0] || "/");
}
