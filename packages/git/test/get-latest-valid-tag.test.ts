import type { Config, Context } from "@release-change/shared";

import { expect, it } from "vitest";

import { getLatestValidTag } from "../src/index.js";
import { mockedRepositoryUrl } from "./fixtures/mocked-repository-url.js";

const mockedConfig: Config = {
  branches: ["alpha", "beta", "main", "master", "next"],
  releaseType: {
    alpha: {
      channel: "alpha",
      prerelease: true,
      prereleaseIdentifier: "alpha"
    },
    beta: {
      channel: "beta",
      prerelease: true,
      prereleaseIdentifier: "beta"
    },
    main: {
      channel: "default"
    },
    next: {
      channel: "next",
      prerelease: true,
      prereleaseIdentifier: "rc"
    }
  },
  isMonorepo: false,
  dependencyUpdateMethod: null,
  debug: false,
  dryRun: false,
  repositoryUrl: mockedRepositoryUrl,
  remoteName: "origin"
};
const mockedInvalidConfig = {
  branches: mockedConfig.branches,
  releaseType: {},
  debug: mockedConfig.debug,
  dryRun: mockedConfig.dryRun,
  repositoryUrl: mockedConfig.repositoryUrl,
  remoteName: mockedConfig.remoteName
};
const mockedContext: Context = {
  cwd: "/fake/path",
  env: {},
  config: mockedConfig,
  ci: {
    isCi: true,
    isPullRequest: false
  },
  isAppTool: false,
  packages: [{ name: "", pathname: "." }],
  releaseInfos: [],
  errors: [],
  branch: "main"
};
const mockedContextInMonorepo = {
  ...mockedContext,
  config: { ...mockedConfig, isMonorepo: true }
} as Context;
const mockedContextWithInvalidConfig = {
  cwd: mockedContext.cwd,
  env: {},
  config: mockedInvalidConfig,
  packages: [{ name: "", pathname: "." }],
  branch: "main"
} as Context;
const mockedValidGitTags = [
  "v0.1.0",
  "v0.2.0",
  "v1.0.0",
  "v1.0.1",
  "v1.1.0",
  "v2.0.0",
  "v2.0.0-alpha.1",
  "v2.0.0-alpha.2",
  "v2.0.0-alpha.3",
  "v2.0.0-alpha.4",
  "v2.0.0-beta.1",
  "v2.0.0-beta.2",
  "v2.0.0-beta.3",
  "v2.0.0-rc.1",
  "v2.0.0-rc.2"
];
const mockedValidGitTagsInMonorepo = [
  "@monorepo/a@0.1.0",
  "@monorepo/a@0.2.0",
  "@monorepo/a@1.0.0",
  "@monorepo/a@1.0.1",
  "@monorepo/a@1.1.0",
  "@monorepo/a@2.0.0",
  "@monorepo/a@2.0.0-alpha.1",
  "@monorepo/a@2.0.0-alpha.2",
  "@monorepo/a@2.0.0-alpha.3",
  "@monorepo/a@2.0.0-alpha.4",
  "@monorepo/a@2.0.0-beta.1",
  "@monorepo/a@2.0.0-beta.2",
  "@monorepo/a@2.0.0-beta.3",
  "@monorepo/a@2.0.0-rc.1",
  "@monorepo/a@2.0.0-rc.2",
  "@monorepo/a@v0.0.1",
  "@monorepo/b@0.1.0",
  "@monorepo/b@0.2.0",
  "@monorepo/b@1.0.0",
  "@monorepo/b@1.0.1",
  "@monorepo/b@1.1.0",
  "@monorepo/b@2.0.0",
  "@monorepo/b@2.0.0-alpha.1",
  "@monorepo/b@2.0.0-alpha.2",
  "@monorepo/b@2.0.0-alpha.3",
  "@monorepo/b@2.0.0-alpha.4",
  "@monorepo/b@2.0.0-beta.1",
  "@monorepo/b@2.0.0-beta.2",
  "@monorepo/b@2.0.0-beta.3",
  "@monorepo/b@2.0.0-rc.1",
  "@monorepo/b@2.0.0-rc.2",
  "@monorepo/b@v0.0.1"
];
const mockedInvalidGitTags = [
  "v0.1",
  "v0.2",
  "v1",
  "v1.1",
  "v2",
  "v2-alpha.1",
  "v2-alpha.2",
  "v2-alpha.3",
  "v2-alpha.4",
  "v2-beta.1",
  "v2-beta.2",
  "v2-beta.3",
  "v2-rc.1",
  "v2-rc.2"
];
const mockedContexts = [
  {
    branch: "main",
    gitTag: "v2.0.0"
  },
  {
    branch: "next",
    gitTag: "v2.0.0-rc.2"
  },
  {
    branch: "beta",
    gitTag: "v2.0.0-beta.3"
  },
  {
    branch: "alpha",
    gitTag: "v2.0.0-alpha.4"
  }
];
const mockedPackages = [
  { name: "", branch: "main", expectedGitTag: "v2.0.0" },
  { name: "", branch: "next", expectedGitTag: "v2.0.0-rc.2" },
  { name: "", branch: "beta", expectedGitTag: "v2.0.0-beta.3" },
  { name: "", branch: "alpha", expectedGitTag: "v2.0.0-alpha.4" },
  { name: "@monorepo/a", branch: "main", expectedGitTag: "@monorepo/a@2.0.0" },
  { name: "@monorepo/a", branch: "next", expectedGitTag: "@monorepo/a@2.0.0-rc.2" },
  { name: "@monorepo/a", branch: "beta", expectedGitTag: "@monorepo/a@2.0.0-beta.3" },
  { name: "@monorepo/a", branch: "alpha", expectedGitTag: "@monorepo/a@2.0.0-alpha.4" },
  { name: "@monorepo/b", branch: "main", expectedGitTag: "@monorepo/b@2.0.0" },
  { name: "@monorepo/b", branch: "next", expectedGitTag: "@monorepo/b@2.0.0-rc.2" },
  { name: "@monorepo/b", branch: "beta", expectedGitTag: "@monorepo/b@2.0.0-beta.3" },
  { name: "@monorepo/b", branch: "alpha", expectedGitTag: "@monorepo/b@2.0.0-alpha.4" },
  { name: "@monorepo/c", branch: "main", expectedGitTag: null },
  { name: "@monorepo/c", branch: "next", expectedGitTag: null },
  { name: "@monorepo/c", branch: "beta", expectedGitTag: null },
  { name: "@monorepo/c", branch: "alpha", expectedGitTag: null }
];

