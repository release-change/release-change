import { describe, expect, it } from "vitest";

import { patternToRegex } from "../src/pattern-to-regex.js";
import { regexPatterns } from "./fixtures/regex-patterns.js";

describe.each(regexPatterns)("for $pattern", ({ pattern, matching, notMatching }) => {
  it.each(notMatching)("should not match %s", path => {
    expect(patternToRegex(pattern).test(path)).toBe(false);
  });
  it.each(matching)("should match %s", path => {
    expect(patternToRegex(pattern).test(path)).toBe(true);
  });
});
