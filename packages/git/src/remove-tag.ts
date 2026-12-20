import type { Context } from "@release-change/shared";

import { addErrorToContext, setLogger } from "@release-change/logger";
import { formatDetailedError, runCommandSync } from "@release-change/shared";

/**
 * Removes a Git tag.
 * @param gitTag - The Git tag to remove.
 * @param context - The context where the CLI is running.
 */
export const removeTag = (gitTag: string, context: Context): void => {
  const {
    cwd,
    config: { debug }
  } = context;
  const logger = setLogger(debug);
  logger.setScope("git");
  if (gitTag) {
    try {
      const args = ["tag", "-d", gitTag];
      runCommandSync("git", args, { cwd });
      if (debug) {
        logger.setDebugScope("git:remove-tag");
        logger.logDebug(`Command run: git ${args.join(" ")}`);
      }
      logger.logInfo(`Removed Git tag ${gitTag}.`);
    } catch (error) {
      logger.logError(`Failed to remove Git tag ${gitTag}.`);
      addErrorToContext(error, context);
      throw error;
    }
  } else {
    throw formatDetailedError({
      title: "Failed to remove a Git tag",
      message: "The Git tag must not be empty.",
      details: { output: "gitTag: " }
    });
  }
};
