"use client";

import { createContext, useContext, useEffect, useState } from "react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const LenisContext = createContext<Lenis | null>(null);

/** Access the Lenis instance (null when reduced motion is on or before mount). */
export function useLenis() {
  return useContext(LenisContext);
}

/**
 * Lenis smooth scrolling driven by GSAP's ticker so ScrollTrigger stays in sync.
 * Disabled entirely for prefers-reduced-motion users (native scrolling).
 * No scroll-jacking: wheel input is only eased, never snapped or hijacked.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    let instance: Lenis | null = null;
    const tick = (time: number) => instance?.raf(time * 1000);

    // Start after the browser is idle so it doesn't compete with hydration / the hero timeline.
    const start = () => {
      instance = new Lenis({ duration: 1.1, smoothWheel: true, anchors: { offset: -80 } });
      instance.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      setLenis(instance);
    };
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(start, { timeout: 1500 })
      : window.setTimeout(start, 300);

    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      gsap.ticker.remove(tick);
      instance?.destroy();
      setLenis(null);
    };
  }, []);

  // Scrubbed ScrollTriggers (parallax) measure positions once; re-measure after
  // client navigation (page height changes, layout-level footer stays mounted)
  // and after everything (images/fonts) has loaded.
  const pathname = usePathname();
  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => window.clearTimeout(id);
  }, [pathname]);
  useEffect(() => {
    const onLoad = () => ScrollTrigger.refresh();
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    return () => window.removeEventListener("load", onLoad);
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
