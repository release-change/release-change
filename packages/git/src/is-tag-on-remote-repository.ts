import type { Context } from "@release-change/shared";

import { setLogger } from "@release-change/logger";
import { formatDetailedError, runCommand } from "@release-change/shared";

/**
 * Checks whether a Git tag exists on a remote repository.
 * @param gitTag - The name of the Git tag to check.
 * @param context - The context where the CLI is running.
 * @return `true` if the Git tag exists on the remote repository, `false` otherwise.
 */
export const isTagOnRemoteRepository = async (
  gitTag: string,
  context: Context
): Promise<boolean> => {
  const {
    cwd,
    config: { debug, remoteName }
  } = context;
  const logger = setLogger(debug);
  logger.setScope("git");
  if (gitTag) {
    try {
      const refsPrefix = "refs/tags/";
      const args = ["ls-remote", "--", remoteName, `${refsPrefix}${gitTag}`];
      const commandResult = await runCommand("git", args, { cwd });
      const { stdout } = commandResult;
      const isGitTagFound = stdout.trim().length > 0;
      if (debug) {
        logger.setDebugScope("git:is-tag-on-remote-repository");
        logger.logDebug(`Command run: git ${args.join(" ")}`);
      }
      if (isGitTagFound) {
        logger.logInfo(`Git tag ${gitTag} found on remote repository.`);
        return true;
      }
      logger.logInfo(`Git tag ${gitTag} not found on remote repository.`);
      return false;
    } catch (error) {
      logger.logError(`Failed to check remote Git tag ${gitTag} on ${remoteName}.`);
      throw error;
    }
  }
  throw formatDetailedError({
    title: "Failed to check a Git tag on remote repository",
    message: "The Git tag name must not be empty.",
    details: { output: "gitTag: " }
  });
};
