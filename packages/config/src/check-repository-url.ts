import { setLogger } from "@release-change/logger";
import { WORKSPACE_NAME } from "@release-change/shared";

import { isValidGitHost } from "./is-valid-git-host.js";

/**
 * Checks whether the repository URL points to a Git host which is supported.
 * @param url - The repository URL to check.
 */
export const checkRepositoryUrl = (url: string): void => {
  const logger = setLogger();
  logger.setScope("config");
  if (url && isValidGitHost(url)) return;
  if (!url) {
    logger.logError("No repository URL found.");
  } else {
    logger.logError(
      `The Git host of the repository (${url}) is not supported by ${WORKSPACE_NAME}.`
    );
  }
  process.exit(1);
};
