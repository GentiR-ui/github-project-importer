import { describe, expect, it } from "vitest";
import { reelPosition, reelLetter, TOTAL_DURATION } from "@/components/site/preloader-reel";

describe("Studio G alphabet reel", () => {
  it("starts with A B C and lands exactly on F G H after two revolutions", () => {
    const triplet = (time: number) => [-1, 0, 1].map((offset) => reelLetter(Math.round(reelPosition(time)) + offset));
    expect(triplet(0)).toEqual(["A", "B", "C"]);
    expect(reelPosition(1800)).toBe(58);
    expect(triplet(1800)).toEqual(["F", "G", "H"]);
    expect(triplet(TOTAL_DURATION)).toEqual(["F", "G", "H"]);
  });
  it("moves continuously forward, then slows without overshooting", () => {
    let previous = reelPosition(0);
    for (let time = 10; time <= TOTAL_DURATION; time += 10) {
      const current = reelPosition(time);
      expect(current).toBeGreaterThanOrEqual(previous);
      expect(current).toBeLessThanOrEqual(58);
      previous = current;
    }
    const step = (time: number) => reelPosition(time + 10) - reelPosition(time);
    expect(step(200)).toBeCloseTo(step(500));
    expect(step(700)).toBeLessThan(step(600));
    expect(step(900)).toBeLessThan(step(700));
    expect(step(1500)).toBeLessThan(step(900));
    expect(step(1000)).toBeGreaterThan(0);
    expect(step(1800)).toBe(0);
    expect(TOTAL_DURATION).toBe(2350);
  });
  it("keeps moving until G and joins the slowdown seamlessly", () => {
    for (let time = 0; time < 1800; time += 1) {
      expect(reelPosition(time + 1)).toBeGreaterThan(reelPosition(time));
    }
    const before = reelPosition(600) - reelPosition(599);
    const after = reelPosition(601) - reelPosition(600);
    expect(after).toBeCloseTo(before, 7);
    expect(reelPosition(1800) - reelPosition(1700)).toBeGreaterThan(0.3);
  });
});