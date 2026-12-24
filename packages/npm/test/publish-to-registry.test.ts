import type { Context } from "@release-change/shared";

import fs from "node:fs";

import { setLogger } from "@release-change/logger";
import { formatDetailedError, runCommand } from "@release-change/shared";
import { afterEach, assert, describe, expect, it, vi } from "vitest";

import { getAuthToken } from "../src/get-auth-token.js";
import { publishToRegistry } from "../src/index.js";
import { removeAuthTokenInConfig } from "../src/remove-auth-token-in-config.js";
import { removeAuthTokenInFile } from "../src/remove-auth-token-in-file.js";
import { setAuthTokenInConfig } from "../src/set-auth-token-in-config.js";
import { setAuthTokenInFile } from "../src/set-auth-token-in-file.js";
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
vi.mock("../src/set-auth-token-in-config.js", () => ({ setAuthTokenInConfig: vi.fn() }));
vi.mock("../src/set-auth-token-in-file.js", () => ({ setAuthTokenInFile: vi.fn() }));
vi.mock("../src/remove-auth-token-in-config.js", () => ({ removeAuthTokenInConfig: vi.fn() }));
vi.mock("../src/remove-auth-token-in-file.js", () => ({ removeAuthTokenInFile: vi.fn() }));
vi.mocked(setLogger).mockReturnValue(mockedLogger);
vi.mocked(getAuthToken).mockImplementation(() => undefined);
vi.spyOn(fs, "existsSync").mockReturnValue(true);
vi.spyOn(fs, "writeFileSync").mockImplementation(() => undefined);
vi.spyOn(fs, "rmSync").mockImplementation(() => undefined);

