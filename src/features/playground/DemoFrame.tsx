import type { ReactNode } from "react";

interface DemoFrameProps {
  title: string;
  description: string;
  children: ReactNode;
}

/** Shared chrome for a playground demo, including the "Simulated" marker. */
export function DemoFrame({ title, description, children }: DemoFrameProps) {
  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line p-5 sm:p-6">
        <div className="max-w-xl">
          <h3 className="font-display text-lg uppercase">{title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-muted">{description}</p>
        </div>
        <span className="label-mono bg-accent px-3 py-1 text-[0.625rem] text-on-accent">
          Simulated demo
        </span>
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </div>
  );
}

export function DemoSkeleton() {
  return (
    <div role="status" className="flex min-h-[26rem] items-center justify-center p-6">
      <span className="label-mono animate-soft-blink text-muted">Loading demo…</span>
    </div>
  );
}
