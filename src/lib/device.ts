interface NavigatorHints {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
}

/** Browser-only heuristics. Call from effects or event handlers. */
export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isCoarsePointer(): boolean {
  return window.matchMedia("(pointer: coarse)").matches;
}

/** Devices where heavy visual effects should be scaled back. */
export function isLowPowerDevice(): boolean {
  const hints = navigator as Navigator & NavigatorHints;
  const cores = navigator.hardwareConcurrency ?? 8;
  const memory = hints.deviceMemory ?? 8;
  return cores <= 4 || memory <= 4 || hints.connection?.saveData === true;
}
