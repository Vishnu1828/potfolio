"use client";

import { useEffect } from "react";
import { playBlip, playHover, playTick } from "./sound";

const CLICKABLE = "a, button, [role='tab'], label, summary";

/** How recently the mouse must have moved for a hover to count. */
const MOVE_WINDOW_MS = 120;

/**
 * Game-style interface sounds, from one set of delegated listeners:
 * - press: a blip for buttons and tabs, a tick for links;
 * - hover: a quiet tick on items marked data-hover-sound (the skills list)
 *   and on the main header's links and buttons, only when the mouse itself
 *   moved. Content scrolling under a still
 *   pointer also fires hover events; those stay silent.
 * Anything inside data-sound="off" stays silent. Browsers keep audio locked
 * until the first click or key press, so hover sounds begin after that.
 */
export function SoundEffects() {
  useEffect(() => {
    let lastHovered: Element | null = null;
    let lastHoverAt = 0;
    let lastMoveAt = 0;
    let lastX = -1;
    let lastY = -1;

    function onPointerMove(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      if (event.clientX === lastX && event.clientY === lastY) return;
      lastX = event.clientX;
      lastY = event.clientY;
      lastMoveAt = performance.now();
    }

    function onPointerDown(event: PointerEvent) {
      if (event.button !== 0) return;
      const target = (event.target as Element | null)?.closest<HTMLElement>(CLICKABLE);
      if (!target || target.closest("[data-sound='off']")) return;
      const choice = target.closest<HTMLElement>("[data-sound]")?.dataset.sound;
      if (choice === "tick" || (choice !== "blip" && target.tagName === "A")) playTick();
      else playBlip();
    }

    function onPointerOver(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      const element = event.target as Element | null;
      // Skills list items, and every link or button in the main header.
      const target =
        element?.closest("[data-hover-sound]") ?? element?.closest("header a, header button") ?? null;
      if (target === lastHovered) return;
      lastHovered = target;
      if (!target) return;
      const now = performance.now();
      if (now - lastMoveAt > MOVE_WINDOW_MS) return; // page scrolled, mouse did not move
      if (now - lastHoverAt < 45) return;
      lastHoverAt = now;
      playHover();
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Enter" && event.key !== " ") return;
      const target = event.target as HTMLElement | null;
      if (!target?.matches("a, button, [role='tab']") || target.closest("[data-sound='off']")) return;
      if (target.tagName === "A") playTick();
      else playBlip();
    }

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("pointerover", onPointerOver);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return null;
}
