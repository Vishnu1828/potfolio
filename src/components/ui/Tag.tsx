import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center border-2 border-line-strong bg-bg-deep/50 px-2.5 py-1 text-[0.6875rem] font-bold tracking-wide text-muted uppercase",
        className,
      )}
    >
      {children}
    </span>
  );
}
