import type { Context } from "@release-change/shared";

import { setLogger } from "@release-change/logger";
import { formatDetailedError, runCommand } from "@release-change/shared";

/**
 * Deletes a branch on a remote repository.
 * @param branch - The name of the branch to delete.
 * @param context - The context where the CLI is running.
 */
export const deleteBranchOnRemoteRepository = async (
  branch: string,
  context: Context
): Promise<void> => {
  const {
    config: { debug, remoteName }
  } = context;
  const logger = setLogger(debug);
  logger.setScope("git");
  if (branch) {
    try {
      const args = ["push", "--delete", remoteName, branch];
      await runCommand("git", args);
      if (debug) {
        logger.setDebugScope("git:delete-branch-on-remote-repository");
        logger.logDebug(`Command run: git ${args.join(" ")}`);
      }
      logger.logInfo(`Deleted remote branch ${branch} successfully.`);
    } catch (error) {
      logger.logError(`Failed to remotely delete branch ${branch} on ${remoteName}.`);
      throw error;
    }
  } else {
    throw formatDetailedError({
      title: "Failed to delete a branch on remote repository",
      message: "The branch name must not be empty.",
      details: { output: "branch: " }
    });
  }
};
