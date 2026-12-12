/**
 * Deterministic pseudo-random generator (mulberry32).
 *
 * The demo must render the same numbers on every reload, so every random value
 * comes from this seeded generator instead of Math.random().
 */
export type Random = {
  /** Uniform float in [0, 1). */
  next: () => number;
  /** Uniform float in [min, max). */
  float: (min: number, max: number) => number;
  /** Uniform integer in [min, max], both inclusive. */
  int: (min: number, max: number) => number;
  /** True with the given probability (0-1). */
  bool: (probability?: number) => boolean;
  /** One item, uniformly chosen. */
  pick: <T>(items: readonly T[]) => T;
  /** One item, chosen by relative weight. */
  weighted: <T>(items: readonly WeightedItem<T>[]) => T;
  /** Shuffled copy; the input is left untouched. */
  shuffle: <T>(items: readonly T[]) => T[];
};

export type WeightedItem<T> = {
  value: T;
  weight: number;
};

export function createRandom(seed: number): Random {
  let state = seed >>> 0;

  const next = (): number => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4_294_967_296;
  };

  const float = (min: number, max: number): number =>
    min + next() * (max - min);

  const int = (min: number, max: number): number =>
    Math.floor(float(min, max + 1));

  const bool = (probability = 0.5): boolean => next() < probability;

  const pick = <T>(items: readonly T[]): T => {
    if (items.length === 0) {
      throw new Error("Cannot pick from an empty list.");
    }
    return items[int(0, items.length - 1)] as T;
  };

  const weighted = <T>(items: readonly WeightedItem<T>[]): T => {
    if (items.length === 0) {
      throw new Error("Cannot pick from an empty weighted list.");
    }
    const total = items.reduce((sum, item) => sum + item.weight, 0);
    let roll = next() * total;
    for (const item of items) {
      roll -= item.weight;
      if (roll <= 0) return item.value;
    }
    return (items[items.length - 1] as WeightedItem<T>).value;
  };

  const shuffle = <T>(items: readonly T[]): T[] => {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index -= 1) {
      const swapWith = int(0, index);
      const current = copy[index] as T;
      copy[index] = copy[swapWith] as T;
      copy[swapWith] = current;
    }
    return copy;
  };

  return { next, float, int, bool, pick, weighted, shuffle };
}
