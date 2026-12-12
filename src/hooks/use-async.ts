import { useCallback, useEffect, useState } from "react";

export type AsyncState<T> =
  | { status: "loading" }
  | { status: "error"; error: Error }
  | { status: "success"; data: T };

export type AsyncResult<T> = {
  state: AsyncState<T>;
  /** Forces a new request, e.g. after an error. */
  reload: () => void;
};

type Settlement<T> = {
  load: () => Promise<T>;
  attempt: number;
  state: AsyncState<T>;
};

/**
 * Runs an async loader and exposes loading / error / success states.
 *
 * Pass a memoised loader (`useCallback`) so a request only re-runs when its
 * inputs change. Loading is derived during render instead of being written to
 * state inside the effect, which avoids an extra render pass.
 */
export function useAsyncData<T>(load: () => Promise<T>): AsyncResult<T> {
  const [attempt, setAttempt] = useState(0);
  const [settlement, setSettlement] = useState<Settlement<T> | null>(null);

  useEffect(() => {
    let cancelled = false;

    load().then(
      (data) => {
        if (!cancelled) {
          setSettlement({ load, attempt, state: { status: "success", data } });
        }
      },
      (error: unknown) => {
        if (cancelled) return;
        setSettlement({
          load,
          attempt,
          state: {
            status: "error",
            error: error instanceof Error ? error : new Error("Unknown error"),
          },
        });
      },
    );

    return () => {
      cancelled = true;
    };
  }, [load, attempt]);

  const reload = useCallback(() => {
    setAttempt((value) => value + 1);
  }, []);

  // A loader or attempt without a settlement is still in flight.
  const state: AsyncState<T> =
    settlement && settlement.load === load && settlement.attempt === attempt
      ? settlement.state
      : { status: "loading" };

  return { state, reload };
}