afterEach(() => {
  vi.clearAllMocks();
  vi.restoreAllMocks();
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
      vi.mocked(runCommand).mockRejectedValue(expectedError);
      await expect(
        publishToRegistry(packagePublishing, mockedContextWithAuthToken)
      ).rejects.toThrow(expectedError);
      expect(runCommand).toHaveBeenCalledWith(packageManager, args, mockedOptions);
      expect(mockedLogger.logError).toHaveBeenCalledWith(
        `Failed to publish release ${version} of ${packageName} package to the NPM registry.`
      );
    });
    if (packageManager === "pnpm") {
      it("should not call `setAuthTokenInFile()` nor `removeAuthTokenInFile()` when the package manager is `pnpm`", async () => {
        vi.mocked(runCommand).mockResolvedValue({ status: 0, stdout: "", stderr: "" });
        const mockedSetAuthTokenInFile = vi
          .mocked(setAuthTokenInFile)
          .mockImplementation(() => undefined);
        const mockedRemoveAuthTokenInFile = vi
          .mocked(removeAuthTokenInFile)
          .mockImplementation(() => undefined);
        await publishToRegistry(packagePublishing, mockedContextWithAuthToken);
        expect(mockedSetAuthTokenInFile).not.toHaveBeenCalled();
        expect(mockedRemoveAuthTokenInFile).not.toHaveBeenCalled();
      });
      it.each([{}, { NPM_TOKEN: "" }])(
        "should not call `setAuthTokenInConfig()` nor `removeAuthTokenInConfig()` when no NPM token is provided",
        async env => {
          vi.mocked(runCommand).mockResolvedValue({ status: 0, stdout: "", stderr: "" });
          await publishToRegistry(packagePublishing, { ...mockedContextWithAuthToken, env });
          expect(setAuthTokenInConfig).not.toHaveBeenCalled();
          expect(removeAuthTokenInConfig).not.toHaveBeenCalled();
          expect(mockedLogger.logInfo).toHaveBeenCalledWith(
            "No NPM token provided (`NPM_TOKEN` is missing or empty); relying on OIDC trusted publishing."
          );
        }
      );
      it("should remove NPM auth token from pnpm configuration if the publish command fails", async () => {
        const expectedError = new Error("Failed to publish.");
        vi.mocked(setAuthTokenInConfig).mockResolvedValue(undefined);
        vi.mocked(runCommand).mockRejectedValue(expectedError);
        vi.mocked(removeAuthTokenInConfig).mockResolvedValue(undefined);
        await expect(
          publishToRegistry(packagePublishing, {
            ...mockedContextWithAuthToken
          })
        ).rejects.toThrow(expectedError);
        expect(setAuthTokenInConfig).toHaveBeenCalled();
        expect(runCommand).toHaveBeenCalledWith(packageManager, args, mockedOptions);
        expect(removeAuthTokenInConfig).toHaveBeenCalled();
        expect(mockedLogger.logError).toHaveBeenCalledWith(
          `Failed to publish release ${version} of ${packageName} package to the NPM registry.`
        );
      });
      it("should throw an error if removing NPM auth token from pnpm configuration fails after publishing", async () => {
        const expectedError = new Error("Failed to remove the NPM token.");
        const context: Context = {
          ...mockedContextWithAuthToken
        };
        vi.mocked(setAuthTokenInConfig).mockResolvedValue(undefined);
        vi.mocked(runCommand).mockResolvedValue({
          status: 0,
          stdout: "",
          stderr: ""
        });
        vi.mocked(removeAuthTokenInConfig).mockRejectedValueOnce(expectedError);
        await expect(publishToRegistry(packagePublishing, context)).rejects.toThrow(expectedError);
        expect(removeAuthTokenInConfig).toHaveBeenCalled();
        expect(mockedLogger.logSuccess).toHaveBeenCalledWith(
          `Published release ${version} of ${packageName} package to the NPM registry on ${
            npmTag || "default"
          } channel.`
        );
        expect(context.releaseInfos).toContainEqual({
          type: "npm",
          name: `NPM (${npmTag ?? "latest"} distribution tag)`,
          url: `https://www.npmjs.com/package/${packageManifestName}/v/${version}`
        });
      });
      it("should preserve the publish error if removing NPM auth token from pnpm configuration also fails", async () => {
        const publishError = new Error("Failed to publish.");
        const cleanupError = new Error("Failed to remove the NPM token.");
        const context: Context = {
          ...mockedContextWithAuthToken,
          releaseInfos: []
        };
        vi.mocked(setAuthTokenInConfig).mockResolvedValue(undefined);
        vi.mocked(runCommand).mockRejectedValue(publishError);
        vi.mocked(removeAuthTokenInConfig).mockRejectedValueOnce(cleanupError);
        await expect(publishToRegistry(packagePublishing, context)).rejects.toThrow(publishError);
        expect(removeAuthTokenInConfig).toHaveBeenCalledWith("pnpm", pathname, context);
        expect(mockedLogger.logError).toHaveBeenCalledWith(
          `Failed to publish release ${version} of ${packageName} package to the NPM registry.`
        );
        expect(context.releaseInfos).toHaveLength(0);
      });
      it("should call `setAuthTokenInConfig()` when the package manager is `pnpm`", async () => {
        vi.mocked(runCommand).mockResolvedValue({ status: 0, stdout: "", stderr: "" });
        await publishToRegistry(packagePublishing, mockedContextWithAuthToken);
        expect(setAuthTokenInConfig).toHaveBeenCalled();
      });
      it("should run `removeAuthTokenInConfig()` when the package manager is `pnpm`", async () => {
        vi.mocked(runCommand).mockResolvedValue({ status: 0, stdout: "", stderr: "" });
        await publishToRegistry(packagePublishing, mockedContextWithAuthToken);
        expect(removeAuthTokenInConfig).toHaveBeenCalled();
      });
    } else {
      it("should not call `setAuthTokenInConfig()` not `removeAuthTokenInConfig()` when the package manager is not `pnpm`", async () => {
        vi.mocked(runCommand).mockResolvedValue({ status: 0, stdout: "", stderr: "" });
        await publishToRegistry(packagePublishing, mockedContextWithAuthToken);
        expect(setAuthTokenInConfig).not.toHaveBeenCalled();
        expect(removeAuthTokenInConfig).not.toHaveBeenCalled();
      });
      it.each([{}, { NPM_TOKEN: "" }])(
        "should not call `setAuthTokenInFile()` nor `removeAuthTokenInFile()` when no NPM token is provided",
        async env => {
          vi.mocked(runCommand).mockResolvedValue({ status: 0, stdout: "", stderr: "" });
          await publishToRegistry(packagePublishing, {
            ...mockedContext,
            env,
            authToken: { fileExists: false, authTokenExists: false }
          });
          expect(setAuthTokenInFile).not.toHaveBeenCalled();
          expect(removeAuthTokenInFile).not.toHaveBeenCalled();
          expect(mockedLogger.logInfo).toHaveBeenCalledWith(
            "No NPM token provided (`NPM_TOKEN` is missing or empty); relying on OIDC trusted publishing."
          );
        }
      );
      it("should not call `setAuthTokenInFile()` nor `removeAuthTokenInFile()` when the `.npmrc` or `.yarnrc.yml` file already exists and sets auth token", async () => {
        vi.mocked(runCommand).mockResolvedValue({ status: 0, stdout: "", stderr: "" });
        const mockedSetAuthTokenInFile = vi
          .mocked(setAuthTokenInFile)
          .mockImplementation(() => undefined);
        const mockedRemoveAuthTokenInFile = vi
          .mocked(removeAuthTokenInFile)
          .mockImplementation(() => undefined);
        await publishToRegistry(packagePublishing, mockedContextWithAuthToken);
        expect(mockedSetAuthTokenInFile).not.toHaveBeenCalled();
        expect(mockedRemoveAuthTokenInFile).not.toHaveBeenCalled();
      });
      it("should remove NPM auth token from the `.npmrc` or `.yarnrc.yml` file if the publish command fails", async () => {
        const expectedError = new Error("Failed to publish.");
        vi.mocked(runCommand).mockRejectedValue(expectedError);
        const mockedSetAuthTokenInFile = vi
          .mocked(setAuthTokenInFile)
          .mockImplementation(() => undefined);
        const mockedRemoveAuthTokenInFile = vi
          .mocked(removeAuthTokenInFile)
          .mockImplementation(() => undefined);
        await expect(
          publishToRegistry(packagePublishing, {
            ...mockedContext,
            authToken: {
              fileExists: false,
              authTokenExists: false
            }
          })
        ).rejects.toThrow(expectedError);
        expect(mockedSetAuthTokenInFile).toHaveBeenCalled();
        expect(runCommand).toHaveBeenCalledWith(packageManager, args, mockedOptions);
        expect(mockedRemoveAuthTokenInFile).toHaveBeenCalled();
        expect(mockedLogger.logError).toHaveBeenCalledWith(
          `Failed to publish release ${version} of ${packageName} package to the NPM registry.`
        );
      });
      it("should throw an error if removing NPM auth token from the `.npmrc` or `.yarnrc.yml` file fails after publishing", async () => {
        const expectedError = new Error("Failed to remove the NPM token.");
        const context: Context = {
          ...mockedContext,
          authToken: {
            fileExists: false,
            authTokenExists: false
          }
        };
        vi.mocked(runCommand).mockResolvedValue({
          status: 0,
          stdout: "",
          stderr: ""
        });
        vi.mocked(setAuthTokenInFile).mockImplementation(() => undefined);
        const mockedRemoveAuthTokenInFile = vi
          .mocked(removeAuthTokenInFile)
          .mockImplementation(() => {
            throw expectedError;
          });
        await expect(publishToRegistry(packagePublishing, context)).rejects.toThrow(expectedError);
        expect(mockedRemoveAuthTokenInFile).toHaveBeenCalled();
        expect(mockedLogger.logSuccess).toHaveBeenCalledWith(
          `Published release ${version} of ${packageName} package to the NPM registry on ${
            npmTag || "default"
          } channel.`
        );
        expect(context.releaseInfos).toContainEqual({
          type: "npm",
          name: `NPM (${npmTag ?? "latest"} distribution tag)`,
          url: `https://www.npmjs.com/package/${packageManifestName}/v/${version}`
        });
      });
      it("should preserve the publish error if removing NPM auth token from the `.npmrc` or `.yarnrc.yml` file also fails", async () => {
        const publishError = new Error("Failed to publish.");
        const cleanupError = new Error("Failed to remove the NPM token.");
        const context: Context = {
          ...mockedContext,
          authToken: {
            fileExists: false,
            authTokenExists: false
          },
          releaseInfos: []
        };
        vi.mocked(setAuthTokenInFile).mockImplementation(() => undefined);
        vi.mocked(runCommand).mockRejectedValue(publishError);
        const mockedRemoveAuthTokenInFile = vi
          .mocked(removeAuthTokenInFile)
          .mockImplementation(() => {
            throw cleanupError;
          });
        await expect(publishToRegistry(packagePublishing, context)).rejects.toThrow(publishError);
        expect(mockedRemoveAuthTokenInFile).toHaveBeenCalled();
        expect(mockedLogger.logError).toHaveBeenCalledWith(
          `Failed to publish release ${version} of ${packageName} package to the NPM registry.`
        );
        expect(context.releaseInfos).toHaveLength(0);
      });
      it("should call `setAuthTokenInFile()` and `removeAuthTokenInFile()` when the `.npmrc` or `.yarnrc.yml` file does not exist", async () => {
        vi.mocked(runCommand).mockResolvedValue({ status: 0, stdout: "", stderr: "" });
        const mockedSetAuthTokenInFile = vi
          .mocked(setAuthTokenInFile)
          .mockImplementation(() => undefined);
        const mockedRemoveAuthTokenInFile = vi
          .mocked(removeAuthTokenInFile)
          .mockImplementation(() => undefined);
        await publishToRegistry(packagePublishing, {
          ...mockedContext,
          authToken: {
            fileExists: false,
            authTokenExists: false
          }
        });
        expect(mockedSetAuthTokenInFile).toHaveBeenCalled();
        expect(mockedRemoveAuthTokenInFile).toHaveBeenCalled();
      });
      it("should call `setAuthTokenInFile()` and `removeAuthTokenInFile()` when the `.npmrc` or `.yarnrc.yml` file does not set auth token", async () => {
        vi.mocked(runCommand).mockResolvedValue({ status: 0, stdout: "", stderr: "" });
        const mockedSetAuthTokenInFile = vi
          .mocked(setAuthTokenInFile)
          .mockImplementation(() => undefined);
        const mockedRemoveAuthTokenInFile = vi
          .mocked(removeAuthTokenInFile)
          .mockImplementation(() => undefined);
        await publishToRegistry(packagePublishing, {
          ...mockedContext,
          authToken: {
            fileExists: true,
            authTokenExists: false
          }
        });
        expect(mockedSetAuthTokenInFile).toHaveBeenCalled();
        expect(mockedRemoveAuthTokenInFile).toHaveBeenCalled();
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
