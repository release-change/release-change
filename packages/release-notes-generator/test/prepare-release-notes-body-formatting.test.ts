import type {
  FormatRecipient,
  ReleaseNotesFormatOptions
} from "../src/release-notes-generator.types.js";

import { describe, expect, it, vi } from "vitest";

import * as formatReleaseNotesBodyModule from "../src/format-release-notes-body.js";
import { prepareReleaseNotesBodyFormatting } from "../src/prepare-release-notes-body-formatting.js";
import { mockedReleaseNotesBodies } from "./fixtures/mocked-release-notes-bodies.js";

const recipientFormatOptions: {
  recipient: FormatRecipient;
  expectedOptions: ReleaseNotesFormatOptions;
}[] = [
  {
    recipient: "github-release",
    expectedOptions: { headingLevel: 2, includeFullChangelog: true }
  },
  {
    recipient: "changelog",
    expectedOptions: { headingLevel: 3, includeFullChangelog: true }
  },
  {
    recipient: "pull-request",
    expectedOptions: { headingLevel: 6, includeFullChangelog: false }
  }
];

describe.each(mockedReleaseNotesBodies)("for $body", ({ body }) => {
  it.each(recipientFormatOptions)(
    "should format $body in Markdown with the appropriate formatting expectedOptions",
    ({ recipient, expectedOptions }) => {
      vi.spyOn(formatReleaseNotesBodyModule, "formatReleaseNotesBody").mockReturnValue("");
      prepareReleaseNotesBodyFormatting(body, recipient);
      expect(formatReleaseNotesBodyModule.formatReleaseNotesBody).toHaveBeenCalledWith(
        body,
        expectedOptions
      );
    }
  );
});
