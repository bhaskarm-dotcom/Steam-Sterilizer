"use client";

import { usePathname } from "next/navigation";
import { AppLink as Link } from "@/components/common/AppLink";
import { isActivePath } from "@/lib/routes";
import { cn } from "@/lib/cn";

/** Footer link that highlights itself on the current page. */
export function FooterLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  const active = isActivePath(usePathname(), href);
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(className, active && "font-bold text-cyan-300")}
    >
      {active && <span aria-hidden="true" className="mr-2 inline-block h-[2px] w-3 bg-cyan-300 align-middle" />}
      {children}
    </Link>
  );
}
