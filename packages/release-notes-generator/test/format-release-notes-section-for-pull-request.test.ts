import { expect, it, vi } from "vitest";

import { formatReleaseNotesSectionForPullRequest } from "../src/index.js";
import { prepareReleaseNotesBodyFormatting } from "../src/prepare-release-notes-body-formatting.js";
import { mockedReleaseNotesSections } from "./fixtures/mocked-release-notes-sections.js";

vi.mock("../src/prepare-release-notes-body-formatting.js", () => ({
  prepareReleaseNotesBodyFormatting: vi.fn()
}));

it.each(mockedReleaseNotesSections)(
  "should format $releaseNotes.body in Markdown",
  ({ releaseNotes, formattedBody, formattedSection }) => {
    vi.mocked(prepareReleaseNotesBodyFormatting).mockReturnValue(formattedBody);
    expect(formatReleaseNotesSectionForPullRequest(releaseNotes)).toBe(formattedSection);
    expect(prepareReleaseNotesBodyFormatting).toHaveBeenCalledWith(
      releaseNotes.body,
      "pull-request"
    );
  }
);
