import type { DetailedError } from "@release-change/shared";

import fs from "node:fs";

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
import { createPullRequest, enableAutoMerge, getRepositoryMergeInfo } from "@release-change/github";
import { addErrorToContext, isDetailedError, setLogger } from "@release-change/logger";
import { preparePublishing, publishToRegistry } from "@release-change/npm";
import {
  createReleaseNotes,
  formatReleaseNotesSectionForPullRequest,
  prepareReleaseNotes,
  updateChangelogFile
} from "@release-change/release-notes-generator";
import { assert, beforeEach, describe, expect, it, vi } from "vitest";

import { commitUpdatedFiles } from "../src/commit-updated-files.js";
import { publish } from "../src/index.js";
import { updateLockFile } from "../src/update-lock-file.js";
import { updatePackageDependenciesVersions } from "../src/update-package-dependencies-versions.js";
import { updatePackageVersion } from "../src/update-package-version.js";
import { mockedContext, mockedContextInMonorepo } from "./fixtures/mocked-context.js";
import { mockedLogger } from "./fixtures/mocked-logger.js";
import { mockedReleaseNotes } from "./fixtures/mocked-release-notes.js";

const packageManagers = ["pnpm", "npm", "yarn"] as const;
const mockedContextWithNextRelease = {
  ...mockedContext,
  nextRelease: [{ name: "", pathname: ".", gitTag: "v1.0.0", version: "1.0.0" }]
};
const mockedContextInMonorepoWithNextRelease = {
  ...mockedContextInMonorepo,
  nextRelease: [
    { name: "", pathname: ".", gitTag: "v1.3.0", version: "1.3.0" },
    { name: "@monorepo/a", pathname: "packages/a", gitTag: "@monorepo/a@1.2.3", version: "1.2.3" },
    { name: "@monorepo/b", pathname: "packages/b", gitTag: "@monorepo/b@1.0.0", version: "1.0.0" }
  ]
};

vi.mock("@release-change/logger", () => ({
  addErrorToContext: vi.fn(),
  checkErrorType: vi.fn(),
  isDetailedError: vi.fn(),
  setLogger: vi.fn()
}));
vi.mock("@release-change/get-packages", () => ({
  getPackageDependencies: vi.fn(),
  getPackageManager: vi.fn()
}));
vi.mock("@release-change/git", () => ({
  setBranchName: vi.fn(),
  switchToNewBranch: vi.fn(),
  getCurrentCommitId: vi.fn(),
  createTag: vi.fn(),
  push: vi.fn(),
  cancelCommitsSinceRef: vi.fn(),
  switchToBranch: vi.fn(),
  deleteBranch: vi.fn(),
  isBranchOnRemoteRepository: vi.fn(),
  deleteBranchOnRemoteRepository: vi.fn(),
  removeTag: vi.fn(),
  isTagOnRemoteRepository: vi.fn(),
  removeTagOnRemoteRepository: vi.fn()
}));
vi.mock("@release-change/github", () => ({
  enableAutoMerge: vi.fn(),
  createPullRequest: vi.fn(),
  getRepositoryMergeInfo: vi.fn(),
  GITHUB_GRAPHQL_API_ENDPOINT: "https://api.github.com/graphql"
}));
vi.mock("@release-change/release-notes-generator", () => ({
  prepareReleaseNotes: vi.fn(),
  updateChangelogFile: vi.fn(),
  createReleaseNotes: vi.fn(),
  formatReleaseNotesSectionForPullRequest: vi.fn()
}));
vi.mock("@release-change/npm", () => ({
  preparePublishing: vi.fn(),
  publishToRegistry: vi.fn()
}));
vi.mock("../src/update-package-version.js", () => ({ updatePackageVersion: vi.fn() }));
vi.mock("../src/update-package-dependencies-versions.js", () => ({
  updatePackageDependenciesVersions: vi.fn()
}));
vi.mock("../src/update-lock-file.js", () => ({ updateLockFile: vi.fn() }));
vi.mock("../src/commit-updated-files.js", () => ({ commitUpdatedFiles: vi.fn() }));
vi.mocked(setLogger).mockReturnValue(mockedLogger);
vi.mocked(addErrorToContext).mockImplementation((error, context) => {
  if (error instanceof Error) {
    const { cause } = error;
    if (
      cause &&
      typeof cause === "object" &&
      "title" in cause &&
      "message" in cause &&
      "details" in cause
    ) {
      context.errors.push(cause as DetailedError);
    }
  }
});

