import { addErrorToContext, setLogger } from "@release-change/logger";
import { formatDetailedError, runCommandSync } from "@release-change/shared";
import { expect, it, vi } from "vitest";

import { deleteBranch } from "../src/index.js";
import { mockedContext } from "./fixtures/mocked-context.js";
import { mockedCwd } from "./fixtures/mocked-cwd.js";
import { mockedLogger } from "./fixtures/mocked-logger.js";
import { mockedReleaseBranch } from "./fixtures/mocked-release-branch.js";

vi.mock("@release-change/shared", () => ({
  formatDetailedError: vi.fn(),
  runCommandSync: vi.fn()
}));
vi.mock("@release-change/logger", () => ({ setLogger: vi.fn(), addErrorToContext: vi.fn() }));
vi.mocked(setLogger).mockReturnValue(mockedLogger);

it("should throw an error if the branch name is empty", () => {
  const expectedError = new Error("Failed to delete a branch: The branch name must not be empty.", {
    cause: {
      title: "Failed to delete a branch",
      message: "The branch name must not be empty.",
      details: {
        output: "branch: "
      }
    }
  });
  vi.mocked(formatDetailedError).mockReturnValue(expectedError);
  expect(() => deleteBranch("", mockedContext)).toThrow(expectedError);
});
it("should throw an error if the `git branch` command is run and fails", () => {
  const expectedOutput = "status: 128\n\nstdout: \n\nstderr: Some error message.";
  const expectedError = new Error(
    "Failed to run the `git reset` command: The command failed with status 128.",
    {
      cause: {
        title: "Failed to run the `git reset` command",
        message: "The command failed with status 128.",
        details: {
          output: expectedOutput,
          command: `git branch -D ${mockedReleaseBranch}`
        }
      }
    }
  );
  vi.mocked(runCommandSync).mockImplementation(() => {
    throw expectedError;
  });
  expect(() => deleteBranch(mockedReleaseBranch, mockedContext)).toThrow(expectedError);
  expect(mockedLogger.logError).toHaveBeenCalledWith(
    `Failed to delete branch ${mockedReleaseBranch}.`
  );
  expect(addErrorToContext).toHaveBeenCalledWith(expectedError, mockedContext);
});
it("should run the `git branch` command", () => {
  const mockedCommand = vi
    .mocked(runCommandSync)
    .mockReturnValue({ status: 0, stdout: "", stderr: "" });
  deleteBranch(mockedReleaseBranch, mockedContext);
  expect(mockedCommand).toHaveBeenCalledWith("git", ["branch", "-D", mockedReleaseBranch], {
    cwd: mockedCwd
  });
  expect(mockedLogger.logInfo).toHaveBeenCalledWith(`Deleted branch ${mockedReleaseBranch}.`);
});
