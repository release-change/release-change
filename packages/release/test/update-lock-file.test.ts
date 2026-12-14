import type { PackageManager } from "@release-change/get-packages";

import fs from "node:fs";

import {
  formatDetailedError,
  formatOutputFromCommandResult,
  runCommand,
  runCommandSync
} from "@release-change/shared";
import { afterEach, describe, expect, it, vi } from "vitest";

import { updateLockFile } from "../src/update-lock-file.js";
import { mockedContext } from "./fixtures/mocked-context-update.js";
import { mockedNextReleases } from "./fixtures/mocked-next-releases-update.js";

const mockedPackageManagerCommands: { command: "npm" | "pnpm" | "yarn"; args: string[] }[] = [
  { command: "pnpm", args: ["install", "--lockfile-only"] },
  { command: "yarn", args: ["install", "--mode=update-lockfile", "--no-immutable"] },
  { command: "npm", args: ["install", "--package-lock-only", "--ignore-scripts"] }
];

vi.mock("@release-change/shared", () => ({
  formatDetailedError: vi.fn(),
  formatOutputFromCommandResult: vi.fn(),
  runCommand: vi.fn(),
  runCommandSync: vi.fn(),
  WORKSPACE_NAME: "release-change"
}));

afterEach(() => {
  vi.clearAllMocks();
});

describe.each(mockedNextReleases)("for $packageName", ({ packageManifestPath, nextRelease }) => {
  it("should throw an error and restore the `package.json` file if the package manager is not found", async () => {
    const expectedError = new Error(
      "Failed to update the lock file: The package manager is not found or is not one of those supported (npm, pnpm or yarn).",
      {
        cause: {
          title: "Failed to update the lock file",
          message:
            "The package manager is not found or is not one of those supported (npm, pnpm or yarn).",
          details: {
            output: "packageManager: null"
          }
        }
      }
    );
    const mockedCommand = vi
      .mocked(runCommandSync)
      .mockReturnValue({ status: 0, stdout: "", stderr: "" });
    vi.mocked(formatDetailedError).mockReturnValue(expectedError);
    await expect(updateLockFile(nextRelease, mockedContext, null)).rejects.toThrow(expectedError);
    expect(mockedCommand).toHaveBeenCalledWith("git", ["restore", packageManifestPath]);
  });
  it("should throw an error and restore the `package.json` file if the package manager is not supported", async () => {
    const expectedError = new Error(
      "Failed to update the lock file: The package manager is not found or is not one of those supported (npm, pnpm or yarn).",
      {
        cause: {
          title: "Failed to update the lock file",
          message:
            "The package manager is not found or is not one of those supported (npm, pnpm or yarn).",
          details: {
            output: "packageManager: non-existing"
          }
        }
      }
    );
    const mockedCommand = vi
      .mocked(runCommandSync)
      .mockReturnValue({ status: 0, stdout: "", stderr: "" });
    vi.mocked(formatDetailedError).mockReturnValue(expectedError);
    await expect(
      updateLockFile(nextRelease, mockedContext, "non-existing" as PackageManager)
    ).rejects.toThrow(expectedError);
    expect(mockedCommand).toHaveBeenCalledWith("git", ["restore", packageManifestPath]);
  });
  describe.each(mockedPackageManagerCommands)(
    "for `$command` with $args",
    async ({ command, args }) => {
      it("should throw an error if the command fails", async () => {
        const expectedOutput = `status: 128\n\nstdout: \n\nstderr: No package found in the workspace with name "some-package"`;
        const expectedError = new Error(
          `Failed to run the \`${command} install\` command: The command failed with status 128.`,
          {
            cause: {
              title: `Failed to run the \`${command} install\` command`,
              message: "The command failed with status 128.",
              details: {
                output: expectedOutput,
                command: `${command} ${args.join(" ")}`
              }
            }
          }
        );
        const mockedCommand = vi.mocked(runCommand).mockResolvedValue({
          status: 128,
          stdout: "",
          stderr: `No package found in the workspace with name "some-package"`
        });
        vi.spyOn(fs, "existsSync").mockReturnValue(true);
        vi.mocked(formatOutputFromCommandResult).mockReturnValue(expectedOutput);
        vi.mocked(formatDetailedError).mockReturnValue(expectedError);
        await expect(updateLockFile(nextRelease, mockedContext, command)).rejects.toThrow(
          expectedError
        );
        expect(mockedCommand).toHaveBeenCalledWith(command, args, { cwd: "/fake/path" });
      });
      it("should not run the command if the lock file does not exist", async () => {
        vi.spyOn(fs, "existsSync").mockReturnValue(false);
        const mockedCommand = vi
          .mocked(runCommand)
          .mockResolvedValue({ status: 0, stdout: "", stderr: "" });
        await updateLockFile(nextRelease, mockedContext, command);
        expect(mockedCommand).not.toHaveBeenCalled();
      });
      it("should run the command if the lock file exists", async () => {
        vi.spyOn(fs, "existsSync").mockReturnValue(true);
        const mockedCommand = vi
          .mocked(runCommand)
          .mockResolvedValue({ status: 0, stdout: "", stderr: "" });
        await updateLockFile(nextRelease, mockedContext, command);
        expect(mockedCommand).toHaveBeenCalledWith(command, args, { cwd: "/fake/path" });
      });
    }
  );
});
