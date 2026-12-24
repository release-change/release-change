import type { Context } from "@release-change/shared";

import fs from "node:fs";

import { setLogger } from "@release-change/logger";
import { formatDetailedError, runCommand } from "@release-change/shared";
import { afterEach, assert, describe, expect, it, vi } from "vitest";

import { getAuthToken } from "../src/get-auth-token.js";
import { publishToRegistry } from "../src/index.js";
import { removeAuthToken } from "../src/remove-auth-token.js";
import { setAuthToken } from "../src/set-auth-token.js";
import { mockedContext, mockedContextWithAuthToken } from "./fixtures/mocked-context.js";
import { mockedLogger } from "./fixtures/mocked-logger.js";
import { mockedPackagePublishingSet } from "./fixtures/mocked-package-publishing-set.js";

vi.mock("@release-change/shared", () => ({
  formatDetailedError: vi.fn(),
  formatOutputFromCommandResult: vi.fn(),
  runCommand: vi.fn(),
  WORKSPACE_NAME: "release-change"
}));
vi.mock("@release-change/logger", () => ({ setLogger: vi.fn() }));
vi.mock("../src/get-auth-token.js", () => ({ getAuthToken: vi.fn() }));
vi.mock("../src/get-npmrc-file.js", () => ({ getNpmrcFile: vi.fn() }));
vi.mock("../src/set-auth-token.js", () => ({ setAuthToken: vi.fn() }));
vi.mock("../src/remove-auth-token.js", () => ({ removeAuthToken: vi.fn() }));
vi.mocked(setLogger).mockReturnValue(mockedLogger);
vi.mocked(getAuthToken).mockImplementation(() => undefined);
vi.spyOn(fs, "existsSync").mockReturnValue(true);
vi.spyOn(fs, "writeFileSync").mockImplementation(() => undefined);
vi.spyOn(fs, "rmSync").mockImplementation(() => undefined);

afterEach(() => {
  vi.clearAllMocks();
});

