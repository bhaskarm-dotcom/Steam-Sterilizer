import Link from "next/link";
import type { ComponentProps } from "react";
import { isBuiltRoute } from "@/lib/routes";

/**
 * next/link wrapper used everywhere on the site. While pages are being shipped
 * phase by phase, prefetching is disabled for routes that don't exist yet so the
 * browser doesn't request 404s in the background. As routes are added to
 * `builtRoutes`, prefetching turns back on automatically.
 */
export function AppLink({ href, prefetch, ...rest }: ComponentProps<typeof Link>) {
  const path = typeof href === "string" ? href : (href.pathname ?? "/");
  return <Link href={href} prefetch={isBuiltRoute(path) ? prefetch : false} {...rest} />;
}
