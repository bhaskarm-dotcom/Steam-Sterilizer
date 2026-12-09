/**
 * Server-rendered character split for display headings, animated by CSS
 * (`.hero-char` in globals.css) so titles animate on first paint without JS.
 * Screen readers get the plain text; the animated letters are aria-hidden.
 */
interface SplitCharsProps {
  text: string;
  /** Index of the first character — continue the stagger across several spans */
  offset?: number;
  className?: string;
  /** Delay before the first character, in seconds (default 0.3) */
  delay?: number;
}

export function SplitChars({ text, offset = 0, className, delay }: SplitCharsProps) {
  const words = text.split(" ");
  let i = offset;
  return (
    <span className={className} style={delay !== undefined ? ({ "--base": `${delay}s` } as React.CSSProperties) : undefined}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <span key={`${word}-${w}`}>
            <span className="hero-word">
              {[...word].map((ch, c) => (
                <span key={c} className="hero-char" style={{ "--i": i++ } as React.CSSProperties}>
                  {ch}
                </span>
              ))}
            </span>
            {w < words.length - 1 && " "}
          </span>
        ))}
      </span>
    </span>
  );
}
