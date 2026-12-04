"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { cn } from "@/lib/cn";
import { buttonStyles } from "@/components/ui/button";
import { DemoFrame } from "../DemoFrame";

const stages = [
  { id: "client", name: "Client", detail: "React sends POST /api/leave-requests" },
  { id: "auth", name: "Auth guard", detail: "JWT signature and expiry are verified" },
  { id: "rbac", name: "Access control", detail: "The caller's role is checked for permission" },
  { id: "validation", name: "Validation", detail: "The request body is validated against a DTO" },
  { id: "service", name: "Service", detail: "Business logic runs inside the tenant's scope" },
  { id: "database", name: "Database", detail: "The record is written to PostgreSQL" },
] as const;

type StageId = (typeof stages)[number]["id"];

interface Scenario {
  id: string;
  label: string;
  /** Stage at which the request is rejected, if any. */
  failsAt?: StageId;
  status: number;
  statusText: string;
  body: string;
}

const scenarios: Scenario[] = [
  {
    id: "ok",
    label: "Valid request",
    status: 201,
    statusText: "Created",
    body: '{ "id": "lr_demo", "status": "PENDING" }',
  },
  {
    id: "401",
    label: "Expired token",
    failsAt: "auth",
    status: 401,
    statusText: "Unauthorized",
    body: '{ "message": "Token expired" }',
  },
  {
    id: "403",
    label: "Missing permission",
    failsAt: "rbac",
    status: 403,
    statusText: "Forbidden",
    body: '{ "message": "Role cannot create leave requests" }',
  },
  {
    id: "422",
    label: "Invalid body",
    failsAt: "validation",
    status: 422,
    statusText: "Unprocessable Entity",
    body: '{ "message": "endDate must be after startDate" }',
  },
];

const STEP_MS = 620;

type RunState = { phase: "idle" } | { phase: "running"; step: number } | { phase: "done"; lastStep: number };

export default function ApiLifecycle() {
  const [scenarioId, setScenarioId] = useState("ok");
  const [run, setRun] = useState<RunState>({ phase: "idle" });
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scenario = scenarios.find((item) => item.id === scenarioId) ?? scenarios[0]!;
  const failIndex = scenario.failsAt ? stages.findIndex((stage) => stage.id === scenario.failsAt) : -1;
  const lastIndex = failIndex === -1 ? stages.length - 1 : failIndex;

  useEffect(() => () => void (timer.current && clearTimeout(timer.current)), []);

  function advance(step: number) {
    if (step > lastIndex) {
      setRun({ phase: "done", lastStep: lastIndex });
      return;
    }
    setRun({ phase: "running", step });
    timer.current = setTimeout(() => advance(step + 1), STEP_MS);
  }

  function send() {
    if (timer.current) clearTimeout(timer.current);
    advance(0);
  }

  function selectScenario(id: string) {
    if (timer.current) clearTimeout(timer.current);
    setScenarioId(id);
    setRun({ phase: "idle" });
  }

  const reached = run.phase === "running" ? run.step : run.phase === "done" ? run.lastStep : -1;
  const done = run.phase === "done";
  const failed = done && failIndex !== -1;

  return (
    <DemoFrame
      title="API request lifecycle"
      description="Follow one request through the layers of a typical NestJS backend. Pick a scenario and send it. Nothing leaves your browser."
    >
      <div className="flex flex-wrap items-center gap-2">
        <fieldset className="flex flex-wrap gap-2">
          <legend className="sr-only">Scenario</legend>
          {scenarios.map((item) => (
            <label
              key={item.id}
              className={cn(
                "cursor-pointer rounded-full border px-3.5 py-1.5 text-sm transition-colors duration-300 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent-text",
                item.id === scenarioId ? "border-fg text-fg" : "border-line text-muted hover:text-fg",
              )}
            >
              <input
                type="radio"
                name="api-scenario"
                value={item.id}
                checked={item.id === scenarioId}
                onChange={() => selectScenario(item.id)}
                className="sr-only"
              />
              {item.label}
            </label>
          ))}
        </fieldset>
        <button
          type="button"
          onClick={send}
          disabled={run.phase === "running"}
          className={buttonStyles({ variant: "primary", className: "ml-auto" })}
        >
          <Play className="size-3.5" aria-hidden="true" />
          Send request
        </button>
      </div>

      <ol className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {stages.map((stage, index) => {
          const isReached = index <= reached;
          const isCurrent = run.phase === "running" && index === reached;
          const isFailure = failed && index === failIndex;
          return (
            <li
              key={stage.id}
              className={cn(
                "rounded-xl border p-4 transition-[border-color,background-color,opacity] duration-500",
                isFailure
                  ? "border-red-500/60 bg-red-500/10"
                  : isCurrent
                    ? "border-accent bg-accent/10"
                    : isReached
                      ? "border-line-strong bg-bg"
                      : "border-line bg-bg/40 opacity-60",
              )}
            >
              <p className="flex items-center justify-between font-mono text-[0.6875rem] text-muted">
                <span>0{index + 1}</span>
                <span
                  className={cn(
                    isFailure ? "text-red-500" : isReached && !isCurrent ? "text-accent-text" : "text-muted",
                  )}
                >
                  {isFailure ? "rejected" : isCurrent ? "processing" : isReached ? "passed" : "waiting"}
                </span>
              </p>
              <p className="mt-2 font-display font-medium">{stage.name}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{stage.detail}</p>
            </li>
          );
        })}
      </ol>

      <div
        aria-live="polite"
        className="mt-4 min-h-[5.5rem] rounded-xl border border-line bg-bg p-4 font-mono text-[0.8125rem]"
      >
        {done ? (
          <>
            <p className={failed ? "text-red-500" : "text-accent-text"}>
              HTTP {scenario.status} {scenario.statusText}
            </p>
            <p className="mt-2 break-words text-muted">{scenario.body}</p>
          </>
        ) : (
          <p className="text-muted">
            {run.phase === "running" ? "Request in flight…" : "Response will appear here."}
          </p>
        )}
      </div>
    </DemoFrame>
  );
}
