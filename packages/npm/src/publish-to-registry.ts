import type { Context, ReleaseInfoNpm } from "@release-change/shared";
import type { PackagePublishing } from "./npm.types.js";

import path from "node:path";

import { setLogger } from "@release-change/logger";
import { deepInspectObject, formatDetailedError, runCommand } from "@release-change/shared";

import { getAuthToken } from "./get-auth-token.js";
import { removeAuthToken } from "./remove-auth-token.js";
import { setAuthToken } from "./set-auth-token.js";

import { NPM_AUTH_TOKEN_URL } from "./constants.js";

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
    const npmToken = env.NPM_TOKEN?.trim();
    const isAuthTokenNotDefined = !authToken.fileExists || !authToken.authTokenExists;
    const shouldSetAuthToken = Boolean(npmToken) && isAuthTokenNotDefined;
    if (!npmToken) {
      logger.logInfo(
        "No NPM token provided (`NPM_TOKEN` is missing or empty); relying on OIDC trusted publishing."
      );
    }
    if (packageManager === "pnpm" && npmToken) {
      try {
        const stringifiedArgs = `config set "${NPM_AUTH_TOKEN_URL}" "$NPM_TOKEN"`;
        const commandResult = await runCommand(
          "pnpm",
          ["config", "set", NPM_AUTH_TOKEN_URL, npmToken],
          {
            cwd: path.resolve(cwd, pathname),
            env
          }
        );
        if (debug) {
          logger.logDebug(`Command run: pnpm ${stringifiedArgs}`);
          logger.logDebug(deepInspectObject(commandResult));
        }
      } catch (error) {
        logger.logError("Failed to configure pnpm with the NPM token.");
        throw error;
      }
    } else if (shouldSetAuthToken) setAuthToken(packageManager, cwd);
    const packageName = name || "root";
    try {
      const commandResult = await runCommand(packageManager, args, {
        cwd: path.resolve(cwd, pathname),
        env
      });
      if (debug) {
        logger.logDebug(`Auth token: ${deepInspectObject(authToken)}`);
        logger.logDebug(`Command run: ${packageManager} ${args.join(" ")}`);
        logger.logDebug(deepInspectObject(commandResult));
      }
      const channel = `${npmTag ? npmTag : "default"} channel`;
      logger.logSuccess(
        `Published release ${version} of ${packageName} package to the NPM registry on ${channel}.`
      );
      if (packageManager === "pnpm" && npmToken) {
        try {
          const stringifiedArgs = `config delete "${NPM_AUTH_TOKEN_URL}"`;
          const commandResult = await runCommand("pnpm", ["config", "delete", NPM_AUTH_TOKEN_URL], {
            cwd: path.resolve(cwd, pathname),
            env
          });
          if (debug) {
            logger.logDebug(`Command run: pnpm ${stringifiedArgs}`);
            logger.logDebug(deepInspectObject(commandResult));
          }
        } catch (error) {
          logger.logError("Failed to remove the NPM token from pnpm configuration.");
          throw error;
        }
      } else if (shouldSetAuthToken) removeAuthToken(packageManager, cwd, authToken);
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
      logger.logError(
        `Failed to publish release ${version} of ${packageName} package to the NPM registry.`
      );
      throw error;
    }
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
