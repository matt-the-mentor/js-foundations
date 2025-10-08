import { describe, it, expect } from "vitest";
import { maxSum } from "./solution.js";

describe("Problem 2: Maximum Sum of K Contiguous Elements", () => {
  it("should return 39 for [1, 4, 2, 10, 23, 3, 1, 0, 20] with k=4", () => {
    expect(maxSum([1, 4, 2, 10, 23, 3, 1, 0, 20], 4)).toBe(39);
  });

  it("should return 9 for [2, 1, 5, 1, 3, 2] with k=3", () => {
    expect(maxSum([2, 1, 5, 1, 3, 2], 3)).toBe(9);
  });

  it("should return 7 for [2, 3, 4, 1, 5] with k=2", () => {
    expect(maxSum([2, 3, 4, 1, 5], 2)).toBe(7);
  });

  it("should handle k=1 (return the max element)", () => {
    expect(maxSum([5, 2, 8, 1, 9], 1)).toBe(9);
  });

  it("should handle k equal to array length", () => {
    expect(maxSum([1, 2, 3, 4], 4)).toBe(10);
  });

  it("should handle negative numbers", () => {
    expect(maxSum([-1, -2, -3, -4], 2)).toBe(-3);
  });

  it("should handle mix of positive and negative numbers", () => {
    expect(maxSum([5, -2, 3, -1, 8, -4], 3)).toBe(10);
  });

  it("should handle array with all same values", () => {
    expect(maxSum([5, 5, 5, 5], 2)).toBe(10);
  });
});
