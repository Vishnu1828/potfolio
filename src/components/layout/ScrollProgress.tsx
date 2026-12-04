"use client";

import { useEffect, useRef } from "react";

/**
 * Thin progress line under the navbar, like a level bar in a game HUD.
 * Updates a transform directly inside one animation frame per scroll event;
 * React never re-renders for it.
 */
export function ScrollProgress() {
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;

    function paint() {
      frame = 0;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
    }
    function request() {
      if (!frame) frame = requestAnimationFrame(paint);
    }

    paint();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  return (
    <span aria-hidden="true" className="absolute inset-x-0 -bottom-1 block h-1">
      <span ref={barRef} className="block h-full origin-left bg-fg" style={{ transform: "scaleX(0)" }} />
    </span>
  );
}
