import { expect, it } from "vitest";

import { formatHeadingLevel } from "../src/format-heading-level.js";

it("should throw an error for invalid heading levels", () => {
  const expectedError = new Error("Invalid heading level: the level must be between 1 and 6.");
  expect(() => formatHeadingLevel(0)).toThrow(expectedError);
  expect(() => formatHeadingLevel(7)).toThrow(expectedError);
});
it.each([
  [1, "#"],
  [2, "##"],
  [3, "###"],
  [4, "####"],
  [5, "#####"],
  [6, "######"]
])("should return $1 for headingLevel $0", (headingLevel, expected) => {
  expect(formatHeadingLevel(headingLevel)).toBe(expected);
});
