import type { Context } from "@release-change/shared";

import { setLogger } from "@release-change/logger";
import { getPrerelease, reverseSort, validate } from "@release-change/semver";
import { deepInspectObject, formatDetailedError } from "@release-change/shared";

import { getVersionFromTag } from "./get-version-from-tag.js";

import { GIT_TAG_PATTERN } from "./constants.js";

/**
 * Gets the latest valid Git tag for the branch.
 * @param gitTags - The Git tags retrieved.
 * @param packageName - The name of the package for which to get the latest valid Git tag. If not provided, the latest valid Git tag for the whole repository is returned, i.e. for the root package.
 * @param context - The context where the CLI is running.
 * @return The latest valid Git tag if found, `null` otherwise.
 */
export const getLatestValidTag = (
  gitTags: string[],
  packageName: string,
  context: Context
): string | null => {
  const {
    branch,
    config: { releaseType, debug }
  } = context;
  const logger = setLogger(debug);
  logger.setScope("git");
  const validGitTags = gitTags
    .filter(gitTag => validate(gitTag.replace(GIT_TAG_PATTERN, "")))
    .filter(gitTag =>
      typeof packageName === "string"
        ? gitTag.startsWith(packageName ? `${packageName}@` : "v")
        : true
    );
  if (validGitTags.length) {
    if (branch) {
      const branchReleaseType = releaseType[branch];
      if (branchReleaseType) {
        const validGitTagsForBranch = validGitTags.filter(gitTag => {
          const prereleaseIdentifiers = getPrerelease(getVersionFromTag(gitTag));
          if (branchReleaseType.prerelease) {
            if (prereleaseIdentifiers) {
              const [prereleaseIdentifier] = prereleaseIdentifiers;
              return prereleaseIdentifier === branchReleaseType.prereleaseIdentifier;
            }
            return false;
          }
          return !prereleaseIdentifiers;
        });
        const sortedVersions = reverseSort(
          validGitTagsForBranch.map(tag => getVersionFromTag(tag))
        );
        const tagsByVersion = new Map<string, string[]>();
        for (const gitTag of validGitTagsForBranch) {
          const version = getVersionFromTag(gitTag);
          if (!tagsByVersion.has(version)) tagsByVersion.set(version, []);
          tagsByVersion.get(version)?.push(gitTag);
        }
        const sortedValidGitTagsForBranch = sortedVersions
          .map(version => tagsByVersion.get(version)?.shift() ?? "")
          .filter(Boolean);
        if (debug) {
          logger.setDebugScope("git:get-latest-valid-tag");
          logger.logDebug(`Sorted valid Git tags for branch ${branch}:`);
          logger.logDebug(deepInspectObject(sortedValidGitTagsForBranch));
        }
        const [gitTag] = sortedValidGitTagsForBranch;
        return gitTag ?? null;
      }
      throw formatDetailedError({
        title: "Failed to get the latest valid tag",
        message: `No release type found for the branch ${branch}.`,
        details: {
          output: `packageName: ${packageName}`
        }
      });
    }
    throw formatDetailedError({
      title: "Failed to get the latest valid tag",
      message: "No branch name found.",
      details: {
        output: `packageName: ${packageName}`
      }
    });
  }
  return null;
};
