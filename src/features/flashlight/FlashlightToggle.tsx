"use client";

import { useSyncExternalStore } from "react";
import { Flashlight, FlashlightOff } from "lucide-react";
import { cn } from "@/lib/cn";
import { getServerSnapshot, getSnapshot, subscribe, toggleFlashlight } from "./store";

interface FlashlightToggleProps {
  className?: string;
}

/**
 * Torch switch for the navbar. On wide screens it carries a text label so its
 * purpose is obvious; when the torch is on it becomes a bright "Lights on"
 * button. The label is always available to assistive technology.
 */
export function FlashlightToggle({ className }: FlashlightToggleProps) {
  const { on } = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const Icon = on ? FlashlightOff : Flashlight;
  const label = on ? "Lights on" : "Torch";

  return (
    <button
      type="button"
      aria-pressed={on}
      title={on ? "Turn the lights back on (Esc)" : "Torch: explore the page in the dark (L)"}
      onClick={(event) => toggleFlashlight({ x: event.clientX, y: event.clientY })}
      className={cn(
        "group h-10 items-center justify-center gap-2 border-[3px] px-3 font-display text-sm uppercase transition-colors duration-300",
        on
          ? "border-fg bg-fg text-bg-deep"
          : "border-bg-deep bg-bg-deep text-fg hover:border-fg",
        className,
      )}
    >
      <Icon className="size-4" aria-hidden="true" />
      <span className="sr-only xl:not-sr-only">{label}</span>
      <kbd
        aria-hidden="true"
        className={cn(
          "hidden rounded border px-1.5 font-mono text-[0.625rem] xl:inline",
          on ? "border-bg-deep/40" : "border-fg/40",
        )}
      >
        {on ? "Esc" : "L"}
      </kbd>
    </button>
  );
}
