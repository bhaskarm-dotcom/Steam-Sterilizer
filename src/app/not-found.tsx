import { Button } from "@/components/common/Button";

export default function NotFound() {
  return (
    <section className="bg-blueprint flex min-h-[80svh] items-center bg-indigo-950 pt-32 pb-20 text-white">
      <div className="container-x max-w-2xl">
        <p className="eyebrow text-cyan-300">Error 404</p>
        <h1 className="mt-6 text-[clamp(2.25rem,5vw,4rem)] font-black leading-tight">Page not found</h1>
        <p className="mt-6 text-lg text-white/75">
          The page you are looking for doesn&apos;t exist or has moved. Browse our products or get in touch.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href="/products/">View Products</Button>
          <Button href="/contact/" variant="outline-light">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}
