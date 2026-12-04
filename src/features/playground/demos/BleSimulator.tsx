"use client";

import { useEffect, useReducer, useRef } from "react";
import { Bluetooth, BluetoothConnected, BluetoothSearching, Lightbulb } from "lucide-react";
import { cn } from "@/lib/cn";
import { buttonStyles } from "@/components/ui/button";
import { DemoFrame } from "../DemoFrame";

/* A scripted peripheral. No Bluetooth API is used anywhere in this file. */
const DEVICE = { name: "Demo Peripheral", id: "SIM-00:11:22", rssi: -58 };
const BATTERY_SERVICE = "0x180F";
const BATTERY_LEVEL = "0x2A19";
const CONTROL_CHARACTERISTIC = "0xFFE1";
const MAX_LOG = 40;

type Status = "idle" | "scanning" | "found" | "connecting" | "connected";

interface State {
  status: Status;
  battery: number;
  notifying: boolean;
  ledOn: boolean;
  log: Array<{ id: number; text: string }>;
}

type Action =
  | { type: "scan" }
  | { type: "found" }
  | { type: "connect" }
  | { type: "connected" }
  | { type: "read" }
  | { type: "toggleNotify" }
  | { type: "notify" }
  | { type: "toggleLed" }
  | { type: "disconnect" };

const initialState: State = { status: "idle", battery: 87, notifying: false, ledOn: false, log: [] };

function withLog(state: State, ...lines: string[]): State["log"] {
  const start = (state.log.at(-1)?.id ?? 0) + 1;
  return [...state.log, ...lines.map((text, i) => ({ id: start + i, text }))].slice(-MAX_LOG);
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "scan":
      return { ...initialState, status: "scanning", log: withLog({ ...state, log: [] }, "scan: started") };
    case "found":
      if (state.status !== "scanning") return state;
      return { ...state, status: "found", log: withLog(state, `scan: found "${DEVICE.name}" rssi=${DEVICE.rssi}`) };
    case "connect":
      if (state.status !== "found") return state;
      return { ...state, status: "connecting", log: withLog(state, `connect: ${DEVICE.id}`) };
    case "connected":
      if (state.status !== "connecting") return state;
      return {
        ...state,
        status: "connected",
        log: withLog(
          state,
          "connect: ok",
          `discover: service ${BATTERY_SERVICE} (Battery)`,
          `discover: characteristic ${BATTERY_LEVEL} [read, notify]`,
          `discover: characteristic ${CONTROL_CHARACTERISTIC} [write]`,
        ),
      };
    case "read":
      if (state.status !== "connected") return state;
      return { ...state, log: withLog(state, `read ${BATTERY_LEVEL} -> ${state.battery}%`) };
    case "toggleNotify":
      if (state.status !== "connected") return state;
      return {
        ...state,
        notifying: !state.notifying,
        log: withLog(state, `${state.notifying ? "unsubscribe" : "subscribe"} ${BATTERY_LEVEL}`),
      };
    case "notify": {
      if (state.status !== "connected" || !state.notifying) return state;
      const battery = state.battery <= 5 ? 100 : state.battery - 1;
      return { ...state, battery, log: withLog(state, `notify ${BATTERY_LEVEL} -> ${battery}%`) };
    }
    case "toggleLed": {
      if (state.status !== "connected") return state;
      const ledOn = !state.ledOn;
      return {
        ...state,
        ledOn,
        log: withLog(state, `write ${CONTROL_CHARACTERISTIC} <- 0x0${ledOn ? 1 : 0}`, "write: ok"),
      };
    }
    case "disconnect":
      return { ...state, status: "idle", notifying: false, ledOn: false, log: withLog(state, "disconnect: ok") };
  }
}

const statusLabel: Record<Status, string> = {
  idle: "Not connected",
  scanning: "Scanning…",
  found: "Device found",
  connecting: "Connecting…",
  connected: "Connected",
};

