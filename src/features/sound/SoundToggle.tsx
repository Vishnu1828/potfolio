"use client";

import { useSyncExternalStore } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/cn";
import { isMuted, isMutedOnServer, setMuted, subscribeSound } from "./sound";

export function SoundToggle({ className }: { className?: string }) {
  const muted = useSyncExternalStore(subscribeSound, isMuted, isMutedOnServer);
  const Icon = muted ? VolumeX : Volume2;

  return (
    <button
      type="button"
      data-sound="off"
      aria-pressed={!muted}
      aria-label={muted ? "Turn sound on" : "Turn sound off"}
      title={muted ? "Sound off" : "Sound on"}
      onClick={() => setMuted(!muted)}
      className={cn(
        "inline-flex size-10 items-center justify-center border-[3px] border-bg-deep bg-bg-deep text-fg transition-colors hover:border-fg",
        muted && "text-muted",
        className,
      )}
    >
      <Icon className="size-4" aria-hidden="true" />
    </button>
  );
}
