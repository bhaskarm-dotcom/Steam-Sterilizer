import { AppLink as Link } from "@/components/common/AppLink";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "light" | "outline-light" | "outline";

const styles: Record<Variant, string> = {
  primary: "bg-cyan-700 text-white before:bg-indigo-700",
  light: "bg-white text-indigo-900 before:bg-cyan-700 hover:text-white",
  "outline-light": "border border-white/40 text-white before:bg-white hover:text-indigo-900",
  outline: "border border-indigo-700/30 text-indigo-800 before:bg-indigo-700 hover:text-white",
};

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  icon?: boolean;
}

/**
 * Pill CTA with a bottom-up colour sweep and arrow nudge on hover/focus.
 * Pure CSS transitions — no JS needed for simple hover effects.
 */
export function Button({ href, children, variant = "primary", className, icon = true }: ButtonProps) {
  const external = href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
  const classes = cn(
    "group relative isolate inline-flex min-h-12 items-center gap-3 overflow-hidden rounded-full px-7 py-3 font-display text-sm font-bold tracking-wide transition-colors duration-500",
    "before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:rounded-full before:transition-transform before:duration-500 before:ease-[var(--ease-out-expo)]",
    "hover:before:scale-y-100 focus-visible:before:scale-y-100",
    styles[variant],
    className,
  );
  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-45"
        />
      )}
    </>
  );
  return external ? (
    <a href={href} className={classes}>
      {content}
    </a>
  ) : (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
