import { addErrorToContext, setLogger } from "@release-change/logger";
import { runCommand } from "@release-change/shared";
import { afterEach, expect, it, vi } from "vitest";

import { checkRepository } from "../src/index.js";
import { mockedContext } from "./fixtures/mocked-context.js";
import { mockedCwd } from "./fixtures/mocked-cwd.js";
import { mockedLogger } from "./fixtures/mocked-logger.js";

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

vi.mock("@release-change/shared", () => ({ runCommand: vi.fn() }));
vi.mock("@release-change/logger", () => ({ setLogger: vi.fn(), addErrorToContext: vi.fn() }));
vi.mocked(setLogger).mockReturnValue(mockedLogger);

afterEach(() => {
  vi.clearAllMocks();
  process.exitCode = undefined;
});

it("should throw an error if the `git rev-parse` command fails", async () => {
  const mockedProcessExit = vi.spyOn(process, "exit").mockImplementation(code => {
    throw new Error(`process.exit(${code})`);
  });
  vi.mocked(runCommand).mockRejectedValue(expectedError);
  process.exitCode = 128;
  await expect(checkRepository(mockedContext, mockedLogger)).rejects.toThrow("process.exit(128)");
  expect(mockedLogger.logError).toHaveBeenCalledWith(
    "The current directory is not a Git repository."
  );
  expect(mockedProcessExit).toHaveBeenCalledWith(128);
  expect(addErrorToContext).toHaveBeenCalledWith(expectedError, mockedContext);
});
it("should exit with code 1 if the `git rev-parse` command fails and no exit code is set", async () => {
  vi.spyOn(process, "exit").mockImplementation(code => {
    throw new Error(`process.exit(${code})`);
  });
  vi.mocked(runCommand).mockRejectedValue(expectedError);
  await expect(checkRepository(mockedContext, mockedLogger)).rejects.toThrow("process.exit(1)");
});
it("should not call `process.exit()` if this is a Git repository", async () => {
  const mockedProcessExit = vi.spyOn(process, "exit").mockImplementation(() => {
    return undefined as never;
  });
  vi.mocked(runCommand).mockResolvedValue({
    status: 0,
    stdout: ".git",
    stderr: ""
  });
  process.exitCode = 0;
  expect(await checkRepository(mockedContext, mockedLogger)).toBe(0);
  expect(runCommand).toHaveBeenCalledWith("git", ["rev-parse", "--git-dir"], { cwd: mockedCwd });
  expect(mockedProcessExit).not.toHaveBeenCalled();
});
