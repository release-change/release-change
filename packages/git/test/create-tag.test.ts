import { setLogger } from "@release-change/logger";
import { formatDetailedError, runCommandSync } from "@release-change/shared";
import { describe, expect, it, vi } from "vitest";

import { createTag } from "../src/index.js";
import { mockedLogger } from "./fixtures/mocked-logger.js";
import { mockedNextReleases } from "./fixtures/mocked-next-releases.js";

const mockedCommitRef = "0123456789abcdef0123456789abcdef01234567";

vi.mock("@release-change/shared", () => ({
  formatDetailedError: vi.fn(),
  runCommandSync: vi.fn()
}));
vi.mock("@release-change/logger", () => ({ setLogger: vi.fn() }));
vi.mocked(setLogger).mockReturnValue(mockedLogger);

describe.each(mockedNextReleases)("for $packageName", ({ packageName, nextRelease }) => {
  const { gitTag } = nextRelease;
  it("should throw an error if the commit reference is not defined", () => {
    const expectedError = new Error(
      "Failed to create the Git tag: The commit reference must not be empty.",
      {
        cause: {
          title: "Failed to create the Git tag",
          message: "The commit reference must not be empty.",
          details: {
            output: "commitRef: "
          }
        }
      }
    );
    vi.mocked(formatDetailedError).mockReturnValue(expectedError);
    expect(() => createTag(nextRelease, "")).toThrow(expectedError);
  });
  it("should throw an error if the `git tag` command is run and fails", () => {
    const expectedOutput = "status: 128\n\nstdout: \n\nstderr: Some error message.";
    const expectedError = new Error(
      "Failed to run the `git tag` command: The command failed with status 128.",
      {
        cause: {
          title: "Failed to run the `git tag` command",
          message: "The command failed with status 128.",
          details: {
            output: expectedOutput,
            command: `git tag ${gitTag} -m ${gitTag} ${mockedCommitRef}`
          }
        }
      }
    );
    vi.mocked(runCommandSync).mockImplementation(() => {
      throw expectedError;
    });
    expect(() => createTag(nextRelease, mockedCommitRef)).toThrow(expectedError);
    expect(mockedLogger.logError).toHaveBeenCalledWith(
      `Failed to create Git tag ${gitTag} for ${packageName}.`
    );
  });
  it("should run the `git tag` command", () => {
    const mockedCommand = vi
      .mocked(runCommandSync)
      .mockReturnValue({ status: 0, stdout: "", stderr: "" });
    createTag(nextRelease, mockedCommitRef);
    expect(mockedCommand).toHaveBeenCalledWith("git", [
      "tag",
      gitTag,
      "-m",
      gitTag,
      mockedCommitRef
    ]);
    expect(mockedLogger.logSuccess).toHaveBeenCalledWith(
      `Created Git tag ${gitTag} for ${packageName}.`
    );
  });
});
