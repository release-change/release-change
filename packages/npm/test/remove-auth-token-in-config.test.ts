import { setLogger } from "@release-change/logger";
import { runCommand } from "@release-change/shared";
import { describe, expect, it, vi } from "vitest";

import { removeAuthTokenInConfig } from "../src/remove-auth-token-in-config.js";
import { mockedContext } from "./fixtures/mocked-context.js";
import { mockedLogger } from "./fixtures/mocked-logger.js";
import { mockedPackagePublishingSet } from "./fixtures/mocked-package-publishing-set.js";

vi.mock("@release-change/shared", () => ({
  formatDetailedError: vi.fn(),
  formatOutputFromCommandResult: vi.fn(),
  runCommand: vi.fn(),
  WORKSPACE_NAME: "release-change"
}));
vi.mock("@release-change/logger", () => ({ setLogger: vi.fn() }));
vi.mocked(setLogger).mockReturnValue(mockedLogger);

describe.each(mockedPackagePublishingSet)(
  "for package $name and version $version",
  packagePublishing => {
    const { pathname } = packagePublishing;
    const mockedCwd = pathname === "." ? mockedContext.cwd : `${mockedContext.cwd}/${pathname}`;
    const mockedOptions = {
      cwd: mockedCwd,
      env: mockedContext.env
    };
    it("should not run `pnpm config delete` if the package manager is `npm`", async () => {
      await removeAuthTokenInConfig("npm", pathname, mockedContext);
      expect(runCommand).not.toHaveBeenCalled();
    });
    it("should not run `pnpm config delete` if the package manager is `yarn`", async () => {
      await removeAuthTokenInConfig("yarn", pathname, mockedContext);
      expect(runCommand).not.toHaveBeenCalled();
    });
    describe("for `pnpm`", () => {
      it("should throw an error if the `pnpm config delete` command fails", async () => {
        const expectedOutput = "status: 128\n\nstdout: \n\nstderr: Some error message.";
        const expectedError = new Error(
          "Failed to run the `pnpm config` command: The command failed with exit code 128.",
          {
            cause: {
              title: "Failed to run the `pnpm config` command",
              message: "The command failed with exit code 128.",
              details: {
                output: expectedOutput,
                command: `pnpm config delete "//registry.npmjs.org/:_authToken"`
              }
            }
          }
        );
        vi.mocked(runCommand).mockRejectedValue(expectedError);
        await expect(removeAuthTokenInConfig("pnpm", pathname, mockedContext)).rejects.toThrow(
          expectedError
        );
        expect(mockedLogger.logError).toHaveBeenCalledWith(
          "Failed to remove NPM auth token from pnpm configuration."
        );
      });
      it("should run `pnpm config delete`", async () => {
        vi.mocked(runCommand).mockResolvedValue({ status: 0, stdout: "", stderr: "" });
        await removeAuthTokenInConfig("pnpm", pathname, mockedContext);
        expect(runCommand).toHaveBeenCalledWith(
          "pnpm",
          ["config", "delete", "//registry.npmjs.org/:_authToken"],
          mockedOptions
        );
      });
    });
  }
);
