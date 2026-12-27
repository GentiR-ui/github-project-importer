export const REEL_DURATION = 1000;
export const REVEAL_START = 1200;
export const TOTAL_DURATION = 1450;

/** Two alphabet revolutions plus five steps: B (1) to G (58). */
export function reelPosition(elapsed: number): number {
  const time = Math.max(0, Math.min(REEL_DURATION, elapsed));
  // Constant velocity for 600ms; a continuous cubic velocity falloff for 400ms.
  const travel = time <= 600
    ? time / 700
    : (600 + 100 * (1 - Math.pow(1 - (time - 600) / 400, 4))) / 700;
  return 1 + 57 * travel;
}

export function reelLetter(index: number): string {
  return String.fromCharCode(65 + ((index % 26) + 26) % 26);
}