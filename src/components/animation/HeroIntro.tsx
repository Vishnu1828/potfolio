import type { ReactNode } from "react";

/**
 * Wrapper for above-the-fold entrances.
 *
 * Children marked [data-hero-line] slide up out of their masks and children
 * marked [data-hero-fade] fade in. This one entrance is driven by CSS
 * (see globals.css) rather than GSAP on purpose: it starts with the first
 * paint instead of waiting for JavaScript, which keeps the largest contentful
 * paint fast on slow devices. Order is set with the --i custom property.
 */
export function HeroIntro({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={className}>{children}</div>;
}

/** Inline style that sets an element's position in the entrance sequence. */
export function heroOrder(index: number): React.CSSProperties {
  return { ["--i" as string]: index };
}
