"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

/**
 * Timeline rail. The accent line fills as the visitor scrolls through the
 * entries. With reduced motion the static rail is shown on its own.
 */
export function TimelineProgress({ children, className }: { children: ReactNode; className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        gsap.fromTo(
          fillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: rootRef.current, start: "top 70%", end: "bottom 60%", scrub: 0.6 },
          },
        );
      });
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <span aria-hidden="true" className="absolute top-3 bottom-0 left-[8px] w-[3px] bg-line-strong">
        <span
          ref={fillRef}
          style={{ transform: "scaleY(0)" }}
          className="absolute inset-0 block origin-top bg-accent motion-reduce:hidden"
        />
      </span>
      {children}
    </div>
  );
}
