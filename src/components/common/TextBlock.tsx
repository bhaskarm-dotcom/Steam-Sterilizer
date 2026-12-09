import { Reveal } from "@/components/animations/Reveal";
import { cn } from "@/lib/cn";

interface TextBlockProps {
  eyebrow?: string;
  title?: string;
  paragraphs: readonly string[];
  /** Render the first paragraph as a large lead */
  lead?: boolean;
  className?: string;
  id?: string;
}

/** Reusable verbatim-content block for company pages. */
export function TextBlock({ eyebrow, title, paragraphs, lead = false, className, id }: TextBlockProps) {
  const [first, ...rest] = paragraphs;
  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow && (
        <Reveal as="p" variant="fade" className="eyebrow text-cyan-700">
          {eyebrow}
        </Reveal>
      )}
      {title && (
        <Reveal as="h2" id={id} className="mt-4 font-display text-[clamp(1.8rem,3.4vw,2.75rem)] font-extrabold leading-tight text-indigo-900">
          {title}
        </Reveal>
      )}
      <Reveal
        as="p"
        className={cn(
          title || eyebrow ? "mt-6" : "",
          lead
            ? "font-display text-[clamp(1.35rem,2.4vw,1.9rem)] font-bold leading-snug text-indigo-900"
            : "text-lg leading-relaxed text-steel-600",
        )}
      >
        {first}
      </Reveal>
      {rest.length > 0 && (
        <Reveal stagger={0.1} className="mt-6 space-y-5 text-lg leading-relaxed text-steel-600">
          {rest.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
      )}
    </div>
  );
}
