"use client";

import type { PointerEvent, ReactNode } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * On-screen driving pad for touch screens. Each button holds its key down
 * for as long as it is pressed, by sending the same keyboard events the
 * world already listens to.
 */
function send(type: "keydown" | "keyup", code: string) {
  window.dispatchEvent(new KeyboardEvent(type, { code, key: code, bubbles: true }));
}

function PadButton({ code, label, children, className }: { code: string; label: string; children: ReactNode; className?: string }) {
  function press(event: PointerEvent<HTMLButtonElement>) {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    send("keydown", code);
  }
  function release() {
    send("keyup", code);
  }
  return (
    <button
      type="button"
      aria-label={label}
      data-sound="off"
      onPointerDown={press}
      onPointerUp={release}
      onPointerCancel={release}
      onLostPointerCapture={release}
      onContextMenu={(event) => event.preventDefault()}
      className={cn(
        "flex size-16 touch-none items-center justify-center border-[3px] border-bg-deep bg-fg/90 text-bg-deep shadow-[0_5px_0_0_rgba(0,0,0,0.4)] select-none active:translate-y-1 active:bg-accent active:shadow-none",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function TouchControls() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20 flex items-end justify-between px-4">
      <div className="pointer-events-auto flex gap-3">
        <PadButton code="ArrowLeft" label="Steer left">
          <ArrowLeft className="size-7" aria-hidden="true" />
        </PadButton>
        <PadButton code="ArrowRight" label="Steer right">
          <ArrowRight className="size-7" aria-hidden="true" />
        </PadButton>
      </div>
      <div className="pointer-events-auto flex flex-col gap-3">
        <PadButton code="ArrowUp" label="Accelerate" className="bg-accent text-on-accent">
          <ArrowUp className="size-7" aria-hidden="true" />
        </PadButton>
        <PadButton code="ArrowDown" label="Brake and reverse">
          <ArrowDown className="size-7" aria-hidden="true" />
        </PadButton>
      </div>
    </div>
  );
}
