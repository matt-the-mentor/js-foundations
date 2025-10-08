import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { debounce } from "./solution.js";

describe("Problem 5: Debounce Function", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("should delay function execution", () => {
    const func = vi.fn();
    const debounced = debounce(func, 100);

    debounced();
    expect(func).not.toHaveBeenCalled();

    vi.advanceTimersByTime(100);
    expect(func).toHaveBeenCalledOnce();
  });

  it("should only execute once after multiple calls", () => {
    const func = vi.fn();
    const debounced = debounce(func, 100);

    debounced();
    debounced();
    debounced();

    vi.advanceTimersByTime(100);
    expect(func).toHaveBeenCalledOnce();
  });

  it("should reset timer on each call", () => {
    const func = vi.fn();
    const debounced = debounce(func, 100);

    debounced();
    vi.advanceTimersByTime(50);
    debounced();
    vi.advanceTimersByTime(50);

    expect(func).not.toHaveBeenCalled();

    vi.advanceTimersByTime(50);
    expect(func).toHaveBeenCalledOnce();
  });

  it("should pass arguments to the debounced function", () => {
    const func = vi.fn();
    const debounced = debounce(func, 100);

    debounced("hello", "world");
    vi.advanceTimersByTime(100);

    expect(func).toHaveBeenCalledWith("hello", "world");
  });

  it("should use arguments from last call", () => {
    const func = vi.fn();
    const debounced = debounce(func, 100);

    debounced("first");
    debounced("second");
    debounced("third");

    vi.advanceTimersByTime(100);
    expect(func).toHaveBeenCalledWith("third");
    expect(func).toHaveBeenCalledOnce();
  });

  it("should handle zero wait time", () => {
    const func = vi.fn();
    const debounced = debounce(func, 0);

    debounced();
    expect(func).not.toHaveBeenCalled();

    vi.advanceTimersByTime(0);
    expect(func).toHaveBeenCalledOnce();
  });

  it("should allow multiple execution cycles", () => {
    const func = vi.fn();
    const debounced = debounce(func, 100);

    debounced();
    vi.advanceTimersByTime(100);
    expect(func).toHaveBeenCalledOnce();

    debounced();
    vi.advanceTimersByTime(100);
    expect(func).toHaveBeenCalledTimes(2);
  });
});
