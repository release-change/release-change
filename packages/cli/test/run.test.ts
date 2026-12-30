import type { CliOptions, ContextBase } from "@release-change/shared";

import { configureCiEnvironment, isUsableEnvironment } from "@release-change/ci";
import { getReleaseType } from "@release-change/commit-analyser";
import { getConfig, setConfig } from "@release-change/config";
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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { run } from "../src/run.js";
import { mockedLogger } from "./fixtures/mocked-logger.js";

const mockedCliOptions: CliOptions = { debug: true };
const mockedContextBase: ContextBase = {
  cwd: "/fake/path",
  env: {},
  config: { debug: false },
  errors: []
};
const mockedPackages = [
  {
    packages: [{ name: "", pathname: "." }],
    expectedToBeMonorepo: false
  },
  {
    packages: [
      { name: "", pathname: "." },
      { name: "@monorepo/a", pathname: "packages/a" },
      { name: "@monorepo/b", pathname: "packages/b" }
    ],
    expectedToBeMonorepo: true
  }
];

vi.mock("@release-change/logger", () => ({ setLogger: vi.fn(), checkErrorType: vi.fn() }));
vi.mock("@release-change/ci", () => ({
  isAppToolDetected: vi.fn(),
  configureCiEnvironment: vi.fn(),
  isUsableEnvironment: vi.fn()
}));
vi.mock("@release-change/config", () => ({
  getConfig: vi.fn(),
  setConfig: vi.fn(),
  debugConfig: vi.fn()
}));
vi.mock("@release-change/git", () => ({
  checkRepository: vi.fn(),
  getBranchName: vi.fn(),
  checkBranch: vi.fn(),
  checkPushPermissions: vi.fn(),
  getCommitsSinceRef: vi.fn()
}));
vi.mock("@release-change/commit-analyser", () => ({ getReleaseType: vi.fn() }));
vi.mock("@release-change/release", () => ({
  setLastRelease: vi.fn(),
  setNextRelease: vi.fn(),
  publish: vi.fn()
}));
vi.mock("@release-change/get-packages", () => ({
  getPackages: vi.fn(),
  isMonorepo: vi.fn()
}));
vi.mock("@release-change/github", () => ({
  setCommitterName: vi.fn(),
  setCommitterEmail: vi.fn(),
  getRelatedPullRequestsAndIssues: vi.fn(),
  closeIssue: vi.fn(),
  postFailComment: vi.fn(),
  postSuccessComment: vi.fn(),
  tagPullRequestAndIssue: vi.fn()
}));
vi.mocked(setLogger).mockReturnValue(mockedLogger);
vi.mocked(getBranchName).mockReturnValue("main");
vi.mocked(setCommitterName).mockResolvedValue("mocked-committer-name[bot]");
vi.mocked(setCommitterEmail).mockResolvedValue(
  "0+mocked-committer-name[bot]@users.noreply.github.com"
);
vi.mocked(checkBranch).mockImplementation(() => undefined);
vi.mocked(checkPushPermissions).mockResolvedValue();
vi.mocked(getCommitsSinceRef).mockResolvedValue([
  {
    isMergeCommit: true,
    sha: "4013e0fe6eb7f5a0b9cb81f0967e89fdbe1088f5",
    message: "feat(release): set last release (#75)",
    body: [],
    footer: [],
    releaseType: "minor"
  }
]);
vi.mocked(setNextRelease).mockImplementation(() => {});
vi.mocked(getReleaseType).mockReturnValue([
  { name: "@monorepo/a", releaseType: null },
  { name: "@monorepo/b", releaseType: null },
  { name: "", releaseType: null }
]);
vi.mocked(getRelatedPullRequestsAndIssues).mockResolvedValue();

beforeEach(() => {
  const mockedConfig = {
    debug: mockedContextBase.config.debug,
    dryRun: false,
    branches: ["main"],
    isMonorepo: false,
    remoteName: "origin",
    repositoryUrl: "https://github.com/user-id/repo-name",
    releaseType: { main: { channel: "default" } }
  };
  vi.mocked(getConfig).mockReturnValue(mockedConfig);
  vi.mocked(setConfig).mockReturnValue(mockedConfig);
  vi.mocked(setLastRelease).mockImplementation(() => {});
});

