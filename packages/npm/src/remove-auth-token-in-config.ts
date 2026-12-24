import type { PackageManager } from "@release-change/get-packages";
import type { Context } from "@release-change/shared";

import path from "node:path";

import { setLogger } from "@release-change/logger";
import { deepInspectObject, runCommand } from "@release-change/shared";

import { NPM_AUTH_TOKEN_URL } from "./constants.js";

/**
 * Removes auth token, updating pnpm configuration.
 *
 * This does not apply to npm nor to Yarn.
 * @param packageManager - The package manager to use.
 * @param pathname - The pathname to use.
 * @param context - The context where the CLI is running.
 */
export const removeAuthTokenInConfig = async (
  packageManager: NonNullable<PackageManager>,
  pathname: string,
  context: Context
): Promise<void> => {
  if (packageManager !== "pnpm") return;
  const {
    cwd,
    env,
    config: { debug }
  } = context;
  const logger = setLogger(debug);
  logger.setScope("npm");
  if (debug) logger.setDebugScope("npm:remove-auth-token-in-config");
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
    logger.logError("Failed to remove NPM auth token from pnpm configuration.");
    throw error;
  }
};
