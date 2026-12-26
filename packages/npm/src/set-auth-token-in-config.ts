import type { PackageManager } from "@release-change/get-packages";
import type { Context } from "@release-change/shared";

import path from "node:path";

import { setLogger } from "@release-change/logger";
import { deepInspectObject, runCommand } from "@release-change/shared";

import { NPM_AUTH_TOKEN_URL } from "./constants.js";

/**
 * Sets auth token, updating pnpm configuration.
 *
 * This does not apply to npm nor to Yarn.
 * @param packageManager - The package manager to use.
 * @param pathname - The pathname to use.
 * @param token - The token to set.
 * @param context - The context where the CLI is running.
 */
export const setAuthTokenInConfig = async (
  packageManager: NonNullable<PackageManager>,
  pathname: string,
  token: string,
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
  if (debug) logger.setDebugScope("npm:set-auth-token-in-config");
  try {
    const stringifiedArgs = `config set "${NPM_AUTH_TOKEN_URL}" "$NPM_TOKEN"`;
    const commandResult = await runCommand("pnpm", ["config", "set", NPM_AUTH_TOKEN_URL, token], {
      cwd: path.resolve(cwd, pathname),
      env
    });
    if (debug) {
      logger.logDebug(`Command run: pnpm ${stringifiedArgs}`);
      logger.logDebug(deepInspectObject(commandResult));
    }
  } catch (error) {
    logger.logError("Failed to configure pnpm with NPM auth token.");
    throw error;
  }
};
