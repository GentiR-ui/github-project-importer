export const REEL_DURATION = 1800;
export const REVEAL_START = 2000;
export const TOTAL_DURATION = 2350;

/** Two alphabet revolutions plus five steps: B (1) to G (58). */
export function reelPosition(elapsed: number): number {
  const time = Math.max(0, Math.min(REEL_DURATION, elapsed));
  // Constant speed for 600ms, then velocity falls as 1 - u² for 1200ms.
  // Zero acceleration at the join, without a barely-moving tail before G.
  const u = (time - 600) / 1200;
  const travel = time <= 600
    ? time / 1400
    : (600 + 1200 * (u - u * u * u / 3)) / 1400;
  return 1 + 57 * travel;
}

export function reelLetter(index: number): string {
  return String.fromCharCode(65 + ((index % 26) + 26) % 26);
}