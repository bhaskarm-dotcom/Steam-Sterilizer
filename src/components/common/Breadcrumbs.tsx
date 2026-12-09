import { ChevronRight } from "lucide-react";
import { AppLink as Link } from "@/components/common/AppLink";
import { JsonLd } from "@/components/common/JsonLd";
import { company } from "@/data/site-content";
import { cn } from "@/lib/cn";

export interface Crumb {
  label: string;
  href: string;
}

/** Visible breadcrumb trail + matching BreadcrumbList structured data. Last crumb is the current page. */
export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  const trail = [{ label: "Home", href: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className={className}>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
          {trail.map((c, i) => {
            const last = i === trail.length - 1;
            return (
              <li key={c.href} className="flex items-center gap-2">
                {last ? (
                  <span aria-current="page" className="font-bold text-cyan-300">
                    {c.label}
                  </span>
                ) : (
                  <>
                    <Link href={c.href} className={cn("text-white/70 transition-colors hover:text-white")}>
                      {c.label}
                    </Link>
                    <ChevronRight aria-hidden="true" className="size-3.5 text-white/40" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: trail.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            item: `${company.url}${c.href}`,
          })),
        }}
      />
    </>
  );
}
