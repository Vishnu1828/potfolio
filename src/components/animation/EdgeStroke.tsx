"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { EDGE_HEIGHT, edgePoints, type EdgeShape } from "@/components/ui/edges";

/**
 * The thick orange line along a section's cut top edge. It wipes in from left
 * to right as the edge scrolls into view. Without motion it is simply drawn.
 */
export function EdgeStroke({ shape }: { shape: EdgeShape }) {
  const ref = useRef<SVGSVGElement>(null);
  const points = edgePoints[shape].map(([x, y]) => `${x},${y}`).join(" ");

  useGSAP(
    () => {
      const svg = ref.current;
      if (!svg) return;
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        gsap.set(svg, { clipPath: "inset(0 100% 0 0)" });
        svg.dataset.edgeStroke = "ready";
        gsap.to(svg, {
          clipPath: "inset(0 0% 0 0)",
          duration: 1.1,
          ease: "power3.inOut",
          scrollTrigger: { trigger: svg, start: "top 92%", once: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <svg
      ref={ref}
      data-edge-stroke="pending"
      aria-hidden="true"
      viewBox={`0 0 100 ${EDGE_HEIGHT}`}
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 top-0 z-10 w-full overflow-visible"
      style={{ height: EDGE_HEIGHT }}
    >
      <polyline
        points={points}
        fill="none"
        stroke="var(--accent)"
        strokeWidth="9"
        strokeLinejoin="miter"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
