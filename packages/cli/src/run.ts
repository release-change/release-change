import type { CliOptions, Context, ContextBase } from "@release-change/shared";

import { configureCiEnvironment, isAppToolDetected, isUsableEnvironment } from "@release-change/ci";
import { getReleaseType } from "@release-change/commit-analyser";
import { debugConfig, getConfig, setConfig } from "@release-change/config";
import { getPackages, isMonorepo } from "@release-change/get-packages";
import {
  checkBranch,
  checkPushPermissions,
  checkRepository,
  getBranchName,
  getCommitsSinceRef
} from "@release-change/git";
import {
  closeIssue,
  getRelatedPullRequestsAndIssues,
  postFailComment,
  postSuccessComment,
  setCommitterEmail,
  setCommitterName,
  tagPullRequestAndIssue
} from "@release-change/github";
import { checkErrorType, setLogger } from "@release-change/logger";
import { publish, setLastRelease, setNextRelease } from "@release-change/release";
import { WORKSPACE_NAME } from "@release-change/shared";

import { WORKSPACE_VERSION } from "./constants.js";

/**
 * Runs the CLI.
 * @param cliOptions - The CLI options.
 * @param contextBase - The already known context where the CLI is running.
 */
export const run = async (cliOptions: CliOptions, contextBase: ContextBase): Promise<void> => {
  const logger = setLogger(contextBase.config.debug);
  logger.setScope("cli");
  logger.logInfo(`Running ${WORKSPACE_NAME} version ${WORKSPACE_VERSION}…`);
  const configBase = getConfig(cliOptions);
  const packages = await getPackages({ ...contextBase, config: { debug: configBase.debug } });
  const config = setConfig(configBase, isMonorepo(packages));
  const branch = getBranchName(contextBase, logger);
  const ci = configureCiEnvironment(contextBase.env);
  const isAppTool = isAppToolDetected(contextBase.env, "IS_GITHUB_APP");
  const context: Context = {
    ...contextBase,
    branch,
    config,
    ci,
    isAppTool,
    packages,
    releaseInfos: []
  };
  await checkRepository(context, logger);
  if (isUsableEnvironment(context)) {
    debugConfig(context);
    checkBranch(context);
    await checkPushPermissions(context.config.repositoryUrl, context);
    setLastRelease(context);
    const commits = getCommitsSinceRef(context);
    context.commits = commits;
    const releaseType = getReleaseType(commits, context);
    setNextRelease(releaseType, context);
    if (context.nextRelease) {
      const { debug, dryRun } = context.config;
      if (debug) {
        logger.setDebugScope("cli:run");
        logger.logDebug(`Dry-run mode enabled: ${dryRun}`);
      }
      if (dryRun) {
        logger.logWarn(
          "The dry-run mode is enabled; therefore, the release will not be published."
        );
      } else {
        const committerName = await setCommitterName(context.env);
        const committerEmail = await setCommitterEmail(context.env);
        Object.assign(context.env, {
          GIT_AUTHOR_NAME: committerName,
          GIT_AUTHOR_EMAIL: committerEmail,
          GIT_COMMITTER_NAME: committerName,
          GIT_COMMITTER_EMAIL: committerEmail,
          RELEASE_CHANGE_USER: committerName
        });
        await getRelatedPullRequestsAndIssues(commits, context);
        const { references } = context;
        let isPublished = false;
        try {
          await publish(context);
          isPublished = true;
        } catch {
          if (references) {
            for (const reference of references) {
              try {
                await postFailComment(reference, context);
              } catch (error) {
                logger.logError(checkErrorType(error));
              }
            }
          }
        }
        if (isPublished && references) {
          for (const reference of references) {
            const { number, isPullRequest } = reference;
            try {
              await postSuccessComment(reference, context);
              if (!isPullRequest) await closeIssue(number, context);
              await tagPullRequestAndIssue(reference, context);
            } catch (error) {
              logger.logError(checkErrorType(error));
            }
          }
        }
      }
    }
  }
};
