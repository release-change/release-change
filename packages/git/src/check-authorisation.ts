import type { Context } from "@release-change/shared";

import { addErrorToContext, setLogger } from "@release-change/logger";
import { deepInspectObject, runCommand } from "@release-change/shared";

/**
 * Checks the authorisation to push commits to the remote repository.
 * @param repositoryUrl - The repository URL.
 * @param context - The context where the CLI is running.
 */
export const checkAuthorisation = async (
  repositoryUrl: string,
  context: Context
): Promise<void> => {
  const {
    cwd,
    branch,
    config: { debug, branches }
  } = context;
  const logger = setLogger(debug);
  logger.setScope("git");
  if (!branch || !branches.includes(branch)) {
    logger.logInfo("Skipping authorisation checking.");
    return;
  }
  try {
    const args = ["push", "--dry-run", "--no-verify", repositoryUrl, branch];
    const commandResult = await runCommand("git", args, { cwd });
    if (debug) {
      logger.setDebugScope("git:check-authorisation");
      logger.logDebug(deepInspectObject(commandResult));
    }
  } catch (error) {
    addErrorToContext(error, context);
    throw error;
  }
};
