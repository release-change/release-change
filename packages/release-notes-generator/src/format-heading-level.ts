import { MAX_HEADING_LEVEL, MIN_HEADING_LEVEL } from "./constants.js";

/**
 * Formats the heading level in Markdown, based on the provided option.
 * @param headingLevel - The heading level to use.
 * @return The appropriate heading level in Markdown.
 */
export const formatHeadingLevel = (headingLevel: number): string => {
  if (headingLevel >= MIN_HEADING_LEVEL && headingLevel <= MAX_HEADING_LEVEL) {
    return "#".repeat(headingLevel);
  }
  throw new Error("Invalid heading level: the level must be between 1 and 6.");
};
