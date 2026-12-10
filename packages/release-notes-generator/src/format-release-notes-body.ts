import type { ReleaseNotes, ReleaseNotesFormatOptions } from "./release-notes-generator.types.js";

import { formatHeadingLevel } from "./format-heading-level.js";
import { formatListItem } from "./format-list-item.js";

/**
 * Formats the release notes body in Markdown format.
 *
 * The release notes body should have at least one of the following properties to be formatted:
 * - `major`,
 * - `minor`,
 * - `patch`,
 * - `dependencies`.
 * @param releaseNotesBody - The release notes body to format.
 * @param options - The options to format the release notes body.
 * @return The formatted release notes body as a string.
 */
export const formatReleaseNotesBody = (
  releaseNotesBody: ReleaseNotes["body"],
  options: ReleaseNotesFormatOptions
): string => {
  const { major, minor, patch, dependencies, changelog } = releaseNotesBody;
  const { headingLevel, includeFullChangelog } = options;
  const hasChanges = major || minor || patch || dependencies;
  if (hasChanges) {
    const markdownHeadingLevel = formatHeadingLevel(headingLevel);
    const majorChangesSection = major?.length
      ? `${markdownHeadingLevel} Major changes\n\n${major.map(formatListItem).join("\n")}\n`
      : "";
    const minorChangesSection = minor?.length
      ? `${markdownHeadingLevel} Minor changes\n\n${minor.map(formatListItem).join("\n")}\n`
      : "";
    const patchChangesSection = patch?.length
      ? `${markdownHeadingLevel} Patch changes\n\n${patch.map(formatListItem).join("\n")}\n`
      : "";
    const dependenciesUpdatesSection = dependencies?.length
      ? `${markdownHeadingLevel} Dependencies updates\n\n${dependencies.map(formatListItem).join("\n")}\n`
      : "";
    const fullChangelogSection = includeFullChangelog && changelog ? `---\n\n${changelog}\n` : "";
    return [
      majorChangesSection,
      minorChangesSection,
      patchChangesSection,
      dependenciesUpdatesSection,
      fullChangelogSection
    ]
      .filter(Boolean)
      .join("\n");
  }
  return "";
};
