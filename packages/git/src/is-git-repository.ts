import type { Logger } from "@release-change/logger";
import type { Context } from "@release-change/shared";

import { addErrorToContext, checkErrorType, isDetailedError } from "@release-change/logger";
import { runCommand } from "@release-change/shared";

/**
 * Checks whether it is a Git repository or not.
 *
 * The process is exited if the `git rev-parse` command fails without the 128 status; otherwise, the previous exit code is restored.
 * @param context - The context where the CLI is running.
 * @param logger - The logger object to log errors.
 * @return `true` if it is a Git repository, `false` otherwise.
 */
export const isGitRepository = async (context: Context, logger: Logger): Promise<boolean> => {
  const { cwd } = context;
  const previousExitCode = process.exitCode;
  try {
    const gitCommandResult = await runCommand("git", ["rev-parse", "--git-dir"], { cwd });
    return gitCommandResult.stdout.trim().length > 0;
  } catch (error) {
    const gitExitStatus =
      error instanceof Error && isDetailedError(error.cause)
        ? /^status: (?<status>\d+)/.exec(error.cause.details.output)?.groups?.status
        : undefined;
    if (gitExitStatus === "128") {
      process.exitCode = previousExitCode;
      return false;
    }
    logger.setScope("git");
    logger.logError(checkErrorType(error));
    addErrorToContext(error, context);
    process.exit(process.exitCode ?? 1);
  }
};
