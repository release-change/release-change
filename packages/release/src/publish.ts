import type { PackageManager } from "@release-change/get-packages";
import type { PullRequestReference } from "@release-change/github";
import type { PackagePublishing } from "@release-change/npm";
import type { ReleaseNotes } from "@release-change/release-notes-generator";
import type { Context } from "@release-change/shared";

import path from "node:path";

import { getPackageDependencies, getPackageManager } from "@release-change/get-packages";
import {
  cancelCommitsSinceRef,
  createTag,
  deleteBranch,
  deleteBranchOnRemoteRepository,
  getCurrentCommitId,
  isBranchOnRemoteRepository,
  isTagOnRemoteRepository,
  push,
  removeTag,
  removeTagOnRemoteRepository,
  setBranchName,
  switchToBranch,
  switchToNewBranch
} from "@release-change/git";
import {
  createPullRequest,
  enableAutoMerge,
  GITHUB_GRAPHQL_API_ENDPOINT,
  getRepositoryMergeInfo
} from "@release-change/github";
import {
  addErrorToContext,
  checkErrorType,
  isDetailedError,
  setLogger
} from "@release-change/logger";
import { preparePublishing, publishToRegistry } from "@release-change/npm";
import {
  createReleaseNotes,
  formatReleaseNotesSectionForPullRequest,
  prepareReleaseNotes,
  updateChangelogFile
} from "@release-change/release-notes-generator";

import { commitUpdatedFiles } from "./commit-updated-files.js";
import { updateLockFile } from "./update-lock-file.js";
import { updatePackageDependenciesVersions } from "./update-package-dependencies-versions.js";
import { updatePackageVersion } from "./update-package-version.js";

/**
 * Publishes the package
 * @param context - The context where the CLI is running.
 */
export const publish = async (context: Context): Promise<void> => {
  const {
    cwd,
    env,
    config: { debug, isMonorepo },
    branch,
    nextRelease
  } = context;
  const logger = setLogger(debug);
  logger.setScope("release");
  let packageManager: PackageManager | null = null;
  const commitRef = getCurrentCommitId(cwd);
  const newGitTags: string[] = [];
  let newBranch: string | undefined;
  try {
    if (nextRelease) {
      packageManager = getPackageManager(cwd, env);
      const packagePublishingSet: PackagePublishing[] = [];
      const releaseNotesSet: ReleaseNotes[] = [];
      newBranch = setBranchName(branch, nextRelease);
      switchToNewBranch(newBranch, cwd);
      const commits: string[] = [];
      for (const nextReleasePackage of nextRelease) {
        const { pathname } = nextReleasePackage;
        const packageDependencies = getPackageDependencies(
          path.join(cwd, pathname, "package.json")
        );
        const packageDependenciesToUpdate =
          isMonorepo && packageDependencies
            ? nextRelease.filter(packageNextRelease =>
                packageDependencies.includes(packageNextRelease.name)
              )
            : null;
        const preparedReleaseNotes = prepareReleaseNotes(
          nextReleasePackage,
          packageDependencies,
          context
        );
        releaseNotesSet.push(preparedReleaseNotes);
        updatePackageVersion(nextReleasePackage, context);
        if (packageDependenciesToUpdate)
          updatePackageDependenciesVersions(
            nextReleasePackage,
            packageDependenciesToUpdate,
            context,
            packageManager
          );
        await updateLockFile(nextReleasePackage, context, packageManager);
        updateChangelogFile(nextReleasePackage, preparedReleaseNotes.body, cwd);
        commits.push(await commitUpdatedFiles(nextReleasePackage, packageManager, context));
        createTag(nextReleasePackage, getCurrentCommitId(cwd), debug);
        newGitTags.push(nextReleasePackage.gitTag);
        const packagePublishing = await preparePublishing(nextReleasePackage, context);
        if (packagePublishing) packagePublishingSet.push(packagePublishing);
      }
      await push(context, { destinationBranch: newBranch, includeTags: true });
      for (const releaseNotes of releaseNotesSet) {
        await createReleaseNotes(releaseNotes, context);
      }
      const repositoryMergeOptions = await getRepositoryMergeInfo(context);
      const releaseNotesSections = releaseNotesSet
        .map(formatReleaseNotesSectionForPullRequest)
        .filter(Boolean);
      const pullRequestReference: PullRequestReference = {
        ...(await createPullRequest(
          newBranch,
          repositoryMergeOptions,
          releaseNotesSections,
          context
        )),
        commits
      };
      await enableAutoMerge(pullRequestReference, repositoryMergeOptions, context);
      for (const packagePublishing of packagePublishingSet) {
        await publishToRegistry(packagePublishing, context);
      }
    }
  } catch (error) {
    logger.logError("Failed to publish the release.");
    logger.logError(checkErrorType(error));
    addErrorToContext(error, context);
    if (error instanceof Error) {
      const { cause } = error;
      if (cause && isDetailedError(cause)) {
        const {
          details: { command }
        } = cause;
        const isPackageManagerInstallCommand =
          packageManager && command?.startsWith(`${packageManager} install`);
        const isGitPushCommand =
          newBranch &&
          command === `git push --follow-tags ${context.config.remoteName} ${newBranch}`;
        const shouldRollback =
          isPackageManagerInstallCommand ||
          isGitPushCommand ||
          command?.startsWith("git add") ||
          command?.startsWith("git commit") ||
          command?.match(/^POST \S+\/(pull|release)s$/) ||
          command?.startsWith(`POST ${GITHUB_GRAPHQL_API_ENDPOINT}`);
        if (shouldRollback) {
          try {
            cancelCommitsSinceRef(commitRef, context);
          } catch (rollbackError) {
            logger.logError("Failed to cancel the commits during the rollback.");
            logger.logError(checkErrorType(rollbackError));
            addErrorToContext(rollbackError, context);
          }
          if (branch && newBranch && newBranch !== branch) {
            try {
              switchToBranch(branch, cwd);
              deleteBranch(newBranch, context);
            } catch (rollbackError) {
              logger.logError(
                `Failed to switch back to ${branch} and delete the local branch ${newBranch} during the rollback.`
              );
              logger.logError(checkErrorType(rollbackError));
              addErrorToContext(rollbackError, context);
            }
            try {
              if (await isBranchOnRemoteRepository(newBranch, context)) {
                await deleteBranchOnRemoteRepository(newBranch, context);
              }
            } catch (rollbackError) {
              logger.logError(
                `Failed to delete the remote branch ${newBranch} during the rollback.`
              );
              logger.logError(checkErrorType(rollbackError));
              addErrorToContext(rollbackError, context);
            }
          }
          for (const newGitTag of newGitTags) {
            try {
              removeTag(newGitTag, context);
            } catch (rollbackError) {
              logger.logError(
                `Failed to remove the local Git tag ${newGitTag} during the rollback.`
              );
              logger.logError(checkErrorType(rollbackError));
              addErrorToContext(rollbackError, context);
            }
            try {
              if (await isTagOnRemoteRepository(newGitTag, context)) {
                await removeTagOnRemoteRepository(newGitTag, context);
              }
            } catch (rollbackError) {
              logger.logError(
                `Failed to remove the remote Git tag ${newGitTag} during the rollback.`
              );
              logger.logError(checkErrorType(rollbackError));
              addErrorToContext(rollbackError, context);
            }
          }
        }
      }
    }
    process.exitCode = process.exitCode || 1;
    throw error instanceof Error
      ? new Error(error.message, { cause: error.cause })
      : new Error(`${error}`);
  }
};