it("should throw an error message when the branch is unknown", () => {
  expect(() => getLatestValidTag(mockedValidGitTags, "", { ...mockedContext, branch: "" })).toThrow(
    new Error("Failed to get the latest valid tag: No branch name found.", {
      cause: {
        title: "Failed to get the latest valid tag",
        message: "No branch name found.",
        details: {
          output: "packageName: "
        }
      }
    })
  );
});
it("should throw an error message when the release type is not found for the branch", () => {
  expect(() => getLatestValidTag(mockedValidGitTags, "", mockedContextWithInvalidConfig)).toThrow(
    new Error("Failed to get the latest valid tag: No release type found for the branch main.", {
      cause: {
        title: "Failed to get the latest valid tag",
        message: "No release type found for the branch main.",
        details: {
          output: "packageName: "
        }
      }
    })
  );
});
it("should return `null` if no valid Git tag is available", () => {
  expect(getLatestValidTag(mockedInvalidGitTags, "", mockedContext)).toBe(null);
});
it.each(mockedContexts)(
  "should return the first relevant Git tag for branch $branch",
  ({ branch, gitTag }) => {
    const context = { ...mockedContext, branch };
    expect(getLatestValidTag(mockedValidGitTags, "", context)).toBe(gitTag);
  }
);
it.each(mockedPackages)(
  "should return $expectedGitTag for package '$name' and branch $branch",
  ({ name, branch, expectedGitTag }) => {
    const context = { ...mockedContextInMonorepo, branch };
    expect(
      getLatestValidTag([...mockedValidGitTagsInMonorepo, ...mockedValidGitTags], name, context)
    ).toBe(expectedGitTag);
  }
);
