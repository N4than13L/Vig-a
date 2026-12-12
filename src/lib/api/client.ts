import type { ApiErrorCode } from "@/types";

/** Error thrown by the demo API layer. Components can switch on `code`. */
export class ApiError extends Error {
  readonly code: ApiErrorCode;

  constructor(code: ApiErrorCode, message: string) {
    super(message);
    this.name = "ApiError";
    this.code = code;
  }
}

const DEFAULT_LATENCY_MS = 320;

let latencyMs = DEFAULT_LATENCY_MS;
let failureMode = false;

/**
 * Adjusts the fake latency so loading states are visible.
 * Tests set it to 0 to stay fast.
 */
export function setSimulatedLatency(ms: number): void {
  latencyMs = Math.max(0, Math.floor(ms));
}

/**
 * When enabled, every request rejects with a "simulated" ApiError.
 * Useful to preview the error state of a screen without a backend.
 */
export function setSimulatedFailure(enabled: boolean): void {
  failureMode = enabled;
}

function wait(ms: number): Promise<void> {
  if (ms === 0) return Promise.resolve();
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

/**
 * Single entry point for every fake request: adds latency, optionally fails and
 * runs the producer. Swapping this for `fetch` is the only change a buyer needs
 * to connect a real backend.
 */
export async function request<T>(produce: () => T | Promise<T>): Promise<T> {
  await wait(latencyMs);
  if (failureMode) {
    throw new ApiError(
      "simulated",
      "Simulated request failure. Call setSimulatedFailure(false) to recover.",
    );
  }
  return produce();
}
