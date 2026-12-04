/**
 * Tiny external store for flashlight mode, shared by the toggle button and the
 * overlay without a context provider. Not persisted: every visit starts lit.
 */
interface FlashlightState {
  on: boolean;
  /** Where the beam should start, in viewport pixels. */
  origin: { x: number; y: number } | null;
}

let state: FlashlightState = { on: false, origin: null };
const listeners = new Set<() => void>();

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getSnapshot(): FlashlightState {
  return state;
}

const serverSnapshot: FlashlightState = { on: false, origin: null };
export function getServerSnapshot(): FlashlightState {
  return serverSnapshot;
}

export function setFlashlight(on: boolean, origin: FlashlightState["origin"] = null): void {
  if (state.on === on) return;
  state = { on, origin };
  for (const listener of listeners) listener();
}

export function toggleFlashlight(origin: FlashlightState["origin"] = null): void {
  setFlashlight(!state.on, origin);
}
