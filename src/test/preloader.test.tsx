import { act, render, screen, cleanup } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Preloader } from "@/components/site/Preloader";

afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

it("shows G directly without spinning and finishes once for reduced motion", () => {
  vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: true })));
  vi.spyOn(performance, "now").mockReturnValue(0);
  let nextFrame: FrameRequestCallback | undefined;
  vi.stubGlobal("requestAnimationFrame", vi.fn((callback: FrameRequestCallback) => { nextFrame = callback; return 1; }));
  vi.stubGlobal("cancelAnimationFrame", vi.fn());
  const done = vi.fn();
  render(<Preloader onDone={done} />);
  expect(screen.getByTestId("studio-preloader")).toHaveAttribute("data-phase", "reduced");
  expect(screen.getByTestId("reel-letter-1")).toHaveTextContent("G");
  act(() => nextFrame?.(100));
  expect(screen.getByTestId("reel-letter-1")).toHaveTextContent("G");
  expect(done).not.toHaveBeenCalled();
  act(() => nextFrame?.(180));
  expect(done).toHaveBeenCalledTimes(1);
  expect(screen.queryByTestId("studio-preloader")).not.toBeInTheDocument();
});

it("allows heavy scene initialization only after the curtain has fully exited", () => {
  vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: false })));
  vi.spyOn(performance, "now").mockReturnValue(0);
  let nextFrame: FrameRequestCallback | undefined;
  vi.stubGlobal("requestAnimationFrame", vi.fn((callback: FrameRequestCallback) => { nextFrame = callback; return 1; }));
  vi.stubGlobal("cancelAnimationFrame", vi.fn());
  const done = vi.fn();
  const exited = vi.fn();
  render(<Preloader onDone={done} onExited={exited} />);
  for (const time of [600, 1000, 1700]) {
    act(() => nextFrame?.(time));
    expect(screen.getByTestId("studio-preloader")).toHaveAttribute("data-phase", "spinning");
    expect(exited).not.toHaveBeenCalled();
  }
  act(() => nextFrame?.(2000));
  expect(done).toHaveBeenCalledTimes(1);
  expect(exited).not.toHaveBeenCalled();
  expect(screen.getByTestId("studio-preloader")).toBeInTheDocument();
  act(() => nextFrame?.(2350));
  expect(exited).toHaveBeenCalledTimes(1);
  expect(screen.queryByTestId("studio-preloader")).not.toBeInTheDocument();
});