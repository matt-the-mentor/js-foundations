import { describe, it, expect } from "vitest";
import { flatten } from "./solution.js";

describe("Problem 4: Flatten Nested Array", () => {
  it("should flatten a simple nested array", () => {
    expect(flatten([1, [2, 3], 4])).toEqual([1, 2, 3, 4]);
  });

  it("should flatten deeply nested arrays", () => {
    expect(flatten([1, [2, [3, 4]], 5])).toEqual([1, 2, 3, 4, 5]);
  });

  it("should handle empty array", () => {
    expect(flatten([])).toEqual([]);
  });

  it("should handle already flat array", () => {
    expect(flatten([1, 2, 3])).toEqual([1, 2, 3]);
  });

  it("should handle very deeply nested array", () => {
    expect(flatten([[[[1]]]])).toEqual([1]);
  });

  it("should handle mixed depth nesting", () => {
    expect(flatten([1, [2], [[3]], [[[4]]]])).toEqual([1, 2, 3, 4]);
  });

  it("should handle array with empty nested arrays", () => {
    expect(flatten([1, [], [2, []], 3])).toEqual([1, 2, 3]);
  });

  it("should handle complex nested structure", () => {
    expect(flatten([1, [2, [3, [4, [5]]]], 6])).toEqual([1, 2, 3, 4, 5, 6]);
  });
});
