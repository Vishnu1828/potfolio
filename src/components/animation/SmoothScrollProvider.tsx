"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { isCoarsePointer, isLowPowerDevice, prefersReducedMotion } from "@/lib/device";

interface SmoothScrollApi {
  /** Scroll to a section id on the current page ("home" scrolls to the top). */
  scrollToSection: (id: string) => void;
  /** Pause or resume page scrolling, e.g. while a full-screen menu is open. */
  setScrollLocked: (locked: boolean) => void;
}

const SmoothScrollContext = createContext<SmoothScrollApi>({
  scrollToSection: () => {},
  setScrollLocked: () => {},
});

export function useSmoothScroll(): SmoothScrollApi {
  return useContext(SmoothScrollContext);
}

/**
 * Optional smooth scrolling.
 *
 * Lenis is created only for fine pointers on capable devices without a
 * reduced-motion preference; everyone else keeps native scrolling. When active,
 * Lenis is driven by GSAP's ticker and reports to ScrollTrigger, so the two
 * share one clock and one scroll position.
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion() || isCoarsePointer() || isLowPowerDevice()) return;

    const lenis = new Lenis({ autoRaf: false, lerp: 0.11 });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const target = id === "home" ? null : document.getElementById(id);
    const lenis = lenisRef.current;

    if (lenis) {
      lenis.scrollTo(target ?? 0, { duration: 1.1 });
    } else {
      const behavior: ScrollBehavior = prefersReducedMotion() ? "auto" : "smooth";
      if (target) target.scrollIntoView({ behavior, block: "start" });
      else window.scrollTo({ top: 0, behavior });
    }

    window.history.replaceState(null, "", id === "home" ? window.location.pathname : `#${id}`);
  }, []);

  const setScrollLocked = useCallback((locked: boolean) => {
    document.documentElement.style.overflow = locked ? "hidden" : "";
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (locked) lenis.stop();
    else lenis.start();
  }, []);

  const api = useMemo(() => ({ scrollToSection, setScrollLocked }), [scrollToSection, setScrollLocked]);

  return <SmoothScrollContext.Provider value={api}>{children}</SmoothScrollContext.Provider>;
}
