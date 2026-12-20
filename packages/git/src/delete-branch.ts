import type { Context } from "@release-change/shared";

import { addErrorToContext, setLogger } from "@release-change/logger";
import { formatDetailedError, runCommandSync } from "@release-change/shared";

/**
 * Deletes a branch.
 * @param branch - The name of the branch to delete.
 * @param context - The context where the CLI is running.
 */
export const deleteBranch = (branch: string, context: Context): void => {
  const {
    cwd,
    config: { debug }
  } = context;
  const logger = setLogger(debug);
  logger.setScope("git");
  if (branch) {
    try {
      const args = ["branch", "-D", branch];
      runCommandSync("git", args, { cwd });
      if (debug) {
        logger.setDebugScope("git:delete-branch");
        logger.logDebug(`Command run: git ${args.join(" ")}`);
      }
      logger.logInfo(`Deleted branch ${branch}.`);
    } catch (error) {
      logger.logError(`Failed to delete branch ${branch}.`);
      addErrorToContext(error, context);
      throw error;
    }
  } else {
    process.exitCode = 1;
    throw formatDetailedError({
      title: "Failed to delete a branch",
      message: "The branch name must not be empty.",
      details: { output: "branch: " }
    });
  }
};
