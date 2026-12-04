"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import dynamic from "next/dynamic";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { useInViewOnce } from "@/hooks/useInView";
import { DemoSkeleton } from "./DemoFrame";

/*
 * Every demo is its own chunk and is requested only when its tab is shown and
 * the playground is near the viewport. PixiJS in particular never loads on the
 * initial page.
 */
const demos = [
  {
    id: "api",
    label: "API request lifecycle",
    Component: dynamic(() => import("./demos/ApiLifecycle"), { ssr: false, loading: DemoSkeleton }),
  },
  {
    id: "ble",
    label: "BLE device",
    Component: dynamic(() => import("./demos/BleSimulator"), { ssr: false, loading: DemoSkeleton }),
  },
  {
    id: "architecture",
    label: "Architecture",
    Component: dynamic(() => import("./demos/ArchitectureExplorer"), { ssr: false, loading: DemoSkeleton }),
  },
  {
    id: "pixi",
    label: "PixiJS scene",
    Component: dynamic(() => import("./demos/PixiDemo"), { ssr: false, loading: DemoSkeleton }),
  },
] as const;

type DemoId = (typeof demos)[number]["id"];

export function Playground() {
  const baseId = useId();
  const [activeId, setActiveId] = useState<DemoId>("api");
  const { ref, inView } = useInViewOnce<HTMLDivElement>("300px");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const active = demos.find((demo) => demo.id === activeId) ?? demos[0];
  const ActiveDemo = active.Component;

  /** Arrow keys, Home and End move between tabs (WAI-ARIA tabs pattern). */
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const index = demos.findIndex((demo) => demo.id === activeId);
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % demos.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + demos.length) % demos.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = demos.length - 1;
    else return;

    event.preventDefault();
    const demo = demos[next];
    if (!demo) return;
    setActiveId(demo.id);
    tabRefs.current[next]?.focus();
  }

  return (
    <div ref={ref} className="border-[6px] border-accent bg-surface shadow-[14px_14px_0_0_rgba(0,0,0,0.4)]">
      <div
        role="tablist"
        aria-label="Playground demos"
        onKeyDown={onKeyDown}
        className="flex gap-1 overflow-x-auto border-b-[3px] border-accent bg-bg-deep p-2"
      >
        {demos.map((demo, index) => {
          const selected = demo.id === activeId;
          return (
            <button
              key={demo.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${demo.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(demo.id)}
              className={cn(
                "relative shrink-0 px-4 py-2 text-sm font-bold uppercase transition-colors duration-300",
                selected ? "text-on-accent" : "text-muted hover:text-fg",
              )}
            >
              {selected ? (
                <motion.span
                  layoutId={`${baseId}-pill`}
                  aria-hidden="true"
                  className="absolute inset-0 bg-accent"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              ) : null}
              <span className="relative">{demo.label}</span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${activeId}`}
        tabIndex={0}
        className="min-h-[26rem]"
      >
        {inView ? (
          <motion.div
            key={activeId}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <ActiveDemo />
          </motion.div>
        ) : (
          <DemoSkeleton />
        )}
      </div>
    </div>
  );
}
