import { SplitHeading } from "@/components/animations/SplitHeading";
import { Reveal } from "@/components/animations/Reveal";
import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  intro?: React.ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
  id?: string;
}

/** Eyebrow + animated title + optional intro. One h2 per section. */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = "light",
  align = "left",
  className,
  id,
}: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <Reveal
        as="p"
        variant="fade"
        className={cn("eyebrow mb-5", dark ? "text-cyan-300" : "text-cyan-700", align === "center" && "justify-center")}
      >
        {eyebrow}
      </Reveal>
      <SplitHeading
        id={id}
        className={cn(
          "text-[clamp(2rem,4.2vw,3.5rem)] font-extrabold leading-[1.05]",
          dark ? "text-white" : "text-indigo-900",
        )}
      >
        {title}
      </SplitHeading>
      {intro && (
        <Reveal
          as="div"
          delay={0.15}
          className={cn("mt-6 text-lg leading-relaxed", dark ? "text-white/75" : "text-steel-600")}
        >
          {intro}
        </Reveal>
      )}
    </div>
  );
}
