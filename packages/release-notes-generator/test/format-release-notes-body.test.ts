import { expect, it } from "vitest";

import { formatReleaseNotesBody } from "../src/format-release-notes-body.js";
import { mockedReleaseNotesBodies } from "./fixtures/mocked-release-notes-bodies.js";

it.each(mockedReleaseNotesBodies)(
  "should format $body in Markdown",
  ({
    body,
    formattedBodyForGitHubRelease,
    formattedBodyForChangelog,
    formattedBodyForPullRequest
  }) => {
    expect(formatReleaseNotesBody(body, { headingLevel: 2, includeFullChangelog: true })).toBe(
      formattedBodyForGitHubRelease
    );
    expect(formatReleaseNotesBody(body, { headingLevel: 3, includeFullChangelog: true })).toBe(
      formattedBodyForChangelog
    );
    expect(formatReleaseNotesBody(body, { headingLevel: 6, includeFullChangelog: false })).toBe(
      formattedBodyForPullRequest
    );
  }
);