it("should not call `getPackageManager()` if `context.nextRelease` is undefined", async () => {
  await publish(mockedContext);
  expect(getPackageManager).not.toHaveBeenCalled();
});
it("should not call `push()` if `context.nextRelease` is undefined", async () => {
  await publish(mockedContext);
  expect(push).not.toHaveBeenCalled();
});
it("should not call `getRepositoryMergeInfo()` if `context.nextRelease` is undefined", async () => {
  await publish(mockedContext);
  expect(getRepositoryMergeInfo).not.toHaveBeenCalled();
});
it("should not call `createPullRequest()` if `context.nextRelease` is undefined", async () => {
  await publish(mockedContext);
  expect(createPullRequest).not.toHaveBeenCalled();
});
it("should not call `enableAutoMerge()` if `context.nextRelease` is undefined", async () => {
  await publish(mockedContext);
  expect(enableAutoMerge).not.toHaveBeenCalled();
});
it("should not call any functions allowing to switch to a new branch if `context.nextRelease` is undefined", async () => {
  await publish(mockedContext);
  expect(setBranchName).not.toHaveBeenCalled();
  expect(switchToNewBranch).not.toHaveBeenCalled();
});
it.each([mockedContext, { ...mockedContext, nextRelease: [] }])(
  "should not call any functions allowing to publish any packages if `context.nextRelease` is undefined or an empty array",
  async context => {
    await publish(context);
    expect(getPackageDependencies).not.toHaveBeenCalled();
    expect(prepareReleaseNotes).not.toHaveBeenCalled();
    expect(updatePackageVersion).not.toHaveBeenCalled();
    expect(updatePackageDependenciesVersions).not.toHaveBeenCalled();
    expect(updateLockFile).not.toHaveBeenCalled();
    expect(updateChangelogFile).not.toHaveBeenCalled();
    expect(commitUpdatedFiles).not.toHaveBeenCalled();
    expect(createTag).not.toHaveBeenCalled();
    expect(preparePublishing).not.toHaveBeenCalled();
    expect(publishToRegistry).not.toHaveBeenCalled();
    expect(createReleaseNotes).not.toHaveBeenCalled();
  }
);
it("should throw an error if the package manager is not found or unsupported", async () => {
  const expectedErrorMessage =
    "Failed to find the package manager: The package manager is not found or is not one of those supported (npm, pnpm or yarn).";
  const expectedError = new Error(expectedErrorMessage, {
    cause: {
      title: "Failed to find the package manager.",
      message:
        "The package manager is not found or is not one of those supported (npm, pnpm or yarn).",
      details: {
        output: "packageManager: null"
      }
    }
  });
  vi.mocked(getPackageManager).mockReturnValue(null);
  vi.mocked(updateLockFile).mockRejectedValue(expectedError);
  vi.mocked(isDetailedError).mockReturnValue(true);
  await expect(publish(mockedContextWithNextRelease)).rejects.toThrow(expectedErrorMessage);
  expect(mockedLogger.logError).toHaveBeenCalledWith("Failed to publish the release.");
  assert.deepNestedInclude(mockedContextWithNextRelease.errors, expectedError.cause);
});
describe.each(packageManagers)("for %s", packageManager => {
  beforeEach(() => {
    vi.mocked(getPackageManager).mockReturnValue(packageManager);
    vi.mocked(push).mockResolvedValue();
    vi.mocked(formatReleaseNotesSectionForPullRequest).mockReturnValue("");
  });
  describe.each([mockedContextWithNextRelease, mockedContextInMonorepoWithNextRelease])(
    "for isMonorepo: $config.isMonorepo",
    context => {
      const mockedReleaseBranch = "release-change/main/1.2.3";
      const mockedPullRequestReference = { pullRequestNumber: 123, pullRequestId: "fake_ID" };
      const mockedMergeOptions = {
        autoMergeAllowed: true,
        mergeCommitAllowed: true,
        rebaseMergeAllowed: true,
        squashMergeAllowed: true
      };

      beforeEach(() => {
        vi.mocked(setBranchName).mockReturnValue(mockedReleaseBranch);
        vi.mocked(getPackageDependencies).mockReturnValue([]);
        vi.mocked(prepareReleaseNotes).mockReturnValue(mockedReleaseNotes);
        vi.mocked(updatePackageVersion).mockImplementation(() => undefined);
        vi.mocked(updateLockFile).mockResolvedValue();
        vi.mocked(updateChangelogFile).mockImplementation(() => undefined);
        vi.mocked(commitUpdatedFiles).mockResolvedValue("commit message");
        vi.mocked(getCurrentCommitId).mockReturnValue("0123456");
        vi.mocked(createTag).mockImplementation(() => undefined);
        vi.mocked(createReleaseNotes).mockResolvedValue();
        vi.mocked(preparePublishing).mockResolvedValue(null);
        vi.mocked(getRepositoryMergeInfo).mockResolvedValue(mockedMergeOptions);
        vi.mocked(createPullRequest).mockResolvedValue(mockedPullRequestReference);
        vi.mocked(isBranchOnRemoteRepository).mockResolvedValue(true);
        vi.mocked(isTagOnRemoteRepository).mockResolvedValue(true);
      });
      it("should throw an error if the package manifest file is not found", async () => {
        const expectedErrorMessage =
          "Failed to find the package manifest file: Package /fake/path/package.json not found for root package.";
        const expectedError = new Error(expectedErrorMessage, {
          cause: {
            title: "Failed to find the package manifest file.",
            message: "Package /fake/path/package.json not found for root package.",
            details: {
              output: "fs.existsSync(/fake/path/package.json): false"
            }
          }
        });
        vi.spyOn(fs, "existsSync").mockReturnValue(false);
        vi.mocked(updatePackageVersion).mockImplementation(() => {
          throw expectedError;
        });
        await expect(publish(context)).rejects.toThrow(expectedErrorMessage);
        expect(mockedLogger.logError).toHaveBeenCalledWith("Failed to publish the release.");
        assert.deepNestedInclude(context.errors, expectedError.cause);
      });
      it("should throw an error if the commit reference ID is empty", async () => {
        const expectedErrorMessage =
          "Failed to create a Git tag: The commit reference must not be empty.";
        const expectedError = new Error(expectedErrorMessage, {
          cause: {
            title: "Failed to create a Git tag.",
            message: "The commit reference must not be empty.",
            details: {
              output: "commitRef: "
            }
          }
        });
        vi.mocked(getCurrentCommitId).mockReturnValue("");
        vi.mocked(createTag).mockImplementation(() => {
          throw expectedError;
        });
        await expect(publish(context)).rejects.toThrow(expectedErrorMessage);
        expect(mockedLogger.logError).toHaveBeenCalledWith("Failed to publish the release.");
        assert.deepNestedInclude(context.errors, expectedError.cause);
      });
      describe.each([
        {
          case: "if the branch is not defined",
          errorMessage: "Failed to prepare the release notes: The branch is not defined.",
          errorCause: {
            title: "Failed to prepare the release notes",
            message: "The branch is not defined.",
            details: {
              output: "branch: undefined"
            }
          }
        },
        {
          case: "if the branch is not defined in the configuration",
          errorMessage:
            "Failed to prepare the release notes: The branch unknown is not defined in the configuration.",
          errorCause: {
            title: "Failed to prepare the release notes",
            message: "The branch unknown is not defined in the configuration.",
            details: {
              output: "branch: unknown"
            }
          }
        },
        {
          case: "if the last release is not defined",
          errorMessage: "Failed to prepare the release notes: The last release is not defined.",
          errorCause: {
            title: "Failed to prepare the release notes",
            message: "The last release is not defined.",
            details: {
              output: "lastRelease: undefined"
            }
          }
        },
        {
          case: "if the last release is not found for the package",
          errorMessage:
            "Failed to prepare the release notes: No last release found for root package.",
          errorCause: {
            title: "Failed to prepare the release notes",
            message: "No last release found for root package.",
            details: {
              output: "packageLastRelease: undefined"
            }
          }
        },
        {
          case: "if no commits have been retrieved",
          errorMessage: "Failed to prepare the release notes: No commits have been retrieved.",
          errorCause: {
            title: "Failed to prepare the release notes",
            message: "No commits have been retrieved.",
            details: {
              output: "commits: undefined"
            }
          }
        }
      ])("$case", ({ errorMessage, errorCause }) => {
        it("should throw an error", async () => {
          const expectedError = new Error(errorMessage, { cause: errorCause });
          vi.mocked(prepareReleaseNotes).mockImplementation(() => {
            throw expectedError;
          });
          await expect(publish(context)).rejects.toThrow(expectedError);
          expect(mockedLogger.logError).toHaveBeenCalledWith("Failed to publish the release.");
          assert.deepNestedInclude(context.errors, expectedError.cause);
        });
      });
      if (context.config.isMonorepo) {
        it("should update package dependencies when in monorepo with dependencies", async () => {
          vi.mocked(getPackageDependencies).mockReturnValue(["@monorepo/c"]);
          await publish(context);
          expect(updatePackageDependenciesVersions).toHaveBeenCalled();
        });
        it("should not update package dependencies when dependencies are `null`", async () => {
          vi.mocked(getPackageDependencies).mockReturnValue(null);
          await publish(context);
          expect(updatePackageDependenciesVersions).not.toHaveBeenCalled();
        });
      } else {
        it("should not update package dependencies when not in monorepo", async () => {
          vi.mocked(getPackageDependencies).mockReturnValue(["some-package"]);
          await publish(context);
          expect(updatePackageDependenciesVersions).not.toHaveBeenCalled();
        });
      }
      it("should execute the full publishing workflow successfully", async () => {
        const mockedBranch = "release-change/main/1.2.3";
        const args =
          packageManager === "pnpm"
            ? ["publish", "--access", "public", "--not-git-checks"]
            : packageManager === "yarn"
              ? ["npm", "publish", "--access", "public"]
              : ["publish", "--access", "public"];
        vi.mocked(setBranchName).mockReturnValue(mockedBranch);
        vi.mocked(getPackageDependencies).mockReturnValue([]);
        vi.mocked(prepareReleaseNotes).mockReturnValue(mockedReleaseNotes);
        vi.mocked(getCurrentCommitId).mockReturnValue("abc123");
        vi.mocked(preparePublishing).mockResolvedValue({
          name: "",
          packageManifestName: "foo",
          pathname: ".",
          version: "1.0.0",
          packageManager,
          args
        });
        await publish(context);
        expect(push).toHaveBeenCalledWith(context, {
          destinationBranch: mockedBranch,
          includeTags: true
        });
        expect(getRepositoryMergeInfo).toHaveBeenCalled();
        expect(createPullRequest).toHaveBeenCalled();
        expect(enableAutoMerge).toHaveBeenCalled();
        expect(createReleaseNotes).toHaveBeenCalled();
        expect(publishToRegistry).toHaveBeenCalled();
      });
      it("should forward the release notes sections to `createPullRequest()`", async () => {
        vi.mocked(setBranchName).mockReturnValue(mockedReleaseBranch);
        vi.mocked(getPackageDependencies).mockReturnValue([]);
        vi.mocked(prepareReleaseNotes).mockImplementation(packageNextRelease => ({
          ...mockedReleaseNotes,
          tagName: packageNextRelease.gitTag
        }));
        vi.mocked(formatReleaseNotesSectionForPullRequest).mockImplementation(
          releaseNotes => `##### ${releaseNotes.tagName}`
        );
        await publish(context);
        expect(formatReleaseNotesSectionForPullRequest).toHaveBeenCalledTimes(
          context.nextRelease.length
        );
        expect(createPullRequest).toHaveBeenCalledWith(
          mockedReleaseBranch,
          mockedMergeOptions,
          context.nextRelease.map(({ gitTag }) => `##### ${gitTag}`),
          context
        );
      });
      it("should filter out empty release notes sections before creating the pull request", async () => {
        const firstNextRelease = context.nextRelease[0];
        if (firstNextRelease) {
          vi.mocked(setBranchName).mockReturnValue(mockedReleaseBranch);
          vi.mocked(getPackageDependencies).mockReturnValue([]);
          vi.mocked(formatReleaseNotesSectionForPullRequest)
            .mockReturnValueOnce(`##### ${firstNextRelease.gitTag}`)
            .mockReturnValue("");
          await publish(context);
          expect(createPullRequest).toHaveBeenCalledWith(
            mockedReleaseBranch,
            mockedMergeOptions,
            [`##### ${firstNextRelease.gitTag}`],
            context
          );
        }
      });
      it("should rollback commits and delete release branch when the lock file update fails", async () => {
        const { branch, cwd } = context;
        const mockedError = new Error(
          `Failed to run the \`${packageManager} install\` command: The command failed with status 128.`,
          {
            cause: {
              title: `Failed to run the \`${packageManager} install\` command`,
              message: "The command failed with status 128.",
              details: {
                output: "Command error",
                command: `${packageManager} install`
              }
            }
          }
        );
        vi.mocked(getCurrentCommitId).mockReturnValue("original-commit");
        vi.mocked(updateLockFile).mockRejectedValue(mockedError);
        vi.mocked(isDetailedError).mockReturnValue(true);
        vi.mocked(isBranchOnRemoteRepository).mockResolvedValue(false);
        vi.mocked(isTagOnRemoteRepository).mockResolvedValue(false);
        await expect(publish(context)).rejects.toThrow(mockedError);
        expect(cancelCommitsSinceRef).toHaveBeenCalledWith("original-commit", context);
        expect(switchToBranch).toHaveBeenCalledWith(branch, cwd);
        expect(deleteBranch).toHaveBeenCalledWith(mockedReleaseBranch, context);
        expect(isBranchOnRemoteRepository).toHaveBeenCalled();
        expect(deleteBranchOnRemoteRepository).not.toHaveBeenCalledWith(
          mockedReleaseBranch,
          context
        );
        expect(removeTag).not.toHaveBeenCalled();
        expect(isTagOnRemoteRepository).not.toHaveBeenCalled();
        expect(removeTagOnRemoteRepository).not.toHaveBeenCalled();
      });
      it("should rollback commits and delete release branch when `git add` fails", async () => {
        const { branch, cwd } = context;
        const mockedError = new Error(
          "Failed to run the `git add` command: The command failed with status 128.",
          {
            cause: {
              title: "Failed to run the `git add` command",
              message: "The command failed with status 128.",
              details: {
                output: "Git error",
                command:
                  "git add /fake/path/package.json /fake/path/package-lock.json /fake/path/CHANGELOG.md"
              }
            }
          }
        );
        vi.mocked(getCurrentCommitId).mockReturnValue("original-commit");
        vi.mocked(commitUpdatedFiles).mockRejectedValue(mockedError);
        vi.mocked(isDetailedError).mockReturnValue(true);
        vi.mocked(isBranchOnRemoteRepository).mockResolvedValue(false);
        vi.mocked(isTagOnRemoteRepository).mockResolvedValue(false);
        await expect(publish(context)).rejects.toThrow(mockedError);
        expect(cancelCommitsSinceRef).toHaveBeenCalledWith("original-commit", context);
        expect(switchToBranch).toHaveBeenCalledWith(branch, cwd);
        expect(deleteBranch).toHaveBeenCalledWith(mockedReleaseBranch, context);
        expect(isBranchOnRemoteRepository).toHaveBeenCalled();
        expect(deleteBranchOnRemoteRepository).not.toHaveBeenCalledWith(
          mockedReleaseBranch,
          context
        );
        expect(removeTag).not.toHaveBeenCalled();
        expect(isTagOnRemoteRepository).not.toHaveBeenCalled();
        expect(removeTagOnRemoteRepository).not.toHaveBeenCalled();
      });
      it("should rollback commits and delete release branch when `git commit` fails", async () => {
        const { branch, cwd } = context;
        const mockedError = new Error(
          "Failed to run the `git commit` command: The command failed with status 128.",
          {
            cause: {
              title: "Failed to run the `git commit` command",
              message: "The command failed with status 128.",
              details: {
                output: "Git error",
                command: "git commit -m 'chore: v1.0.0'"
              }
            }
          }
        );
        vi.mocked(getCurrentCommitId).mockReturnValue("original-commit");
        vi.mocked(commitUpdatedFiles).mockRejectedValue(mockedError);
        vi.mocked(isBranchOnRemoteRepository).mockResolvedValue(false);
        vi.mocked(isTagOnRemoteRepository).mockResolvedValue(false);
        await expect(publish(context)).rejects.toThrow(mockedError);
        expect(cancelCommitsSinceRef).toHaveBeenCalledWith("original-commit", context);
        expect(switchToBranch).toHaveBeenCalledWith(branch, cwd);
        expect(deleteBranch).toHaveBeenCalledWith(mockedReleaseBranch, context);
        expect(isBranchOnRemoteRepository).toHaveBeenCalledWith(mockedReleaseBranch, context);
        expect(deleteBranchOnRemoteRepository).not.toHaveBeenCalled();
        expect(removeTag).not.toHaveBeenCalled();
        expect(removeTagOnRemoteRepository).not.toHaveBeenCalled();
      });
      it("should rollback commits, remove tags and delete release branch when push fails", async () => {
        const { branch, cwd } = context;
        const mockedError = new Error(
          "Failed to run the `git push` command: The command failed with status 128.",
          {
            cause: {
              title: "Failed to run the `git push` command",
              message: "The command failed with status 128.",
              details: {
                output: "Git error",
                command: `git push --follow-tags origin ${mockedReleaseBranch}`
              }
            }
          }
        );
        vi.mocked(setBranchName).mockReturnValue(mockedReleaseBranch);
        vi.mocked(getCurrentCommitId).mockReturnValue("original-commit");
        vi.mocked(push).mockRejectedValue(mockedError);
        await expect(publish(context)).rejects.toThrow(mockedError);
        expect(cancelCommitsSinceRef).toHaveBeenCalledWith("original-commit", context);
        expect(switchToBranch).toHaveBeenCalledWith(branch, cwd);
        expect(deleteBranch).toHaveBeenCalledWith(mockedReleaseBranch, context);
        expect(isBranchOnRemoteRepository).toHaveBeenCalledWith(mockedReleaseBranch, context);
        expect(deleteBranchOnRemoteRepository).toHaveBeenCalled();
        expect(removeTag).toHaveBeenCalled();
        expect(isTagOnRemoteRepository).toHaveBeenCalled();
        expect(removeTagOnRemoteRepository).toHaveBeenCalledTimes(context.nextRelease.length);
      });
      it("should rollback commits, remove tags and delete release branch when repository merge options request fails", async () => {
        const { branch, cwd } = context;
        const mockedError = new Error(
          "Failed to get the information about the repository merge options: The GitHub API failed to provide information about the repository merge options.",
          {
            cause: {
              title: "Failed to get the information about the repository merge options",
              message:
                "The GitHub API failed to provide information about the repository merge options.",
              details: {
                output: "{}",
                command:
                  "POST https://api.github.com/graphql query($owner, $repository) { repository(owner, name) {} }"
              }
            }
          }
        );
        vi.mocked(getRepositoryMergeInfo).mockRejectedValue(mockedError);
        await expect(publish(context)).rejects.toThrow(mockedError);
        expect(cancelCommitsSinceRef).toHaveBeenCalledWith("0123456", context);
        expect(switchToBranch).toHaveBeenCalledWith(branch, cwd);
        expect(deleteBranch).toHaveBeenCalledWith(mockedReleaseBranch, context);
        expect(isBranchOnRemoteRepository).toHaveBeenCalled();
        expect(deleteBranchOnRemoteRepository).toHaveBeenCalled();
        expect(removeTag).toHaveBeenCalled();
        expect(isTagOnRemoteRepository).toHaveBeenCalled();
        expect(removeTagOnRemoteRepository).toHaveBeenCalledTimes(context.nextRelease.length);
      });
      it("should rollback commits, remove tags and delete release branch when pull request creation fails", async () => {
        const { branch, cwd } = context;
        const mockedError = new Error(
          "Failed to create the pull request: The command failed with status 128.",
          {
            cause: {
              title: "Failed to create the pull request",
              message: "The command failed with status 128.",
              details: {
                output: "GitHub API error",
                command: "POST /repos/:owner/:repo/pulls"
              }
            }
          }
        );
        vi.mocked(createPullRequest).mockRejectedValue(mockedError);
        await expect(publish(context)).rejects.toThrow(mockedError);
        expect(cancelCommitsSinceRef).toHaveBeenCalledWith("0123456", context);
        expect(switchToBranch).toHaveBeenCalledWith(branch, cwd);
        expect(deleteBranch).toHaveBeenCalledWith(mockedReleaseBranch, context);
        expect(isBranchOnRemoteRepository).toHaveBeenCalled();
        expect(deleteBranchOnRemoteRepository).toHaveBeenCalled();
        expect(removeTag).toHaveBeenCalled();
        expect(isTagOnRemoteRepository).toHaveBeenCalled();
        expect(removeTagOnRemoteRepository).toHaveBeenCalledTimes(context.nextRelease.length);
      });
      it("should rollback commits, remove tags and delete release branch when release notes creation fails", async () => {
        const { branch, cwd } = context;
        const mockedError = new Error(
          "Failed to create the release notes: Failed to fetch URI https://api.github.com/repos/user-id/repo-name/releases",
          {
            cause: {
              title: "Failed to create the release notes",
              message:
                "Failed to fetch URI https://api.github.com/repos/user-id/repo-name/releases",
              details: {
                output: "GitHub API error",
                command: "POST https://api.github.com/repos/user-id/repo-name/releases"
              }
            }
          }
        );
        vi.mocked(createReleaseNotes).mockRejectedValue(mockedError);
        await expect(publish(context)).rejects.toThrow(mockedError);
        expect(cancelCommitsSinceRef).toHaveBeenCalledWith("0123456", context);
        expect(switchToBranch).toHaveBeenCalledWith(branch, cwd);
        expect(deleteBranch).toHaveBeenCalledWith(mockedReleaseBranch, context);
        expect(isBranchOnRemoteRepository).toHaveBeenCalled();
        expect(deleteBranchOnRemoteRepository).toHaveBeenCalled();
        expect(removeTag).toHaveBeenCalled();
        expect(isTagOnRemoteRepository).toHaveBeenCalled();
        expect(removeTagOnRemoteRepository).toHaveBeenCalledTimes(context.nextRelease.length);
      });
      it("should complete the rollback and rethrow the original error even if a remote operation fails", async () => {
        const mockedError = new Error(
          "Failed to create the pull request: The command failed with status 128.",
          {
            cause: {
              title: "Failed to create the pull request",
              message: "The command failed with status 128.",
              details: {
                output: "GitHub API error",
                command: "POST /repos/:owner/:repo/pulls"
              }
            }
          }
        );
        vi.mocked(createPullRequest).mockRejectedValue(mockedError);
        vi.mocked(isBranchOnRemoteRepository).mockRejectedValue(new Error("Network error"));
        vi.mocked(removeTagOnRemoteRepository).mockRejectedValueOnce(new Error("Network error"));
        await expect(publish(context)).rejects.toThrow(mockedError);
        expect(isBranchOnRemoteRepository).toHaveBeenCalledWith(mockedReleaseBranch, context);
        expect(deleteBranchOnRemoteRepository).not.toHaveBeenCalled();
        expect(removeTag).toHaveBeenCalledTimes(context.nextRelease.length);
        expect(isTagOnRemoteRepository).toHaveBeenCalled();
        expect(removeTagOnRemoteRepository).toHaveBeenCalledTimes(context.nextRelease.length);
      });
      it("should complete the rollback, add each error to the context once and rethrow the original error even if a local operation fails", async () => {
        const mockedError = new Error(
          "Failed to create the pull request: The command failed with status 128.",
          {
            cause: {
              title: "Failed to create the pull request",
              message: "The command failed with status 128.",
              details: {
                output: "GitHub API error",
                command: "POST /repos/:owner/:repo/pulls"
              }
            }
          }
        );
        const cancelCommitsError = new Error("Failed to run the `git reset` command");
        const deleteBranchError = new Error("Failed to run the `git branch` command");
        const removeTagError = new Error("Failed to run the `git tag` command");
        vi.mocked(isDetailedError).mockReturnValue(true);
        vi.mocked(createPullRequest).mockRejectedValue(mockedError);
        vi.mocked(cancelCommitsSinceRef).mockImplementationOnce(() => {
          throw cancelCommitsError;
        });
        vi.mocked(deleteBranch).mockImplementationOnce(() => {
          throw deleteBranchError;
        });
        vi.mocked(removeTag).mockImplementationOnce(() => {
          throw removeTagError;
        });
        await expect(publish(context)).rejects.toThrow(mockedError);
        expect(switchToBranch).toHaveBeenCalled();
        expect(isBranchOnRemoteRepository).toHaveBeenCalledWith(mockedReleaseBranch, context);
        expect(deleteBranchOnRemoteRepository).toHaveBeenCalledWith(mockedReleaseBranch, context);
        expect(removeTag).toHaveBeenCalledTimes(context.nextRelease.length);
        expect(removeTagOnRemoteRepository).toHaveBeenCalledTimes(context.nextRelease.length);
        expect(mockedLogger.logError).toHaveBeenCalledWith(
          "Failed to cancel the commits during the rollback."
        );
        expect(addErrorToContext).toHaveBeenCalledWith(mockedError, context);
        expect(addErrorToContext).toHaveBeenCalledWith(cancelCommitsError, context);
        expect(addErrorToContext).toHaveBeenCalledWith(deleteBranchError, context);
        expect(addErrorToContext).toHaveBeenCalledWith(removeTagError, context);
        expect(addErrorToContext).toHaveBeenCalledTimes(4);
      });
      it("should not rollback when error is not from lock file update, `git add`, `git commit`, `git push`, repository merge options request, pull request creation or release notes creation", async () => {
        vi.mocked(updatePackageVersion).mockImplementation(() => {
          throw new Error("Package manifest update failed");
        });
        await expect(publish(context)).rejects.toThrow();
        expect(cancelCommitsSinceRef).not.toHaveBeenCalled();
        expect(switchToBranch).not.toHaveBeenCalled();
        expect(deleteBranch).not.toHaveBeenCalled();
        expect(isBranchOnRemoteRepository).not.toHaveBeenCalled();
        expect(deleteBranchOnRemoteRepository).not.toHaveBeenCalled();
        expect(removeTag).not.toHaveBeenCalled();
        expect(isTagOnRemoteRepository).not.toHaveBeenCalled();
        expect(removeTagOnRemoteRepository).not.toHaveBeenCalled();
      });
      it("should set `process.exitCode` to 1 on error", async () => {
        const previousExitCode = process.exitCode;
        process.exitCode = 0;
        try {
          vi.mocked(push).mockRejectedValue(new Error("Some error"));
          await expect(publish(context)).rejects.toThrow();
          expect(process.exitCode).toBe(1);
        } finally {
          process.exitCode = previousExitCode;
        }
      });
      it("should create all tags before pushing", async () => {
        const operations: string[] = [];
        vi.mocked(createTag).mockImplementation(() => {
          operations.push("tag");
        });
        vi.mocked(push).mockImplementation(async () => {
          operations.push("push");
        });
        vi.mocked(createPullRequest).mockImplementation(async () => {
          operations.push("pullRequest");
          return mockedPullRequestReference;
        });
        await publish(context);
        expect(operations.lastIndexOf("tag")).toBeLessThan(operations.indexOf("push"));
      });
      it("should not add to `packagePublishingSet` when `preparePublishing` returns `null`", async () => {
        await publish(context);
        expect(publishToRegistry).not.toHaveBeenCalled();
      });
      it("should collect all Git tags during package processing", async () => {
        await publish(context);
        const gitTags = context.nextRelease.map(packageItem => packageItem.gitTag);
        for (const gitTag of gitTags) {
          expect(createTag).toHaveBeenCalledWith(
            expect.objectContaining({ gitTag }),
            expect.any(String),
            expect.any(Boolean)
          );
        }
      });
      it("should remove all created tags on rollback", async () => {
        const mockedBranch = "release-change/main/1.2.3";
        const mockedError = new Error(
          "Failed to run the `git push` command: The command failed with status 128.",
          {
            cause: {
              title: "Failed to run the `git push` command",
              message: "The command failed with status 128.",
              details: {
                output: "Git error",
                command: `git push --follow-tags origin ${mockedBranch}`
              }
            }
          }
        );
        vi.mocked(push).mockRejectedValue(mockedError);
        await expect(publish(context)).rejects.toThrow(mockedError);
        expect(removeTag).toHaveBeenCalledTimes(context.nextRelease.length);
        expect(removeTagOnRemoteRepository).toHaveBeenCalledTimes(context.nextRelease.length);
        for (const packageNextRelease of context.nextRelease) {
          expect(removeTag).toHaveBeenCalledWith(packageNextRelease.gitTag, context);
          expect(removeTagOnRemoteRepository).toHaveBeenCalledWith(
            packageNextRelease.gitTag,
            context
          );
        }
      });
      it("should create release notes for all packages", async () => {
        await publish(context);
        expect(createReleaseNotes).toHaveBeenCalledTimes(context.nextRelease.length);
      });
      it("should create release notes after successful push", async () => {
        const operations: string[] = [];
        vi.mocked(push).mockImplementation(async () => {
          operations.push("push");
        });
        vi.mocked(createPullRequest).mockImplementation(async () => {
          operations.push("pullRequest");
          return mockedPullRequestReference;
        });
        vi.mocked(createReleaseNotes).mockImplementation(async () => {
          operations.push("releaseNotes");
        });
        await publish(context);
        expect(operations.lastIndexOf("push")).toBeLessThan(operations.indexOf("releaseNotes"));
      });
      it("should handle non-Error exceptions", async () => {
        vi.mocked(push).mockRejectedValue("String error");
        await expect(publish(context)).rejects.toThrow("String error");
      });
      it("should preserve error cause when rethrowing", async () => {
        vi.mocked(push).mockRejectedValue(new Error("Original", { cause: "custom-cause" }));
        vi.mocked(isDetailedError).mockReturnValue(false);
        try {
          await publish(context);
          expect.unreachable();
        } catch (error) {
          expect(error).toBeInstanceOf(Error);
          expect(error).toEqual(expect.objectContaining({ cause: "custom-cause" }));
        }
      });
    }
  );
  it("should publish all packages that return valid publishing info", async () => {
    vi.mocked(prepareReleaseNotes).mockReturnValue(mockedReleaseNotes);
    vi.mocked(preparePublishing)
      .mockResolvedValueOnce({
        name: "@monorepo/a",
        packageManifestName: "@monorepo/a",
        pathname: "packages/a",
        version: "1.0.0",
        packageManager,
        args: []
      })
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce({
        name: "@monorepo/c",
        packageManifestName: "@monorepo/c",
        pathname: "packages/c",
        version: "1.0.0",
        packageManager,
        args: []
      });
    await publish(mockedContextInMonorepoWithNextRelease);
    expect(publishToRegistry).toHaveBeenCalledTimes(2);
  });
});
