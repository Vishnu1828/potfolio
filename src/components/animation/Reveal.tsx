"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Seconds between direct children. When set, children animate one by one. */
  stagger?: number;
  delay?: number;
  /** Starting vertical offset in pixels. */
  y?: number;
}

/**
 * Scroll-triggered entrance (opacity + transform only).
 *
 * The element is server-rendered visible. It is hidden ahead of the animation
 * only when html[data-motion="on"] (see globals.css), so content is never
 * lost without JavaScript or with reduced motion.
 */
export function Reveal({ children, className, stagger, delay = 0, y = 28 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const element = ref.current;
      if (!element) return;

      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        const targets = stagger === undefined ? element : Array.from(element.children);

        gsap.set(targets, { opacity: 0, y });
        element.dataset.reveal = "ready";

        gsap.to(targets, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          delay,
          ease: "power3.out",
          stagger,
          clearProps: "transform",
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} data-reveal="pending" className={className}>
      {children}
    </div>
  );
}
