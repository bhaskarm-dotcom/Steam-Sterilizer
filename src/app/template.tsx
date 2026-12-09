"use client";

import { useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";

/**
 * Page transition: re-mounts on every navigation (App Router template).
 * Skipped on the very first page load — that page already has its own CSS
 * entrance and must paint immediately for LCP.
 */
let hasNavigated = false;

export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const animate = hasNavigated && !reduce;

  useEffect(() => {
    hasNavigated = true;
  }, []);

  return (
    <motion.div
      initial={animate ? { opacity: 0, y: 24 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
