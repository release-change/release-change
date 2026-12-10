import type { FormatRecipient, ReleaseNotes } from "./release-notes-generator.types.js";

import { formatReleaseNotesBody } from "./format-release-notes-body.js";

import { RECIPIENT_FORMAT_OPTIONS } from "./constants.js";

/**
 * Prepares the release notes body formatting in Markdown format.
 * @param releaseNotesBody - The release notes body to format.
 * @param recipient - The recipient of the release notes body (`CHANGELOG.md` file, GitHub release or pull request).
 * @return The formatted release notes body as a string.
 */
export const prepareReleaseNotesBodyFormatting = (
  releaseNotesBody: ReleaseNotes["body"],
  recipient: FormatRecipient
): string => {
  return formatReleaseNotesBody(releaseNotesBody, RECIPIENT_FORMAT_OPTIONS[recipient]);
};
