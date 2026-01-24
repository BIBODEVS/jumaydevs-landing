/**
 * Seeded random number generator for deterministic results
 * Returns a value between 0 and 1 based on the seed
 */
export function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9999) * 10000
  return x - Math.floor(x)
}
