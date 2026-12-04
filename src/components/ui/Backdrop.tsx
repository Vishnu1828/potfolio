import Image from "next/image";
import { cn } from "@/lib/cn";

interface BackdropProps {
  src: string;
  /** "navy" sinks the art into the page; "orange" tints it orange; "none" keeps its colours. */
  tint?: "orange" | "navy" | "none";
  /** How much of the art shows through, 0–1. */
  strength?: number;
  priority?: boolean;
  className?: string;
}

/**
 * Full-bleed background art: a game screenshot turned into a duotone with a
 * slow push-in. Decorative, so it carries no alt text.
 */
export function Backdrop({ src, tint = "navy", strength = 0.35, priority = false, className }: BackdropProps) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div className="animate-ken-burns absolute inset-0 will-change-transform">
        <Image
          src={src}
          alt=""
          fill
          priority={priority}
          sizes="100vw"
          quality={60}
          className={cn("object-cover", tint === "none" ? "" : "grayscale contrast-125")}
          style={{ opacity: strength }}
        />
      </div>
      {tint === "orange" ? (
        <>
          <div className="absolute inset-0 bg-accent mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#ff8a4c]/30 via-transparent to-accent/40" />
        </>
      ) : tint === "none" ? (
        <div className="absolute inset-0 bg-gradient-to-b from-bg/70 via-bg/55 to-bg/90" />
      ) : (
        <>
          <div className="absolute inset-0 bg-[#1f4f86] mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-b from-bg/40 via-bg/20 to-bg/80" />
        </>
      )}
    </div>
  );
}
