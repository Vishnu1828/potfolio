"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Gamepad2, Square } from "lucide-react";
import { isLowPowerDevice, prefersReducedMotion } from "@/lib/device";
import { cn } from "@/lib/cn";
import { playStart } from "@/features/sound/sound";
import { TouchControls } from "./TouchControls";

const World = dynamic(() => import("./World"), { ssr: false });

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/** ?world=1–4 renders a fixed camera view; used to make the still images. */
function readStillView(): number | null {
  const value = Number(new URLSearchParams(window.location.search).get("world"));
  return Number.isInteger(value) && value >= 1 && value <= 4 ? value : null;
}

/**
 * The hero's background world.
 *
 * A still render shows immediately (and is all that low-power devices and
 * reduced-motion visitors get). On capable devices the live 3D world loads
 * once the browser is idle and fades in over it. The car drives itself until
 * the visitor takes the wheel: keyboard on desktop, an on-screen pad on touch.
 */
export function HeroWorld({ className }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(true);
  const [driving, setDriving] = useState(false);
  // Read once on the client; it only matters after `enabled` turns on.
  const [view] = useState<number | null>(() => (typeof window === "undefined" ? null : readStillView()));
  const [touch, setTouch] = useState(false);
  const [wide, setWide] = useState(true);

  useEffect(() => {
    if (view !== null) {
      const id = setTimeout(() => setEnabled(true), 0);
      return () => clearTimeout(id);
    }
    if (prefersReducedMotion() || isLowPowerDevice() || !supportsWebGL()) return;

    const enable = () => {
      setTouch(window.matchMedia("(pointer: coarse)").matches);
      setWide(window.matchMedia("(min-width: 1024px)").matches);
      setEnabled(true);
    };
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(enable, { timeout: 2500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(enable, 600);
    return () => clearTimeout(id);
  }, [view]);

  useEffect(() => {
    if (!enabled) return;
    const id = setTimeout(() => setReady(true), 400);
    return () => clearTimeout(id);
  }, [enabled]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.some((entry) => entry.isIntersecting);
      setActive(visible);
      if (!visible) setDriving(false);
    });
    observer.observe(host);
    return () => observer.disconnect();
  }, []);

  const stopDriving = useCallback(() => setDriving(false), []);
  const startDriving = useCallback(() => {
    setDriving(true);
    playStart();
  }, []);

  return (
    <div ref={hostRef} className={cn("relative overflow-hidden", className)}>
      <Image
        src="/images/world/hero.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className={cn("object-cover transition-opacity duration-700", ready && "opacity-0")}
      />

      {enabled ? (
        <div
          className={cn("absolute inset-0 transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")}
          onPointerDown={(event) => {
            // Mouse users can click the world to drive; on touch a tap is a scroll.
            if (event.pointerType === "mouse" && !driving && view === null) startDriving();
          }}
        >
          <World
            driving={driving}
            onExit={stopDriving}
            active={active}
            view={view}
            shift={wide ? 5.5 : 0}
            quality={touch || !wide ? "low" : "high"}
          />
        </div>
      ) : null}

      {enabled && view === null ? (
        <div
          data-hero-ui
          className={cn(
            "absolute z-20 flex",
            driving && touch ? "inset-x-3 top-3 justify-end" : "right-4 bottom-4 justify-end sm:right-8 lg:right-12 lg:bottom-28",
          )}
        >
          {driving ? (
            <div className="flex items-center gap-4 border-[4px] border-accent bg-bg-deep/95 py-2 pr-2 pl-4 shadow-[8px_8px_0_0_var(--accent)]">
              <p className={cn("text-sm font-bold", touch && "sr-only")}>
                <span className="text-accent-text">Driving.</span>{" "}
                <span className="text-muted">
                  <kbd className="font-display text-fg">WASD</kbd> or arrows · <kbd className="font-display text-fg">Space</kbd> brake
                </span>
              </p>
              <button
                type="button"
                onClick={stopDriving}
                className="inline-flex h-10 items-center gap-2 bg-accent px-3 font-display text-sm text-on-accent uppercase"
              >
                <Square className="size-3.5 fill-current" aria-hidden="true" />
                Park <kbd className="border-2 border-on-accent/40 px-1 text-[0.625rem]">Esc</kbd>
              </button>
            </div>
          ) : (
            <button
              type="button"
              data-sound="off"
              onClick={startDriving}
              className="animate-button-pulse group inline-flex h-14 items-center gap-3 bg-accent px-6 font-display text-base text-on-accent uppercase transition-transform hover:-translate-y-0.5"
            >
              <Gamepad2 className="size-5" aria-hidden="true" />
              Take the wheel
            </button>
          )}
        </div>
      ) : null}

      {enabled && driving && touch ? <TouchControls /> : null}
    </div>
  );
}
