import { Button } from "@/components/common/Button";

/**
 * During the homepage-approval phase, inner pages are not built yet. Their links
 * are kept (same URLs as the live site) and land here instead of a dead end.
 */
export default function NotFound() {
  return (
    <section className="bg-blueprint flex min-h-[80svh] items-center bg-indigo-950 pt-32 pb-20 text-white">
      <div className="container-x max-w-2xl">
        <p className="eyebrow text-cyan-300">Coming in the next phase</p>
        <h1 className="mt-6 text-[clamp(2.25rem,5vw,4rem)] font-black leading-tight">This page is being rebuilt</h1>
        <p className="mt-6 text-lg text-white/75">
          The redesigned JB Brothers website is being reviewed page by page. This page will be added after the
          homepage is approved.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href="/">Back to Home</Button>
          <Button href="/#contact" variant="outline-light">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}