export default function BleSimulator() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const logRef = useRef<HTMLOListElement>(null);

  // Timed transitions of the scripted peripheral.
  useEffect(() => {
    if (state.status === "scanning") {
      const timer = setTimeout(() => dispatch({ type: "found" }), 1400);
      return () => clearTimeout(timer);
    }
    if (state.status === "connecting") {
      const timer = setTimeout(() => dispatch({ type: "connected" }), 1100);
      return () => clearTimeout(timer);
    }
  }, [state.status]);

  // Battery notifications while subscribed.
  useEffect(() => {
    if (!state.notifying) return;
    const interval = setInterval(() => dispatch({ type: "notify" }), 1800);
    return () => clearInterval(interval);
  }, [state.notifying]);

  useEffect(() => {
    const element = logRef.current;
    if (element) element.scrollTop = element.scrollHeight;
  }, [state.log]);

  const connected = state.status === "connected";
  const StatusIcon = connected ? BluetoothConnected : state.status === "idle" ? Bluetooth : BluetoothSearching;

  return (
    <DemoFrame
      title="BLE device connection"
      description="The scan, connect, read, write and notify flow of a Bluetooth Low Energy app, replayed against a scripted peripheral. No real Bluetooth is used."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4 rounded-xl border border-line bg-bg p-4">
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  "inline-flex size-10 items-center justify-center rounded-full border",
                  connected ? "border-accent bg-accent/10 text-accent-text" : "border-line text-muted",
                )}
              >
                <StatusIcon className="size-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display font-medium" aria-live="polite">
                  {statusLabel[state.status]}
                </p>
                <p className="font-mono text-[0.6875rem] text-muted">
                  {state.status === "idle" || state.status === "scanning" ? "No device" : `${DEVICE.name} · ${DEVICE.id}`}
                </p>
              </div>
            </div>

            {state.status === "idle" ? (
              <button type="button" onClick={() => dispatch({ type: "scan" })} className={buttonStyles()}>
                Scan
              </button>
            ) : null}
            {state.status === "found" ? (
              <button type="button" onClick={() => dispatch({ type: "connect" })} className={buttonStyles()}>
                Connect
              </button>
            ) : null}
            {connected ? (
              <button
                type="button"
                onClick={() => dispatch({ type: "disconnect" })}
                className={buttonStyles({ variant: "secondary" })}
              >
                Disconnect
              </button>
            ) : null}
          </div>

          <div className={cn("rounded-xl border border-line bg-bg p-4 transition-opacity duration-300", !connected && "opacity-50")}>
            <div className="flex items-center justify-between">
              <p className="label-mono text-[0.625rem] text-muted">Battery level · {BATTERY_LEVEL}</p>
              <p className="font-mono text-sm">{connected ? `${state.battery}%` : "--"}</p>
            </div>
            <div
              role="progressbar"
              aria-label="Battery level"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={connected ? state.battery : undefined}
              className="mt-3 h-2 overflow-hidden rounded-full bg-line"
            >
              <div
                className="h-full origin-left rounded-full bg-accent transition-transform duration-700 ease-out"
                style={{ transform: `scaleX(${connected ? state.battery / 100 : 0})` }}
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                disabled={!connected}
                onClick={() => dispatch({ type: "read" })}
                className={buttonStyles({ variant: "secondary" })}
              >
                Read
              </button>
              <button
                type="button"
                disabled={!connected}
                aria-pressed={state.notifying}
                onClick={() => dispatch({ type: "toggleNotify" })}
                className={buttonStyles({ variant: "secondary", className: state.notifying ? "border-accent text-accent-text" : "" })}
              >
                {state.notifying ? "Stop notifications" : "Subscribe"}
              </button>
              <button
                type="button"
                disabled={!connected}
                aria-pressed={state.ledOn}
                onClick={() => dispatch({ type: "toggleLed" })}
                className={buttonStyles({ variant: "secondary", className: state.ledOn ? "border-accent text-accent-text" : "" })}
              >
                <Lightbulb className="size-3.5" aria-hidden="true" />
                {state.ledOn ? "LED on" : "LED off"}
              </button>
            </div>
          </div>
        </div>

        <div className="flex min-h-64 flex-col rounded-xl border border-line bg-bg">
          <p className="label-mono border-b border-line px-4 py-3 text-[0.625rem] text-muted">GATT log</p>
          <ol
            ref={logRef}
            tabIndex={0}
            aria-label="GATT log"
            data-lenis-prevent
            className="max-h-72 flex-1 space-y-1 overflow-y-auto p-4 font-mono text-[0.75rem] leading-relaxed"
          >
            {state.log.length === 0 ? (
              <li className="text-muted">Press Scan to begin.</li>
            ) : (
              state.log.map((line) => (
                <li key={line.id} className="text-muted">
                  <span className="text-accent-text" aria-hidden="true">
                    ›{" "}
                  </span>
                  {line.text}
                </li>
              ))
            )}
          </ol>
        </div>
      </div>
    </DemoFrame>
  );
}
