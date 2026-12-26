import type { Context } from "@release-change/shared";

import { addErrorToContext, checkErrorType, setLogger } from "@release-change/logger";
import { deepInspectObject, runCommandSync } from "@release-change/shared";

/**
 * Gets all tags as they are on the remote repository.
 * @param context - The context where the CLI is running.
 * @return An array containing the tags sorted in lexicographical order if tags are found, an empty array otherwise.
 */
export const getAllTags = (context: Context): string[] => {
  const {
    cwd,
    config: { debug }
  } = context;
  const logger = setLogger(debug);
  logger.setScope("git");
  try {
    const gitCommandResult = runCommandSync("git", ["tag", "-l", "--sort=refname"], { cwd });
    if (debug) {
      logger.setDebugScope("git:get-all-tags");
      logger.logDebug(deepInspectObject(gitCommandResult));
    }
    const { stdout } = gitCommandResult;
    return stdout ? stdout.split("\n").filter(Boolean) : [];
  } catch (error) {
    logger.logError(checkErrorType(error));
    addErrorToContext(error, context);
    process.exit(process.exitCode);
  }
};
