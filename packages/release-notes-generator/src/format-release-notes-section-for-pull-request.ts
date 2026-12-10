import type { ReleaseNotes } from "./release-notes-generator.types.js";

import { prepareReleaseNotesBodyFormatting } from "./prepare-release-notes-body-formatting.js";

/**
 * Formats the release notes section for a pull request in Markdown format, with the release notes tag name as a heading and the release notes body.
 * @param releaseNotes - The release notes to use.
 * @return The formatted release notes section as a string.
 */
export const formatReleaseNotesSectionForPullRequest = (releaseNotes: ReleaseNotes): string => {
  const { tagName, body } = releaseNotes;
  const formattedReleaseNotesBody = prepareReleaseNotesBodyFormatting(body, "pull-request");
  return formattedReleaseNotesBody ? `##### ${tagName}\n\n${formattedReleaseNotesBody}` : "";
};
