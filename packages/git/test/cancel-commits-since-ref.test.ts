import { addErrorToContext, setLogger } from "@release-change/logger";
import { formatDetailedError, runCommandSync } from "@release-change/shared";
import { expect, it, vi } from "vitest";

import { cancelCommitsSinceRef } from "../src/index.js";
import { mockedContext } from "./fixtures/mocked-context.js";
import { mockedCwd } from "./fixtures/mocked-cwd.js";
import { mockedLogger } from "./fixtures/mocked-logger.js";

const mockedCommitRef = "0123456789abcdefg";

vi.mock("@release-change/shared", () => ({
  formatDetailedError: vi.fn(),
  formatOutputFromCommandResult: vi.fn(),
  runCommandSync: vi.fn()
}));
vi.mock("@release-change/logger", () => ({ setLogger: vi.fn(), addErrorToContext: vi.fn() }));
vi.mocked(setLogger).mockReturnValue(mockedLogger);

it("should throw an error if the commit ref is empty", () => {
  const expectedError = new Error(
    "Failed to cancel commits: The commit reference must not be empty.",
    {
      cause: {
        title: "Failed to cancel commits",
        message: "The commit reference must not be empty.",
        details: {
          output: "commitRef: "
        }
      }
    }
  );
  vi.mocked(formatDetailedError).mockReturnValue(expectedError);
  expect(() => cancelCommitsSinceRef("", mockedContext)).toThrow(expectedError);
});
it("should throw an error if the `git reset --hard` command is run and fails", () => {
  const expectedOutput = "status: 128\n\nstdout: \n\nstderr: Some error message.";
  const expectedError = new Error(
    "Failed to run the `git reset` command: The command failed with status 128.",
    {
      cause: {
        title: "Failed to run the `git reset` command",
        message: "The command failed with status 128.",
        details: {
          output: expectedOutput,
          command: `git reset --hard ${mockedCommitRef}`
        }
      }
    }
  );
  vi.mocked(runCommandSync).mockImplementation(() => {
    throw expectedError;
  });
  expect(() => cancelCommitsSinceRef(mockedCommitRef, mockedContext)).toThrow(expectedError);
  expect(mockedLogger.logError).toHaveBeenCalledWith(
    `Failed to cancel the commits since ${mockedCommitRef}.`
  );
  expect(addErrorToContext).toHaveBeenCalledWith(expectedError, mockedContext);
});
it("should run the `git reset --hard` command", () => {
  const mockedCommand = vi
    .mocked(runCommandSync)
    .mockReturnValue({ status: 0, stdout: "", stderr: "" });
  cancelCommitsSinceRef(mockedCommitRef, mockedContext);
  expect(mockedCommand).toHaveBeenCalledWith("git", ["reset", "--hard", mockedCommitRef], {
    cwd: mockedCwd
  });
  expect(mockedLogger.logInfo).toHaveBeenCalledWith(`Commits since ${mockedCommitRef} cancelled.`);
});
