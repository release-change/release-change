import type { Context, DetailedError } from "@release-change/shared";

import path from "node:path";

import { getPackageVersion } from "@release-change/get-packages";
import { getAllTags, getLatestValidTag, getVersionFromTag } from "@release-change/git";
import { addErrorToContext, checkErrorType, setLogger } from "@release-change/logger";
import { assert, expect, it, vi } from "vitest";

import { setLastRelease } from "../src/index.js";
import { mockedContext, mockedContextWithIneligibleBranch } from "./fixtures/mocked-context.js";
import { mockedGitTags } from "./fixtures/mocked-git-tags.js";
import { mockedLastReleaseCases } from "./fixtures/mocked-last-release-cases.js";
import { mockedLogger } from "./fixtures/mocked-logger.js";

vi.mock("@release-change/logger", () => ({
  addErrorToContext: vi.fn(),
  checkErrorType: vi.fn(),
  setLogger: vi.fn()
}));
vi.mock("@release-change/git", () => ({
  getAllTags: vi.fn(),
  getLatestValidTag: vi.fn(),
  getVersionFromTag: vi.fn()
}));
vi.mock("@release-change/get-packages", () => ({
  getPackageVersion: vi.fn()
}));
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

it("should throw an error if the latest valid tag cannot be performed", () => {
  const mockedErrorMessage =
    "Failed to get the latest valid tag: No release type found for the branch main.";
  const mockedError = new Error(mockedErrorMessage, {
    cause: {
      title: "Failed to get the latest valid tag",
      message: "No release type found for the branch main.",
      details: {
        output: "packageName: undefined"
      }
    }
  });
  vi.mocked(getLatestValidTag).mockImplementation(() => {
    throw mockedError;
  });
  vi.mocked(checkErrorType).mockReturnValue(mockedErrorMessage);
  setLastRelease(mockedContext);
  expect(mockedLogger.logError).toHaveBeenCalledWith(mockedErrorMessage);
  assert.deepNestedInclude(mockedContext.errors, mockedError.cause);
});
it("should throw an error if the version cannot be performed from tag", () => {
  const mockedErrorMessage =
    "Failed to get the version from tag: No version could be extracted from tag v1.0.0.";
  const mockedError = new Error(mockedErrorMessage, {
    cause: {
      title: "Failed to get the version from tag",
      message: "No version could be extracted from tag v1.0.0.",
      details: {
        output: "tag: v1.0.0"
      }
    }
  });
  vi.mocked(getAllTags).mockReturnValue([]);
  vi.mocked(getLatestValidTag).mockReturnValue("v1.0.0");
  vi.mocked(getVersionFromTag).mockImplementation(() => {
    throw mockedError;
  });
  vi.mocked(checkErrorType).mockReturnValue(mockedErrorMessage);
  setLastRelease(mockedContext);
  expect(mockedLogger.logError).toHaveBeenCalledWith(mockedErrorMessage);
  assert.deepNestedInclude(mockedContext.errors, mockedError.cause);
});
it("should throw an error if the package version cannot be performed", () => {
  const mockedErrorMessage = `Failed to get the package version: The \`version\` property was not found for ${mockedContext.cwd}/package.json.`;
  const mockedError = new Error(mockedErrorMessage, {
    cause: {
      title: "Failed to get the package version",
      message: `The \`version\` property was not found for ${mockedContext.cwd}/package.json.`,
      details: {
        output: `path: ${mockedContext.cwd}/package.json`
      }
    }
  });
  vi.mocked(getLatestValidTag).mockReturnValue(null);
  vi.mocked(getVersionFromTag).mockReturnValue("1.0.0");
  vi.mocked(getPackageVersion).mockImplementation(() => {
    throw mockedError;
  });
  vi.mocked(checkErrorType).mockReturnValue(mockedErrorMessage);
  setLastRelease(mockedContext);
  expect(mockedLogger.logError).toHaveBeenCalledWith(mockedErrorMessage);
  assert.deepNestedInclude(mockedContext.errors, mockedError.cause);
});
it("should not call `getLatestValidTag()` if the package cannot publish from the branch", () => {
  setLastRelease(mockedContextWithIneligibleBranch);
  expect(getLatestValidTag).not.toHaveBeenCalled();
});
it.each(mockedLastReleaseCases)(
  "should add the last release to the context on branch $branch with $title",
  ({ usedContext, branch, packages, expectedRef }) => {
    const context: Context = {
      ...usedContext,
      branch,
      packages: packages.map(({ name, pathname }) => ({ name, pathname })),
      errors: []
    };
    const gitTags = packages.some(({ gitTag }) => gitTag) ? mockedGitTags : [];
    vi.mocked(getAllTags).mockReturnValue(gitTags);
    vi.mocked(getLatestValidTag).mockImplementation(
      (_gitTags, packageName) => packages.find(({ name }) => name === packageName)?.gitTag ?? null
    );
    vi.mocked(getVersionFromTag).mockImplementation(tag => tag.replace(/^@[^@]+@v?|v/, ""));
    vi.mocked(getPackageVersion).mockImplementation(
      packageManifestPath =>
        packages.find(
          ({ pathname }) => path.join(context.cwd, pathname, "package.json") === packageManifestPath
        )?.packageVersion ?? null
    );
    setLastRelease(context);
    expect(getAllTags).toHaveBeenCalledOnce();
    expect(getLatestValidTag).toHaveBeenCalledTimes(packages.length);
    for (const { name } of packages) {
      expect(getLatestValidTag).toHaveBeenCalledWith(gitTags, name, context);
    }
    expect(getPackageVersion).toHaveBeenCalledTimes(
      packages.filter(({ gitTag }) => !gitTag).length
    );
    assert.deepEqual(context.lastRelease, {
      ref: expectedRef,
      packages: packages.map(({ name, pathname, gitTag, expectedVersion }) => ({
        name,
        pathname,
        gitTag,
        version: expectedVersion
      }))
    });
  }
);
