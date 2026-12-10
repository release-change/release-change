import fs from "node:fs";

import { getPackageName } from "@release-change/get-packages";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { createChangelogFile } from "../src/create-changelog-file.js";
import { updateChangelogFile } from "../src/index.js";
import { prepareReleaseNotesBodyFormatting } from "../src/prepare-release-notes-body-formatting.js";
import { mockedChangelogFiles } from "./fixtures/mocked-changelog-files.js";
import { mockedContext } from "./fixtures/mocked-context.js";

vi.mock("@release-change/get-packages", () => ({ getPackageName: vi.fn() }));
vi.mock("../src/create-changelog-file.js", () => ({ createChangelogFile: vi.fn() }));
vi.mock("../src/prepare-release-notes-body-formatting.js", () => ({
  prepareReleaseNotesBodyFormatting: vi.fn()
}));

beforeEach(() => {
  vi.spyOn(fs, "existsSync").mockReturnValue(true);
});

describe.each(mockedChangelogFiles)(
  "for $nextRelease.name",
  ({
    nextRelease,
    packageName,
    path,
    releaseNotesBody,
    releaseNotesBodyWithoutChangelog,
    formattedReleaseNotesBody,
    existingChangelogFile,
    expectedUpdatedChangelogFile
  }) => {
    it("should write a new changelog file", () => {
      vi.spyOn(fs, "existsSync").mockReturnValue(false);
      vi.mocked(getPackageName).mockReturnValue(packageName);
      updateChangelogFile(nextRelease, releaseNotesBodyWithoutChangelog, mockedContext.cwd);
      expect(createChangelogFile).toHaveBeenCalledWith(
        path,
        `# ${packageName}\n\n## 1.0.0\n\n`,
        releaseNotesBodyWithoutChangelog
      );
    });
    it("should write a new changelog file if the existing one is empty", () => {
      vi.spyOn(fs, "existsSync").mockReturnValue(true);
      vi.spyOn(fs, "readFileSync").mockReturnValue("");
      vi.mocked(getPackageName).mockReturnValue(packageName);
      updateChangelogFile(nextRelease, releaseNotesBodyWithoutChangelog, mockedContext.cwd);
      expect(createChangelogFile).toHaveBeenCalledWith(
        path,
        `# ${packageName}\n\n## 1.0.0\n\n`,
        releaseNotesBodyWithoutChangelog
      );
    });
    it("should update an existing changelog file", () => {
      const mockedSpyOn = vi
        .spyOn(fs, "writeFileSync")
        .mockImplementation((_path, _expectedUpdatedChangelogFile) => undefined);
      vi.spyOn(fs, "existsSync").mockReturnValue(true);
      vi.spyOn(fs, "readFileSync").mockReturnValue(existingChangelogFile);
      vi.mocked(getPackageName).mockReturnValue(packageName);
      vi.mocked(prepareReleaseNotesBodyFormatting).mockReturnValue(formattedReleaseNotesBody);
      updateChangelogFile(nextRelease, releaseNotesBody, mockedContext.cwd);
      expect(mockedSpyOn).toHaveBeenCalledWith(path, expectedUpdatedChangelogFile);
      expect(prepareReleaseNotesBodyFormatting).toHaveBeenCalledWith(releaseNotesBody, "changelog");
    });
  }
);
