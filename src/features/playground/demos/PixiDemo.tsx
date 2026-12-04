"use client";

import { useEffect, useRef, useState } from "react";
import type { Application, Graphics } from "pixi.js";
import { prefersReducedMotion } from "@/lib/device";
import { DemoFrame } from "../DemoFrame";

const ROWS = 9;
const MAX_COLS = 40;

interface Ripple {
  x: number;
  y: number;
  age: number;
}

function cssColour(name: string, fallback: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

/**
 * A small PixiJS scene: a grid of sprites driven by one ticker. Moving the
 * pointer lifts nearby tiles; clicking sends a ripple through the grid.
 * PixiJS is imported here, inside the effect, so it is fetched only when this
 * demo is opened.
 */
export default function PixiDemo() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let cancelled = false;
    let app: Application | null = null;
    let cleanup = () => {};

    async function start(target: HTMLDivElement) {
      const { Application, Graphics } = await import("pixi.js");
      const instance = new Application();
      await instance.init({
        resizeTo: target,
        backgroundAlpha: 0,
        antialias: true,
        resolution: Math.min(window.devicePixelRatio || 1, 2),
        autoDensity: true,
      });

      if (cancelled) {
        instance.destroy(true, { children: true });
        return;
      }

      app = instance;
      instance.canvas.setAttribute("aria-hidden", "true");
      target.appendChild(instance.canvas);

      const reduced = prefersReducedMotion();
      const tiles: Graphics[] = [];
      const ripples: Ripple[] = [];
      const pointer = { x: -9999, y: -9999 };
      let elapsed = 0;

      function build() {
        for (const tile of tiles) tile.destroy();
        tiles.length = 0;

        const base = cssColour("--fg", "#f5f5f5");
        const accent = cssColour("--accent", "#ff6123");
        // Rows are fixed; columns follow the available width.
        const cell = instance.screen.height / ROWS;
        const COLS = Math.max(1, Math.min(MAX_COLS, Math.floor(instance.screen.width / cell)));
        const size = cell * 0.62;
        const offsetX = (instance.screen.width - cell * COLS) / 2 + cell / 2;
        const offsetY = (instance.screen.height - cell * ROWS) / 2 + cell / 2;

        for (let row = 0; row < ROWS; row += 1) {
          for (let col = 0; col < COLS; col += 1) {
            const isAccent = (col * 7 + row * 3) % 11 === 0;
            const tile = new Graphics()
              .roundRect(-size / 2, -size / 2, size, size, size * 0.24)
              .fill({ color: isAccent ? accent : base });
            tile.position.set(offsetX + col * cell, offsetY + row * cell);
            tile.alpha = isAccent ? 0.85 : 0.14;
            tile.label = isAccent ? "accent" : "base";
            instance.stage.addChild(tile);
            tiles.push(tile);
          }
        }
      }

      build();

      instance.ticker.add((ticker) => {
        elapsed += ticker.deltaMS / 1000;
        for (const ripple of ripples) ripple.age += ticker.deltaMS / 1000;
        while (ripples[0] && ripples[0].age > 2.2) ripples.shift();

        for (const tile of tiles) {
          const idle = reduced ? 0 : Math.sin(elapsed * 1.4 + tile.x * 0.012 + tile.y * 0.02) * 0.05;

          const dx = tile.x - pointer.x;
          const dy = tile.y - pointer.y;
          const hover = Math.max(0, 1 - Math.hypot(dx, dy) / 130);

          let wave = 0;
          for (const ripple of ripples) {
            const distance = Math.hypot(tile.x - ripple.x, tile.y - ripple.y);
            const front = ripple.age * 420;
            wave += Math.max(0, 1 - Math.abs(distance - front) / 70) * (1 - ripple.age / 2.2);
          }

          const target = 1 + idle + hover * 0.45 + wave * 0.6;
          tile.scale.set(tile.scale.x + (target - tile.scale.x) * 0.18);
          tile.rotation = (hover + wave) * 0.35;
          const baseAlpha = tile.label === "accent" ? 0.85 : 0.14;
          tile.alpha = Math.min(1, baseAlpha + hover * 0.5 + wave * 0.6);
        }
      });

      function toLocal(event: PointerEvent) {
        const rect = instance.canvas.getBoundingClientRect();
        return { x: event.clientX - rect.left, y: event.clientY - rect.top };
      }
      function onMove(event: PointerEvent) {
        Object.assign(pointer, toLocal(event));
      }
      function onLeave() {
        pointer.x = -9999;
        pointer.y = -9999;
      }
      function onDown(event: PointerEvent) {
        ripples.push({ ...toLocal(event), age: 0 });
      }

      target.addEventListener("pointermove", onMove);
      target.addEventListener("pointerleave", onLeave);
      target.addEventListener("pointerdown", onDown);

      // Rebuild on resize and theme change so layout and colours stay correct.
      const resizeObserver = new ResizeObserver(() => {
        instance.resize();
        build();
      });
      resizeObserver.observe(target);
      const themeObserver = new MutationObserver(build);
      themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

      // Stop the ticker while the scene is off screen.
      const visibility = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) instance.ticker.start();
        else instance.ticker.stop();
      });
      visibility.observe(target);

      cleanup = () => {
        target.removeEventListener("pointermove", onMove);
        target.removeEventListener("pointerleave", onLeave);
        target.removeEventListener("pointerdown", onDown);
        resizeObserver.disconnect();
        themeObserver.disconnect();
        visibility.disconnect();
      };
    }

    start(host).catch(() => {
      if (!cancelled) setFailed(true);
    });

    return () => {
      cancelled = true;
      cleanup();
      app?.destroy(true, { children: true });
      app = null;
    };
  }, []);

  return (
    <DemoFrame
      title="PixiJS scene"
      description="A WebGL scene: a grid of sprites updated by a single ticker. Move the pointer across it, then click or tap to send a ripple."
    >
      <div
        ref={hostRef}
        className="relative h-72 w-full touch-pan-y overflow-hidden rounded-xl border border-line bg-bg sm:h-80 [&>canvas]:absolute [&>canvas]:inset-0"
      >
        {failed ? (
          <p role="alert" className="absolute inset-0 flex items-center justify-center p-6 text-center text-sm text-muted">
            This scene needs WebGL, which is not available in this browser.
          </p>
        ) : null}
      </div>
    </DemoFrame>
  );
}
