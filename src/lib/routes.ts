/**
 * Routes that exist in the new site. Add each page here as it ships
 * (homepage phase: only "/").
 */
export const builtRoutes = new Set<string>(["/"]);

/** True for built routes; in-page anchors like "/#contact" resolve to their page path. */
export function isBuiltRoute(href: string): boolean {
  if (/^(https?:|mailto:|tel:)/.test(href)) return true;
  const path = href.split(/[?#]/)[0] || "/";
  return builtRoutes.has(path);
}
