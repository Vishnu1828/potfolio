"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { DemoFrame } from "../DemoFrame";

interface ArchNode {
  id: string;
  name: string;
  tech: string;
  role: string;
  talksTo: string[];
}

const tiers: Array<{ label: string; nodes: ArchNode[] }> = [
  {
    label: "Clients",
    nodes: [
      {
        id: "web",
        name: "Web app",
        tech: "React · Next.js",
        role: "Renders the interface, holds UI state and calls the API with the user's access token.",
        talksTo: ["api"],
      },
      {
        id: "mobile",
        name: "Mobile app",
        tech: "React Native",
        role: "Shares the same API as the web app and additionally talks to nearby devices over Bluetooth Low Energy.",
        talksTo: ["api", "device"],
      },
    ],
  },
  {
    label: "API",
    nodes: [
      {
        id: "api",
        name: "REST API",
        tech: "NestJS · Node.js",
        role: "Modular controllers and services. Every request passes authentication, access control and DTO validation first.",
        talksTo: ["auth", "db", "storage"],
      },
      {
        id: "auth",
        name: "Auth and access",
        tech: "JWT · RBAC",
        role: "Verifies tokens and checks the caller's role against the permission the endpoint requires.",
        talksTo: ["db"],
      },
    ],
  },
  {
    label: "Data and devices",
    nodes: [
      {
        id: "db",
        name: "Database",
        tech: "PostgreSQL",
        role: "Relational storage with a tenant-scoped schema, so each organisation's records stay separate.",
        talksTo: [],
      },
      {
        id: "storage",
        name: "Object storage",
        tech: "Cloudflare R2",
        role: "Serves large static assets, such as game art, outside the application bundle.",
        talksTo: [],
      },
      {
        id: "device",
        name: "IoT device",
        tech: "BLE · GATT",
        role: "Exposes services and characteristics the mobile app reads, writes and subscribes to.",
        talksTo: [],
      },
    ],
  },
];

const allNodes = tiers.flatMap((tier) => tier.nodes);

export default function ArchitectureExplorer() {
  const [selectedId, setSelectedId] = useState("api");
  const selected = allNodes.find((node) => node.id === selectedId) ?? allNodes[0]!;
  const connected = new Set(selected.talksTo);
  const callers = allNodes.filter((node) => node.talksTo.includes(selected.id));

  return (
    <DemoFrame
      title="Frontend-to-backend architecture"
      description="A generic full-stack system of the kind I work on. Select a part to see what it does and what it talks to."
    >
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-3">
          {tiers.map((tier) => (
            <div key={tier.label} className="rounded-xl border border-line bg-bg/50 p-3">
              <p className="label-mono mb-3 text-[0.625rem] text-muted">{tier.label}</p>
              <div className="grid gap-2 sm:grid-cols-3">
                {tier.nodes.map((node) => {
                  const isSelected = node.id === selected.id;
                  const isLinked = connected.has(node.id) || callers.some((caller) => caller.id === node.id);
                  return (
                    <button
                      key={node.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedId(node.id)}
                      className={cn(
                        "rounded-lg border p-3 text-left transition-[border-color,background-color,opacity] duration-300",
                        isSelected
                          ? "border-accent bg-accent/10"
                          : isLinked
                            ? "border-line-strong bg-surface"
                            : "border-line bg-surface opacity-55 hover:opacity-100",
                      )}
                    >
                      <span className="block font-display text-sm font-medium">{node.name}</span>
                      <span className="mt-0.5 block font-mono text-[0.625rem] text-muted">{node.tech}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div aria-live="polite" className="rounded-xl border border-line bg-bg p-5">
          <p className="label-mono text-[0.625rem] text-accent-text">{selected.tech}</p>
          <p className="mt-2 font-display text-xl font-medium">{selected.name}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{selected.role}</p>

          <dl className="mt-5 space-y-3 border-t border-line pt-4 text-sm">
            <div>
              <dt className="label-mono text-[0.625rem] text-muted">Calls</dt>
              <dd className="mt-1">
                {selected.talksTo.length
                  ? selected.talksTo.map((id) => allNodes.find((node) => node.id === id)?.name).join(", ")
                  : "Nothing downstream"}
              </dd>
            </div>
            <div>
              <dt className="label-mono text-[0.625rem] text-muted">Called by</dt>
              <dd className="mt-1">{callers.length ? callers.map((node) => node.name).join(", ") : "Used directly by people"}</dd>
            </div>
          </dl>
        </div>
      </div>
    </DemoFrame>
  );
}
