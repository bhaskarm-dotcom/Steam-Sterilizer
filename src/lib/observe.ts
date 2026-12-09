/**
 * One shared IntersectionObserver per rootMargin for "play once when it scrolls
 * into view" animations. Unlike a ScrollTrigger per element, observers never
 * force synchronous layout, which keeps mobile Total Blocking Time low.
 * ScrollTrigger is reserved for scrubbed (scroll-linked) effects.
 */
type Callback = (entry: IntersectionObserverEntry) => void;

const observers = new Map<string, { io: IntersectionObserver; callbacks: Map<Element, Callback> }>();

/** "Reveal when the element's top passes 85% of the viewport height." */
export const REVEAL_MARGIN = "0px 0px -15% 0px";

export function observeOnce(el: Element, callback: Callback, rootMargin = REVEAL_MARGIN) {
  let entry = observers.get(rootMargin);
  if (!entry) {
    const callbacks = new Map<Element, Callback>();
    const io = new IntersectionObserver(
      (items) => {
        for (const item of items) {
          if (!item.isIntersecting) continue;
          const cb = callbacks.get(item.target);
          callbacks.delete(item.target);
          io.unobserve(item.target);
          cb?.(item);
        }
      },
      { rootMargin },
    );
    entry = { io, callbacks };
    observers.set(rootMargin, entry);
  }
  entry.callbacks.set(el, callback);
  entry.io.observe(el);
  const current = entry;
  return () => {
    current.callbacks.delete(el);
    current.io.unobserve(el);
  };
}

/**
 * Observe many elements and receive the ones that enter together as a batch,
 * so they can be staggered as a group (replacement for ScrollTrigger.batch).
 */
export function observeBatch(els: Element[], onBatch: (batch: Element[]) => void, rootMargin = "0px 0px -10% 0px") {
  const io = new IntersectionObserver(
    (items) => {
      const batch = items.filter((i) => i.isIntersecting).map((i) => i.target);
      batch.forEach((t) => io.unobserve(t));
      if (batch.length) onBatch(batch);
    },
    { rootMargin },
  );
  els.forEach((el) => io.observe(el));
  return () => io.disconnect();
}