it("should log the start of the CLI run", async () => {
  await run(mockedCliOptions, mockedContextBase);
  expect(mockedLogger.logInfo).toHaveBeenCalledWith(expect.stringContaining("Running"));
});
it("should configure CI environment", async () => {
  const mockedConfigureCiEnvironment = vi
    .mocked(configureCiEnvironment)
    .mockReturnValue({ isCi: true, isPullRequest: false });
  await run(mockedCliOptions, mockedContextBase);
  expect(mockedConfigureCiEnvironment).toHaveBeenCalledWith(mockedContextBase.env);
});
it.each(mockedPackages)(
  "should get packages and determine if it is a monorepo",
  async ({ packages, expectedToBeMonorepo }) => {
    const mockedGetPackages = vi.mocked(getPackages).mockResolvedValue(packages);
    const mockedIsMonorepo = vi.mocked(isMonorepo).mockReturnValue(expectedToBeMonorepo);
    await run(mockedCliOptions, mockedContextBase);
    expect(mockedGetPackages).toHaveBeenCalledWith(mockedContextBase);
    expect(mockedIsMonorepo).toHaveBeenCalledWith(packages);
  }
);
it("should call `checkRepository`", async () => {
  const mockedCheckRepository = vi.mocked(checkRepository).mockResolvedValue(0);
  await run(mockedCliOptions, mockedContextBase);
  expect(mockedCheckRepository).toHaveBeenCalledWith(
    expect.objectContaining({
      cwd: mockedContextBase.cwd,
      env: mockedContextBase.env,
      errors: mockedContextBase.errors
    }),
    mockedLogger
  );
});
it("should not get committer identity if dry-run mode is enabled", async () => {
  const mockedConfig = {
    debug: mockedContextBase.config.debug,
    dryRun: true,
    branches: ["main"],
    isMonorepo: false,
    remoteName: "origin",
    repositoryUrl: "https://github.com/user-id/repo-name",
    releaseType: { main: { channel: "default" } }
  };
  vi.mocked(getConfig).mockReturnValue(mockedConfig);
  vi.mocked(setConfig).mockReturnValue(mockedConfig);
  vi.mocked(isUsableEnvironment).mockReturnValue(true);
  vi.mocked(setCommitterName).mockClear();
  vi.mocked(setCommitterEmail).mockClear();
  const mockedContextBaseWithDryRun = {
    ...mockedContextBase,
    env: {},
    nextRelease: {}
  };
  await run(mockedCliOptions, mockedContextBaseWithDryRun);
  expect(setCommitterName).not.toHaveBeenCalled();
  expect(setCommitterEmail).not.toHaveBeenCalled();
  expect(mockedContextBaseWithDryRun.env).toEqual({});
});
it("should set committer identity if CI is usable and dry-run mode is disabled", async () => {
  vi.mocked(isUsableEnvironment).mockReturnValue(true);
  const mockedContextBaseWithNextRelease = {
    ...mockedContextBase,
    env: {},
    nextRelease: {}
  };
  await run(mockedCliOptions, mockedContextBaseWithNextRelease);
  expect(mockedContextBaseWithNextRelease.env).toEqual({
    GIT_AUTHOR_NAME: "mocked-committer-name[bot]",
    GIT_AUTHOR_EMAIL: "0+mocked-committer-name[bot]@users.noreply.github.com",
    GIT_COMMITTER_NAME: "mocked-committer-name[bot]",
    GIT_COMMITTER_EMAIL: "0+mocked-committer-name[bot]@users.noreply.github.com",
    RELEASE_CHANGE_USER: "mocked-committer-name[bot]"
  });
});
it("should set last release if CI is usable", async () => {
  vi.mocked(isUsableEnvironment).mockReturnValue(true);
  const mockedSetLastRelease = vi.mocked(setLastRelease).mockImplementation(() => undefined);
  await run(mockedCliOptions, mockedContextBase);
  expect(mockedSetLastRelease).toHaveBeenCalledWith(expect.any(Object));
});
it("should not publish if dry-run mode is enabled", async () => {
  const mockContextBaseWithDryRun = {
    ...mockedContextBase,
    config: { ...mockedContextBase.config, dryRun: true },
    nextRelease: {}
  };
  const mockedConfig = {
    debug: mockedContextBase.config.debug,
    dryRun: true,
    branches: ["main"],
    isMonorepo: false,
    remoteName: "origin",
    repositoryUrl: "https://github.com/user-id/repo-name",
    releaseType: { main: { channel: "default" } }
  };
  vi.mocked(getConfig).mockReturnValue(mockedConfig);
  vi.mocked(setConfig).mockReturnValue(mockedConfig);
  vi.mocked(isUsableEnvironment).mockReturnValue(true);
  await run(mockedCliOptions, mockContextBaseWithDryRun);
  expect(mockedLogger.logWarn).toHaveBeenCalledWith(
    "The dry-run mode is enabled; therefore, the release will not be published."
  );
});
it("should publish if dry-run mode is disabled", async () => {
  vi.mocked(isUsableEnvironment).mockReturnValue(true);
  const mockedPublish = vi.mocked(publish).mockResolvedValue();
  const mockContextBaseWithNoDryRun = {
    ...mockedContextBase,
    nextRelease: {}
  };
  await run(mockedCliOptions, mockContextBaseWithNoDryRun);
  expect(mockedPublish).toHaveBeenCalled();
});
describe("post-publication handling", () => {
  const mockedReferences = [
    { number: 1, isPullRequest: true, gitTags: ["v1.0.0"] },
    { number: 2, isPullRequest: false, gitTags: ["v1.0.0"] }
  ];
  const mockedError = new Error("Some error");
  const mockedErrorMessage = "Some error message.";

  beforeEach(() => {
    vi.mocked(isUsableEnvironment).mockReturnValue(true);
    vi.mocked(checkErrorType).mockReturnValue(mockedErrorMessage);
    vi.mocked(setNextRelease).mockImplementation((_releaseType, context) => {
      context.nextRelease = [{ name: "", pathname: ".", gitTag: "v1.0.0", version: "1.0.0" }];
    });
    vi.mocked(getRelatedPullRequestsAndIssues).mockImplementation(async (_commits, context) => {
      context.references = mockedReferences;
    });
    vi.mocked(publish).mockResolvedValue();
    vi.mocked(postSuccessComment).mockResolvedValue();
    vi.mocked(closeIssue).mockResolvedValue();
    vi.mocked(tagPullRequestAndIssue).mockResolvedValue();
    vi.mocked(postFailComment).mockResolvedValue();
  });
  afterEach(() => {
    vi.mocked(setNextRelease).mockImplementation(() => {});
    vi.mocked(getRelatedPullRequestsAndIssues).mockResolvedValue();
  });

  it("should post success comments, close issues and tag references if the publication succeeds", async () => {
    await run(mockedCliOptions, mockedContextBase);
    expect(postSuccessComment).toHaveBeenCalledTimes(mockedReferences.length);
    expect(closeIssue).toHaveBeenCalledTimes(1);
    expect(closeIssue).toHaveBeenCalledWith(2, expect.any(Object));
    expect(tagPullRequestAndIssue).toHaveBeenCalledTimes(mockedReferences.length);
    expect(postFailComment).not.toHaveBeenCalled();
  });
  it.each([
    {
      title: "`postSuccessComment()`",
      mockFailure: () => vi.mocked(postSuccessComment).mockRejectedValue(mockedError)
    },
    {
      title: "`closeIssue()`",
      mockFailure: () => vi.mocked(closeIssue).mockRejectedValue(mockedError)
    },
    {
      title: "`tagPullRequestAndIssue()`",
      mockFailure: () => vi.mocked(tagPullRequestAndIssue).mockRejectedValue(mockedError)
    }
  ])(
    "should not post a fail comment if the publication succeeds, but $title fails",
    async ({ mockFailure }) => {
      mockFailure();
      await expect(run(mockedCliOptions, mockedContextBase)).resolves.toBeUndefined();
      expect(postFailComment).not.toHaveBeenCalled();
      expect(mockedLogger.logError).toHaveBeenCalledWith(mockedErrorMessage);
      expect(checkErrorType).toHaveBeenCalledWith(mockedError);
    }
  );
  it("should keep handling the next references if handling one of them fails", async () => {
    vi.mocked(postSuccessComment).mockRejectedValueOnce(mockedError);
    await run(mockedCliOptions, mockedContextBase);
    expect(postSuccessComment).toHaveBeenCalledTimes(mockedReferences.length);
    expect(tagPullRequestAndIssue).toHaveBeenCalledTimes(1);
    expect(tagPullRequestAndIssue).toHaveBeenCalledWith(mockedReferences[1], expect.any(Object));
    expect(closeIssue).toHaveBeenCalledWith(2, expect.any(Object));
  });
  it("should post a fail comment on each reference and nothing else if the publication fails", async () => {
    vi.mocked(publish).mockRejectedValueOnce(mockedError);
    await expect(run(mockedCliOptions, mockedContextBase)).resolves.toBeUndefined();
    expect(postFailComment).toHaveBeenCalledTimes(mockedReferences.length);
    for (const reference of mockedReferences) {
      expect(postFailComment).toHaveBeenCalledWith(reference, expect.any(Object));
    }
    expect(postSuccessComment).not.toHaveBeenCalled();
    expect(closeIssue).not.toHaveBeenCalled();
    expect(tagPullRequestAndIssue).not.toHaveBeenCalled();
  });
  it("should keep posting fail comments on the next references if posting one of them fails", async () => {
    vi.mocked(publish).mockRejectedValueOnce(mockedError);
    vi.mocked(postFailComment).mockRejectedValueOnce(mockedError);
    await expect(run(mockedCliOptions, mockedContextBase)).resolves.toBeUndefined();
    expect(postFailComment).toHaveBeenCalledTimes(mockedReferences.length);
    expect(postFailComment).toHaveBeenLastCalledWith(mockedReferences[1], expect.any(Object));
    expect(mockedLogger.logError).toHaveBeenCalledWith(mockedErrorMessage);
  });
});
