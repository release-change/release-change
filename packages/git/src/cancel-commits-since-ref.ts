import type { Context } from "@release-change/shared";

import { addErrorToContext, setLogger } from "@release-change/logger";
import { formatDetailedError, runCommandSync } from "@release-change/shared";

/**
 * Cancels the commits since the commit reference.
 * @param commitRef - The reference of the commit after which all the commits are to be cancelled.
 * @param context - The context where the CLI is running.
 */
export const cancelCommitsSinceRef = (commitRef: string, context: Context): void => {
  const {
    cwd,
    config: { debug }
  } = context;
  const logger = setLogger(debug);
  logger.setScope("git");
  if (commitRef) {
    try {
      const args = ["reset", "--hard", commitRef];
      runCommandSync("git", args, { cwd });
      if (debug) {
        logger.setDebugScope("git:cancel-commits-since-ref");
        logger.logDebug(`Command run: git ${args.join(" ")}`);
      }
      logger.logInfo(`Commits since ${commitRef} cancelled.`);
    } catch (error) {
      logger.logError(`Failed to cancel the commits since ${commitRef}.`);
      addErrorToContext(error, context);
      throw error;
    }
  } else {
    throw formatDetailedError({
      title: "Failed to cancel commits",
      message: "The commit reference must not be empty.",
      details: { output: "commitRef: " }
    });
  }
};
