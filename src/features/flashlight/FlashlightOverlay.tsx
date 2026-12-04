"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { getServerSnapshot, getSnapshot, setFlashlight, subscribe, toggleFlashlight } from "./store";

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
}

/**
 * Flashlight mode: the page goes dark and a beam follows the pointer, showing
 * the content underneath plus a blueprint grid that is only visible in the
 * light. Opt-in, toggled from the navbar or with the L key; Escape exits.
 *
 * - The overlay never intercepts input (pointer-events: none) and sits below
 *   the navbar, so the way out is always lit.
 * - The beam also jumps to whatever receives keyboard focus, so the page stays
 *   usable without a mouse.
 * - Position is written straight to CSS variables inside one rAF per frame;
 *   React does not re-render while the beam moves.
 */
export function FlashlightOverlay() {
  const { on, origin } = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const overlayRef = useRef<HTMLDivElement>(null);

  // Global shortcut: L toggles, Escape turns the lights back on.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey || isTypingTarget(event.target)) return;
      if (event.key === "l" || event.key === "L") toggleFlashlight();
      else if (event.key === "Escape") setFlashlight(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!on || !overlay) return;

    let frame = 0;
    let x = origin?.x ?? window.innerWidth / 2;
    let y = origin?.y ?? window.innerHeight / 2;

    function paint() {
      frame = 0;
      overlay?.style.setProperty("--beam-x", `${x}px`);
      overlay?.style.setProperty("--beam-y", `${y}px`);
    }
    function moveTo(nextX: number, nextY: number) {
      x = nextX;
      y = nextY;
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function onPointerMove(event: PointerEvent) {
      moveTo(event.clientX, event.clientY);
    }
    function onFocusIn(event: FocusEvent) {
      if (!(event.target instanceof HTMLElement) || !event.target.matches(":focus-visible")) return;
      const rect = event.target.getBoundingClientRect();
      moveTo(rect.left + rect.width / 2, rect.top + rect.height / 2);
    }

    paint();
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerMove, { passive: true });
    document.addEventListener("focusin", onFocusIn);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerMove);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [on, origin]);

  return (
    <>
      <div ref={overlayRef} aria-hidden="true" data-on={on} className="flashlight" />
      <p role="status" className="sr-only">
        {on ? "Flashlight mode on. Press Escape to turn the lights back on." : ""}
      </p>
      {/* Always-lit control so nobody is left in the dark without a way out. */}
      {on ? (
        <div className="fixed inset-x-0 bottom-6 z-[45] flex justify-center px-4">
          <div className="flex items-center gap-4 border-[4px] border-accent bg-bg-deep py-2.5 pr-2.5 pl-5 shadow-[8px_8px_0_0_var(--accent)]">
            <p className="text-sm">
              <span className="font-semibold text-accent-text">Torch is on.</span>{" "}
              <span className="text-muted">Move your mouse to look around.</span>
            </p>
            <button
              type="button"
              onClick={() => setFlashlight(false)}
              className="inline-flex h-11 shrink-0 items-center gap-2 bg-accent px-4 font-display text-sm text-on-accent uppercase transition-transform hover:-translate-y-0.5 active:translate-y-0.5"
            >
              Turn lights on
              <kbd className="border-2 border-on-accent/40 px-1.5 text-xs">Esc</kbd>
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
