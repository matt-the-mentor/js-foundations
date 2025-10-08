import { describe, it, expect } from "vitest";
import { longestStreak } from "./solution.js";

describe("Problem 1: Longest Streak of Ones", () => {
  it("should return 3 for [1, 1, 0, 1, 1, 1, 0, 1]", () => {
    expect(longestStreak([1, 1, 0, 1, 1, 1, 0, 1])).toBe(3);
  });

  it("should return 0 for an array with no ones", () => {
    expect(longestStreak([0, 0, 0])).toBe(0);
  });

  it("should return 4 for an array of all ones", () => {
    expect(longestStreak([1, 1, 1, 1])).toBe(4);
  });

  it("should return 1 for a single one", () => {
    expect(longestStreak([1])).toBe(1);
  });

  it("should return 0 for a single zero", () => {
    expect(longestStreak([0])).toBe(0);
  });

  it("should return 0 for an empty array", () => {
    expect(longestStreak([])).toBe(0);
  });

  it("should handle streak at the beginning", () => {
    expect(longestStreak([1, 1, 1, 0, 1, 0])).toBe(3);
  });

  it("should handle streak at the end", () => {
    expect(longestStreak([0, 1, 0, 1, 1, 1])).toBe(3);
  });

  it("should return correct value when multiple equal streaks exist", () => {
    expect(longestStreak([1, 1, 0, 1, 1, 0, 1, 1])).toBe(2);
  });
});
