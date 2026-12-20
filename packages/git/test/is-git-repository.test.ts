import { addErrorToContext, isDetailedError, setLogger } from "@release-change/logger";
import { runCommand } from "@release-change/shared";
import { afterEach, expect, it, vi } from "vitest";

import { isGitRepository } from "../src/is-git-repository.js";
import { mockedContext } from "./fixtures/mocked-context.js";
import { mockedCwd } from "./fixtures/mocked-cwd.js";
import { mockedLogger } from "./fixtures/mocked-logger.js";

vi.mock("@release-change/shared", () => ({ runCommand: vi.fn() }));
vi.mock("@release-change/logger", () => ({
  setLogger: vi.fn(),
  addErrorToContext: vi.fn(),
  isDetailedError: vi.fn(),
  checkErrorType: vi.fn()
}));
vi.mocked(setLogger).mockReturnValue(mockedLogger);

afterEach(() => {
  vi.clearAllMocks();
  process.exitCode = undefined;
});

it("should throw an error and exit if the `git rev-parse` command fails", async () => {
  const mockedProcessExit = vi.spyOn(process, "exit").mockImplementation(code => {
    throw new Error(`process.exit(${code})`);
  });
  const expectedError = new Error(
    "Failed to run the `git rev-parse` command: The command could not be started: Some error.",
    {
      cause: {
        title: "Failed to run the `git rev-parse` command",
        message: "The command could not be started: Some error.",
        details: {
          output: "status: null\n\nstdout: \n\nstderr: ",
          command: "git rev-parse --git-dir"
        }
      }
    }
  );
  vi.mocked(runCommand).mockRejectedValue(expectedError);
  process.exitCode = 1;
  await expect(isGitRepository(mockedContext, mockedLogger)).rejects.toThrow("process.exit(1)");
  expect(mockedLogger.logError).toHaveBeenCalled();
  expect(mockedProcessExit).toHaveBeenCalledWith(1);
  expect(addErrorToContext).toHaveBeenCalledWith(expectedError, mockedContext);
});
it("should exit if the `git rev-parse` command fails with a status other than 128", async () => {
  const mockedProcessExit = vi.spyOn(process, "exit").mockImplementation(code => {
    throw new Error(`process.exit(${code})`);
  });
  const expectedError = new Error(
    "Failed to run the `git rev-parse` command: The command failed with status 1.",
    {
      cause: {
        title: "Failed to run the `git rev-parse` command",
        message: "The command failed with status 1.",
        details: {
          output: "status: 1\n\nstdout: \n\nstderr: Some error",
          command: "git rev-parse --git-dir"
        }
      }
    }
  );
  vi.mocked(runCommand).mockRejectedValue(expectedError);
  await expect(isGitRepository(mockedContext, mockedLogger)).rejects.toThrow("process.exit(1)");
  expect(mockedProcessExit).toHaveBeenCalledWith(1);
});
it("should return `false` and restore the exit code if the `git rev-parse` command fails with the 128 status", async () => {
  const mockedProcessExit = vi.spyOn(process, "exit").mockImplementation(() => {
    return undefined as never;
  });
  const expectedError = new Error(
    "Failed to run the `git rev-parse` command: The command failed with status 128.",
    {
      cause: {
        title: "Failed to run the `git rev-parse` command",
        message: "The command failed with status 128.",
        details: {
          output: "status: 128\n\nstdout: \n\nstderr: fatal: not a git repository",
          command: "git rev-parse --git-dir"
        }
      }
    }
  );
  vi.mocked(isDetailedError).mockReturnValue(true);
  vi.mocked(runCommand).mockRejectedValue(expectedError);
  process.exitCode = undefined;
  expect(await isGitRepository(mockedContext, mockedLogger)).toBe(false);
  expect(process.exitCode).toBeUndefined();
  expect(mockedLogger.logError).not.toHaveBeenCalled();
  expect(mockedProcessExit).not.toHaveBeenCalled();
});
it("should return `false` if it is not a Git repository", async () => {
  vi.mocked(runCommand).mockResolvedValue({
    status: 0,
    stdout: "",
    stderr: ""
  });
  expect(await isGitRepository(mockedContext, mockedLogger)).toBe(false);
  expect(runCommand).toHaveBeenCalledWith("git", ["rev-parse", "--git-dir"], { cwd: mockedCwd });
});
it("should return `true` if it is a Git repository", async () => {
  vi.mocked(runCommand).mockResolvedValue({
    status: 0,
    stdout: ".git",
    stderr: ""
  });
  expect(await isGitRepository(mockedContext, mockedLogger)).toBe(true);
  expect(runCommand).toHaveBeenCalledWith("git", ["rev-parse", "--git-dir"], { cwd: mockedCwd });
});
