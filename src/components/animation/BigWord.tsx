"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

interface BigWordProps {
  children: string;
  className?: string;
  /** Element to render; the giant word is a heading where it names a section. */
  as?: "p" | "h2";
  id?: string;
}

/**
 * A word set as wide as the page with a hand-drawn orange scribble under it.
 * On scroll the word drifts sideways and the scribble draws itself in.
 */
export function BigWord({ children, className, as: Tag = "p", id }: BigWordProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        const word = root.querySelector("[data-word]");
        const paths = root.querySelectorAll("[data-scribble] path");
        const scribble = root.querySelector<HTMLElement>("[data-scribble]");

        gsap.fromTo(
          word,
          { xPercent: -4 },
          {
            xPercent: 3,
            ease: "none",
            scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 0.6 },
          },
        );

        gsap.set(paths, { strokeDashoffset: 1 });
        if (scribble) scribble.dataset.scribble = "ready";
        gsap.to(paths, {
          strokeDashoffset: 0,
          duration: 0.9,
          stagger: 0.18,
          ease: "power2.out",
          scrollTrigger: { trigger: root, start: "top 80%", once: true },
        });
      });
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className={cn("relative overflow-hidden", className)}>
      <Tag
        id={id}
        data-word
        className="font-display text-[clamp(3.5rem,15.5vw,15rem)] leading-[0.86] tracking-[-0.04em] whitespace-nowrap text-fg uppercase text-hard-shadow"
      >
        {children}
      </Tag>
      <svg
        data-scribble="pending"
        aria-hidden="true"
        viewBox="0 0 1000 44"
        preserveAspectRatio="none"
        className="-mt-1 block h-[clamp(14px,2.4vw,34px)] w-full"
        fill="none"
        stroke="var(--accent)"
        strokeLinecap="round"
      >
        <path pathLength={1} strokeDasharray="1" strokeWidth="7" d="M6 14 C 220 6, 520 8, 994 12" />
        <path pathLength={1} strokeDasharray="1" strokeWidth="9" d="M104 26 C 380 20, 640 22, 860 25" />
        <path pathLength={1} strokeDasharray="1" strokeWidth="6" d="M300 37 C 420 34, 520 34, 600 36" />
      </svg>
    </div>
  );
}
