import type { Context, ReleaseInfoNpm } from "@release-change/shared";
import type { PackagePublishing } from "./npm.types.js";

import path from "node:path";

import { setLogger } from "@release-change/logger";
import { deepInspectObject, formatDetailedError, runCommand } from "@release-change/shared";

import { getAuthToken } from "./get-auth-token.js";
import { removeAuthTokenInConfig } from "./remove-auth-token-in-config.js";
import { removeAuthTokenInFile } from "./remove-auth-token-in-file.js";
import { setAuthTokenInConfig } from "./set-auth-token-in-config.js";
import { setAuthTokenInFile } from "./set-auth-token-in-file.js";

/**
 * Publishes the package to the NPM registry.
 * @param packagePublishing - The package publishing data to use.
 * @param context - The context where the CLI is running.
 */
export const publishToRegistry = async (
  packagePublishing: PackagePublishing,
  context: Context
): Promise<void> => {
  const { name, packageManifestName, pathname, version, packageManager, args, npmTag } =
    packagePublishing;
  const {
    cwd,
    env,
    config: { debug }
  } = context;
  const logger = setLogger(debug);
  logger.setScope("npm");
  if (debug) logger.setDebugScope("npm:publish-to-registry");
  getAuthToken(packageManager, context);
  const { authToken } = context;
  if (authToken) {
    const packageName = name || "root";
    let isAuthTokenInjected = false;
    let isPublishing = false;
    let hasOperationFailed = false;
    let operationError: unknown;
    let hasCleanupFailed = false;
    let cleanupError: unknown;
    try {
      const npmToken = env.NPM_TOKEN?.trim();
      const isAuthTokenNotDefined = !authToken.fileExists || !authToken.authTokenExists;
      const shouldSetAuthToken = Boolean(npmToken) && isAuthTokenNotDefined;
      if (!npmToken) {
        logger.logInfo(
          "No NPM token provided (`NPM_TOKEN` is missing or empty); relying on OIDC trusted publishing."
        );
      }
      if (packageManager === "pnpm" && npmToken) {
        await setAuthTokenInConfig("pnpm", pathname, npmToken, context);
        isAuthTokenInjected = true;
      } else if (shouldSetAuthToken) {
        setAuthTokenInFile(packageManager, cwd);
        isAuthTokenInjected = true;
      }
      isPublishing = true;
      const commandResult = await runCommand(packageManager, args, {
        cwd: path.resolve(cwd, pathname),
        env
      });
      isPublishing = false;
      if (debug) {
        logger.logDebug(`Auth token: ${deepInspectObject(authToken)}`);
        logger.logDebug(`Command run: ${packageManager} ${args.join(" ")}`);
        logger.logDebug(deepInspectObject(commandResult));
      }
      const channel = `${npmTag ? npmTag : "default"} channel`;
      logger.logSuccess(
        `Published release ${version} of ${packageName} package to the NPM registry on ${channel}.`
      );
      const releaseInfo: ReleaseInfoNpm = {
        type: "npm",
        name: `NPM (${npmTag ? npmTag : "latest"} distribution tag)`,
        url: `https://www.npmjs.com/package/${packageManifestName}/v/${version}`
      };
      context.releaseInfos.push(releaseInfo);
      if (debug) {
        logger.logDebug("context.releaseInfos:");
        logger.logDebug(deepInspectObject(context.releaseInfos));
      }
    } catch (error) {
      hasOperationFailed = true;
      operationError = error;
      if (isPublishing) {
        logger.logError(
          `Failed to publish release ${version} of ${packageName} package to the NPM registry.`
        );
      }
    } finally {
      if (isAuthTokenInjected) {
        try {
          if (packageManager === "pnpm") {
            await removeAuthTokenInConfig("pnpm", pathname, context);
          } else removeAuthTokenInFile(packageManager, cwd, authToken);
        } catch (error) {
          hasCleanupFailed = true;
          cleanupError = error;
        }
      }
    }
    if (hasOperationFailed) throw operationError;
    if (hasCleanupFailed) throw cleanupError;
  } else {
    process.exitCode = 1;
    throw formatDetailedError({
      title: "Failed to publish to the NPM registry",
      message: "The auth token context could not be loaded.",
      details: {
        output: "authToken: undefined"
      }
    });
  }
};
