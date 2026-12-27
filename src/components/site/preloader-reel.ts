export const REEL_DURATION = 1800;
export const REVEAL_START = 2000;
export const TOTAL_DURATION = 2350;

/** Two alphabet revolutions plus five steps: B (1) to G (58). */
export function reelPosition(elapsed: number): number {
  const time = Math.max(0, Math.min(REEL_DURATION, elapsed));
  // Fast first 600ms, then 1200ms of continuous quadratic velocity falloff.
  // Integrating velocity keeps the transition seamless and the final stop exact.
  const travel = time <= 600
    ? time / 1000
    : (600 + 400 * (1 - Math.pow(1 - (time - 600) / 1200, 3))) / 1000;
  return 1 + 57 * travel;
}

export function reelLetter(index: number): string {
  return String.fromCharCode(65 + ((index % 26) + 26) % 26);
}