/**
 * Converts a pattern with globs to a regular expression.
 * @param pattern - The pattern to convert.
 * @return The regular expression corresponding to the pattern.
 */
export const patternToRegex = (pattern: string): RegExp => {
  const globTokens: Record<string, string> = {
    "**/": "(?:.*/)?",
    "/**": "(?:/.*)?",
    "**": ".*",
    "*": "[^/]*"
  };
  const regex = pattern
    .replace(/[.+?^${}()|[\]\\]/g, "\\$&")
    .replace(/\*{2}\/|\/\*{2}$|\*{2}|\*/g, token => globTokens[token] ?? token);
  return new RegExp(`^${regex}$`);
};