describe.each(mockedPackagePublishingSet)(
  "for package $name and version $version",
  packagePublishing => {
    const { name, packageManifestName, pathname, version, packageManager, args, npmTag } =
      packagePublishing;
    const packageName = name || "root";
    const mockedCwd = pathname === "." ? mockedContext.cwd : `${mockedContext.cwd}/${pathname}`;
    const mockedOptions = {
      cwd: mockedCwd,
      env: mockedContext.env
    };
    const commandName = `${packageManager} ${packageManager === "yarn" ? "npm" : "publish"}`;
    it("should throw an error if the auth token is not defined", async () => {
      const expectedError = new Error(
        "Failed to publish to the NPM registry: The auth token context could not be loaded.",
        {
          cause: {
            title: "Failed to publish to the NPM registry",
            message: "The auth token context could not be loaded.",
            details: {
              output: "authToken: undefined"
            }
          }
        }
      );
      vi.mocked(formatDetailedError).mockReturnValue(expectedError);
      await expect(publishToRegistry(packagePublishing, mockedContext)).rejects.toThrow(
        expectedError
      );
      expect(formatDetailedError).toHaveBeenCalledWith(expectedError.cause);
    });
    it("should throw an error if the publish command fails", async () => {
      const expectedOutput = "status: 128\n\nstdout: \n\nstderr: Some error message.";
      const expectedError = new Error(
        `Failed to run the \`${commandName}\` command: The command failed with exit code 128.`,
        {
          cause: {
            title: `Failed to run the \`${commandName}\` command`,
            message: "The command failed with exit code 128.",
            details: {
              output: expectedOutput,
              command: `${packageManager} ${args.join(" ")}`
            }
          }
        }
      );
      const mockedCommand = vi.mocked(runCommand);
      if (packageManager === "pnpm") {
        mockedCommand.mockResolvedValueOnce({ status: 0, stdout: "", stderr: "" });
      }
      mockedCommand.mockRejectedValueOnce(expectedError);
      await expect(
        publishToRegistry(packagePublishing, mockedContextWithAuthToken)
      ).rejects.toThrow(expectedError);
      expect(mockedCommand).toHaveBeenCalledWith(packageManager, args, mockedOptions);
      expect(mockedLogger.logError).toHaveBeenCalledWith(
        `Failed to publish release ${version} of ${packageName} package to the NPM registry.`
      );
    });
    if (packageManager === "pnpm") {
      it("should not call `setAuthToken()` nor `removeAuthToken()` when the package manager is `pnpm`", async () => {
        vi.mocked(runCommand).mockResolvedValue({ status: 0, stdout: "", stderr: "" });
        const mockedSetAuthToken = vi.mocked(setAuthToken).mockImplementation(() => undefined);
        const mockedRemoveAuthToken = vi
          .mocked(removeAuthToken)
          .mockImplementation(() => undefined);
        await publishToRegistry(packagePublishing, mockedContextWithAuthToken);
        expect(mockedSetAuthToken).not.toHaveBeenCalled();
        expect(mockedRemoveAuthToken).not.toHaveBeenCalled();
      });
      it.each([{}, { NPM_TOKEN: "" }])(
        "should not run `pnpm config` when no NPM token is provided",
        async env => {
          vi.mocked(runCommand).mockResolvedValue({ status: 0, stdout: "", stderr: "" });
          await publishToRegistry(packagePublishing, { ...mockedContextWithAuthToken, env });
          expect(runCommand).not.toHaveBeenCalledWith(
            "pnpm",
            expect.arrayContaining(["config", "set"]),
            mockedOptions
          );
          expect(runCommand).not.toHaveBeenCalledWith(
            "pnpm",
            expect.arrayContaining(["config", "delete"]),
            mockedOptions
          );
          expect(runCommand).toHaveBeenCalledTimes(1);
          expect(mockedLogger.logInfo).toHaveBeenCalledWith(
            "No NPM token provided (`NPM_TOKEN` is missing or empty); relying on OIDC trusted publishing."
          );
        }
      );
      it("should throw an error if the `pnpm config set` command fails", async () => {
        const expectedOutput = "status: 128\n\nstdout: \n\nstderr: Some error message.";
        const expectedError = new Error(
          "Failed to run the `pnpm config` command: The command failed with exit code 128.",
          {
            cause: {
              title: "Failed to run the `pnpm config` command",
              message: "The command failed with exit code 128.",
              details: {
                output: expectedOutput,
                command: `pnpm config set "//registry.npmjs.org/:_authToken" "$NPM_TOKEN"`
              }
            }
          }
        );
        vi.mocked(runCommand).mockRejectedValue(expectedError);
        await expect(
          publishToRegistry(packagePublishing, mockedContextWithAuthToken)
        ).rejects.toThrow(expectedError);
        expect(mockedLogger.logError).toHaveBeenCalledWith(
          "Failed to configure pnpm with the NPM token."
        );
      });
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
        vi.mocked(runCommand)
          .mockResolvedValueOnce({ status: 0, stdout: "", stderr: "" })
          .mockResolvedValueOnce({ status: 0, stdout: "", stderr: "" })
          .mockRejectedValueOnce(expectedError);
        await expect(
          publishToRegistry(packagePublishing, mockedContextWithAuthToken)
        ).rejects.toThrow(expectedError);
        expect(mockedLogger.logError).toHaveBeenCalledWith(
          "Failed to remove the NPM token from pnpm configuration."
        );
      });
      it("should run `pnpm config set` when the package manager is `pnpm`", async () => {
        vi.mocked(runCommand).mockResolvedValue({ status: 0, stdout: "", stderr: "" });
        await publishToRegistry(packagePublishing, mockedContextWithAuthToken);
        expect(runCommand).toHaveBeenNthCalledWith(
          1,
          "pnpm",
          ["config", "set", "//registry.npmjs.org/:_authToken", "token"],
          mockedOptions
        );
      });
      it("should run `pnpm config delete` when the package manager is `pnpm`", async () => {
        vi.mocked(runCommand).mockResolvedValue({ status: 0, stdout: "", stderr: "" });
        await publishToRegistry(packagePublishing, mockedContextWithAuthToken);
        expect(runCommand).toHaveBeenNthCalledWith(
          3,
          "pnpm",
          ["config", "delete", "//registry.npmjs.org/:_authToken"],
          mockedOptions
        );
      });
    } else {
      it("should not run `pnpm config` when the package manager is not `pnpm`", async () => {
        vi.mocked(runCommand).mockResolvedValue({ status: 0, stdout: "", stderr: "" });
        await publishToRegistry(packagePublishing, mockedContextWithAuthToken);
        expect(runCommand).not.toHaveBeenCalledWith(
          "pnpm",
          ["config", "set", "//registry.npmjs.org/:_authToken", "$NPM_TOKEN"],
          mockedOptions
        );
        expect(runCommand).not.toHaveBeenCalledWith(
          "pnpm",
          ["config", "delete", "//registry.npmjs.org/:_authToken"],
          mockedOptions
        );
      });
      it.each([{}, { NPM_TOKEN: "" }])(
        "should not call `setAuthToken()` nor `removeAuthToken()` when no NPM token is provided",
        async env => {
          vi.mocked(runCommand).mockResolvedValue({ status: 0, stdout: "", stderr: "" });
          await publishToRegistry(packagePublishing, {
            ...mockedContext,
            env,
            authToken: { fileExists: false, authTokenExists: false }
          });
          expect(setAuthToken).not.toHaveBeenCalled();
          expect(removeAuthToken).not.toHaveBeenCalled();
          expect(mockedLogger.logInfo).toHaveBeenCalledWith(
            "No NPM token provided (`NPM_TOKEN` is missing or empty); relying on OIDC trusted publishing."
          );
        }
      );
      it("should not call `setAuthToken()` nor `removeAuthToken()` when the `.npmrc` or `.yarnrc.yml` file already exists and sets auth token", async () => {
        vi.mocked(runCommand).mockResolvedValue({ status: 0, stdout: "", stderr: "" });
        const mockedSetAuthToken = vi.mocked(setAuthToken).mockImplementation(() => undefined);
        const mockedRemoveAuthToken = vi
          .mocked(removeAuthToken)
          .mockImplementation(() => undefined);
        await publishToRegistry(packagePublishing, mockedContextWithAuthToken);
        expect(mockedSetAuthToken).not.toHaveBeenCalled();
        expect(mockedRemoveAuthToken).not.toHaveBeenCalled();
      });
      it("should call `setAuthToken()` and `removeAuthToken()` when the `.npmrc` or `.yarnrc.yml` file does not exist", async () => {
        vi.mocked(runCommand).mockResolvedValue({ status: 0, stdout: "", stderr: "" });
        const mockedSetAuthToken = vi.mocked(setAuthToken).mockImplementation(() => undefined);
        const mockedRemoveAuthToken = vi
          .mocked(removeAuthToken)
          .mockImplementation(() => undefined);
        await publishToRegistry(packagePublishing, {
          ...mockedContext,
          authToken: {
            fileExists: false,
            authTokenExists: false
          }
        });
        expect(mockedSetAuthToken).toHaveBeenCalled();
        expect(mockedRemoveAuthToken).toHaveBeenCalled();
      });
      it("should call `setAuthToken()` and `removeAuthToken()` when the `.npmrc` or `.yarnrc.yml` file does not set auth token", async () => {
        vi.mocked(runCommand).mockResolvedValue({ status: 0, stdout: "", stderr: "" });
        const mockedSetAuthToken = vi.mocked(setAuthToken).mockImplementation(() => undefined);
        const mockedRemoveAuthToken = vi
          .mocked(removeAuthToken)
          .mockImplementation(() => undefined);
        await publishToRegistry(packagePublishing, {
          ...mockedContext,
          authToken: {
            fileExists: true,
            authTokenExists: false
          }
        });
        expect(mockedSetAuthToken).toHaveBeenCalled();
        expect(mockedRemoveAuthToken).toHaveBeenCalled();
      });
    }
    it(`should run the \`${commandName}\` command with the appropriate flags`, async () => {
      const context: Context = mockedContextWithAuthToken;
      const mockedCommand = vi
        .mocked(runCommand)
        .mockResolvedValue({ status: 0, stdout: "", stderr: "" });
      await publishToRegistry(packagePublishing, context);
      expect(mockedCommand).toHaveBeenCalledWith(packageManager, args, mockedOptions);
      expect(mockedLogger.logSuccess).toHaveBeenCalledWith(
        `Published release ${version} of ${packageName} package to the NPM registry on ${
          npmTag || "default"
        } channel.`
      );
      assert.deepNestedInclude(context.releaseInfos, {
        type: "npm",
        name: `NPM (${npmTag ?? "latest"} distribution tag)`,
        url: `https://www.npmjs.com/package/${packageManifestName}/v/${version}`
      });
    });
  }
);
