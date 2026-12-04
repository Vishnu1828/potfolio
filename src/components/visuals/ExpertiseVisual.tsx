import type { ExpertiseId } from "@/types";
import { cn } from "@/lib/cn";

const chip = "border-2 border-line-strong bg-bg/70 px-2.5 py-1 font-mono text-[0.6875rem] text-muted";
const chipActive = "border-2 border-accent bg-accent/10 px-2.5 py-1 font-mono text-[0.6875rem] text-accent-text";

/** Component tree: one root, composed children. */
function FrontendVisual() {
  return (
    <div className="flex flex-col items-center gap-0">
      <span className={chipActive}>{"<App />"}</span>
      <span className="h-4 w-px bg-line-strong" />
      <div className="relative flex gap-3 pt-4 before:absolute before:top-0 before:right-[16%] before:left-[16%] before:h-px before:bg-line-strong">
        {["<Layout />", "<Route />", "<Store />"].map((name, i) => (
          <span key={name} className="relative flex flex-col items-center">
            <span className="absolute -top-4 h-4 w-px bg-line-strong" />
            <span className={cn(chip, "animate-soft-blink")} style={{ animationDelay: `${i * 0.5}s` }}>
              {name}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

/** A request passing through guards before it reaches a handler. */
function BackendVisual() {
  const steps = [
    ["POST", "/employees"],
    ["guard", "jwt.verify"],
    ["guard", "rbac.can('create')"],
    ["pipe", "dto.validate"],
    ["201", "Created"],
  ] as const;

  return (
    <ul className="w-full max-w-[17rem] space-y-1.5 font-mono text-[0.6875rem]">
      {steps.map(([kind, text], i) => (
        <li key={text} className="flex items-center gap-3 border-2 border-line-strong bg-bg/70 px-3 py-1.5">
          <span
            className="animate-soft-blink size-1.5 shrink-0 rounded-full bg-accent"
            style={{ animationDelay: `${i * 0.45}s` }}
          />
          <span className="w-10 shrink-0 text-accent-text">{kind}</span>
          <span className="truncate text-muted">{text}</span>
        </li>
      ))}
    </ul>
  );
}

/** A phone radiating a BLE signal to a peripheral. */
function MobileVisual() {
  return (
    <div className="flex w-full max-w-[18rem] items-center justify-between gap-4">
      <div className="flex h-24 w-14 shrink-0 flex-col items-center justify-between rounded-xl border border-line-strong bg-bg/70 py-2">
        <span className="h-1 w-5 rounded-full bg-line-strong" />
        <span className="font-mono text-[0.5625rem] text-accent-text">BLE</span>
        <span className="size-1.5 rounded-full bg-line-strong" />
      </div>

      <svg viewBox="0 0 120 60" className="h-14 flex-1 text-accent" fill="none" stroke="currentColor">
        {[0, 1, 2].map((i) => (
          <circle
            key={i}
            cx="60"
            cy="30"
            r="22"
            strokeWidth="1"
            className="animate-pulse-ring"
            style={{ animationDelay: `${i * 0.9}s` }}
          />
        ))}
        <circle cx="60" cy="30" r="3" fill="currentColor" stroke="none" />
      </svg>

      <div className="shrink-0 space-y-1.5 font-mono text-[0.625rem] text-muted">
        <p className={chip}>0x180F</p>
        <p className={chip}>0x2A19</p>
      </div>
    </div>
  );
}

/** A grid of sprites lighting up in sequence, like a scene being drawn. */
function GameVisual() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="grid grid-cols-5 gap-1.5">
        {Array.from({ length: 15 }, (_, i) => (
          <span
            key={i}
            className={cn(
              "animate-soft-blink size-7 border-2 border-line-strong",
              i % 4 === 0 ? "bg-accent/40" : "bg-fg/10",
            )}
            style={{ animationDelay: `${((i % 5) + Math.floor(i / 5)) * 0.22}s` }}
          />
        ))}
      </div>
      <p className="font-mono text-[0.6875rem] text-muted">
        scene: <span className="text-accent-text">main</span> · theme.config
      </p>
    </div>
  );
}

/** A pipeline carrying a build from commit to storage. */
function CloudVisual() {
  const stages = ["commit", "build", "test", "deploy", "R2"];
  return (
    <div className="w-full max-w-[19rem]">
      <div className="relative h-px bg-line-strong">
        <span
          className="animate-travel-x absolute -top-[3px] left-0 block size-[7px] rounded-full bg-accent"
          style={{ ["--travel" as string]: "min(18.5rem, 62vw)" }}
        />
      </div>
      <ol className="mt-3 flex justify-between font-mono text-[0.625rem] text-muted">
        {stages.map((stage) => (
          <li key={stage} className="flex flex-col items-center gap-1.5">
            <span className="-mt-[15px] size-[7px] rounded-full border border-line-strong bg-surface" />
            {stage}
          </li>
        ))}
      </ol>
    </div>
  );
}

const visuals: Record<ExpertiseId, () => React.ReactElement> = {
  frontend: FrontendVisual,
  backend: BackendVisual,
  mobile: MobileVisual,
  game: GameVisual,
  cloud: CloudVisual,
};

/** Decorative diagram for an expertise card. */
export function ExpertiseVisual({ id }: { id: ExpertiseId }) {
  const Visual = visuals[id];
  return (
    <div aria-hidden="true" className="flex h-52 items-center justify-center px-2 py-6">
      <Visual />
    </div>
  );
}
