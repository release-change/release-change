import { getIssueAndPullRequestToken } from "@release-change/ci";
import { setLogger } from "@release-change/logger";
import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  enableAutoMerge,
  GITHUB_GRAPHQL_API_ENDPOINT,
  setCommitterEmail,
  setCommitterName
} from "../src/index.js";
import { mockedAutoMergeEnablings } from "./fixtures/mocked-auto-merge-enablings.js";
import { mockedAutoMergeEnablingsInMonorepo } from "./fixtures/mocked-auto-merge-enablings-in-monorepo.js";
import { mockedContext, mockedContextInMonorepo } from "./fixtures/mocked-context.js";
import { mockedFetch } from "./fixtures/mocked-fetch.js";
import { mockedLogger } from "./fixtures/mocked-logger.js";
import { mockedIssuePRToken } from "./fixtures/mocked-token.js";

const mockedNumber = 123;
const mockedNodeId = "fake_ID";
const mockedPullRequestReference = {
  pullRequestNumber: mockedNumber,
  pullRequestId: mockedNodeId,
  commits: ["fake-commit"]
};
const mockedMergeOptions = {
  autoMergeAllowed: true,
  mergeCommitAllowed: true,
  rebaseMergeAllowed: true,
  squashMergeAllowed: true
};

global.fetch = mockedFetch;

vi.mock("@release-change/shared", () => ({
  formatDetailedError: vi.fn(),
  parsePathname: vi.fn()
}));
vi.mock("@release-change/logger", () => ({ setLogger: vi.fn() }));
vi.mock("@release-change/ci", () => ({
  getIssueAndPullRequestToken: vi.fn()
}));
vi.mock("../src/set-committer-name.js", () => ({
  setCommitterName: vi.fn()
}));
vi.mock("../src/set-committer-email.js", () => ({
  setCommitterEmail: vi.fn()
}));
vi.mocked(setCommitterName).mockResolvedValue("mocked-committer-name[bot]");
vi.mocked(setCommitterEmail).mockResolvedValue(
  "0+mocked-committer-name[bot]@users.noreply.github.com"
);

beforeEach(() => {
  vi.mocked(setLogger).mockReturnValue(mockedLogger);
  vi.mocked(getIssueAndPullRequestToken).mockReturnValue(mockedIssuePRToken);
});

it("should log a warning when the response is an empty object", async () => {
  vi.mocked(mockedFetch).mockResolvedValue({
    json: () => Promise.resolve({})
  });
  await enableAutoMerge(mockedPullRequestReference, mockedMergeOptions, mockedContext);
  expect(mockedLogger.logWarn).toHaveBeenCalledWith(
    "Failed to enable the auto-merge for the pull request."
  );
});
it("should log a warning when the response has errors", async () => {
  vi.mocked(mockedFetch).mockResolvedValue({
    json: () =>
      Promise.resolve({
        errors: [
          {
            message: "Error message 1"
          },
          {
            message: "Error message 2"
          }
        ]
      })
  });
  await enableAutoMerge(mockedPullRequestReference, mockedMergeOptions, mockedContext);
  expect(mockedLogger.logWarn).toHaveBeenCalledWith(
    "Failed to enable the auto-merge for the pull request."
  );
});
it("should not fetch the GitHub GraphQL API if the auto-merge is not allowed", async () => {
  const mergeOptions = {
    autoMergeAllowed: false,
    mergeCommitAllowed: true,
    rebaseMergeAllowed: true,
    squashMergeAllowed: true
  };
  await enableAutoMerge(mockedPullRequestReference, mergeOptions, mockedContext);
  expect(mockedFetch).not.toHaveBeenCalled();
});
it("should not fetch the GitHub GraphQL API if no merge method is found", async () => {
  const mergeOptions = {
    autoMergeAllowed: true,
    mergeCommitAllowed: false,
    rebaseMergeAllowed: false,
    squashMergeAllowed: false
  };
  await enableAutoMerge(mockedPullRequestReference, mergeOptions, mockedContext);
  expect(mockedFetch).not.toHaveBeenCalled();
});
it("should not fetch the GitHub GraphQL API if no commmits are provided", async () => {
  const mergeOptions = {
    autoMergeAllowed: true,
    mergeCommitAllowed: false,
    rebaseMergeAllowed: false,
    squashMergeAllowed: false
  };
  await enableAutoMerge(
    { ...mockedPullRequestReference, commits: [] },
    mergeOptions,
    mockedContext
  );
  expect(mockedFetch).not.toHaveBeenCalled();
});
describe.each(mockedAutoMergeEnablings)(
  "for $mergeOptions and merge method $expectedMergeMethod",
  ({
    pullRequestReference,
    mergeOptions,
    expectedMergeMethod,
    expectedCommitHeadline,
    expectedCommitBody
  }) => {
    it("should log a warning when the response has both data and errors", async () => {
      vi.mocked(mockedFetch).mockResolvedValue({
        json: () =>
          Promise.resolve({
            data: {
              enablePullRequestAutoMerge: {
                pullRequest: {
                  number: pullRequestReference.pullRequestNumber,
                  autoMergeRequest: {
                    mergeMethod: expectedMergeMethod
                  }
                }
              }
            },
            errors: [
              {
                message: "Error message 1"
              },
              {
                message: "Error message 2"
              }
            ]
          })
      });
      await enableAutoMerge(pullRequestReference, mergeOptions, mockedContext);
      expect(mockedLogger.logWarn).toHaveBeenCalledWith(
        "Failed to enable the auto-merge for the pull request."
      );
    });
    it("should enable the auto-merge with the appropriate method", async () => {
      vi.mocked(mockedFetch).mockResolvedValue({
        json: () =>
          Promise.resolve({
            data: {
              enablePullRequestAutoMerge: {
                pullRequest: {
                  number: pullRequestReference.pullRequestNumber,
                  autoMergeRequest: {
                    mergeMethod: expectedMergeMethod
                  }
                }
              }
            }
          })
      });
      await enableAutoMerge(pullRequestReference, mergeOptions, mockedContext);
      expect(mockedFetch).toHaveBeenCalledWith(GITHUB_GRAPHQL_API_ENDPOINT, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${mockedIssuePRToken}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          query: `
mutation EnablePullRequestAutoMerge(
  $pullRequestId: ID!,
  $mergeMethod: PullRequestMergeMethod!,
  $commitHeadline: String,
  $commitBody: String
) {
  enablePullRequestAutoMerge(
    input: {
      pullRequestId: $pullRequestId,
      mergeMethod: $mergeMethod,
      commitHeadline: $commitHeadline,
      commitBody: $commitBody
    }
  ) {
    pullRequest {
      number
    }
  }
}
`,
          variables: {
            pullRequestId: mockedNodeId,
            mergeMethod: expectedMergeMethod,
            commitHeadline: expectedCommitHeadline,
            commitBody: expectedCommitBody
          }
        })
      });
      expect(mockedLogger.logInfo).toHaveBeenCalledWith(
        `Enabled the auto-merge for the pull request with the ${expectedMergeMethod} method.`
      );
    });
  }
);
describe.each(mockedAutoMergeEnablingsInMonorepo)(
  "for $mergeOptions and merge method $expectedMergeMethod",
  ({
    pullRequestReference,
    mergeOptions,
    expectedMergeMethod,
    expectedCommitHeadline,
    expectedCommitBody
  }) => {
    it("should log a warning when the response has both data and errors", async () => {
      vi.mocked(mockedFetch).mockResolvedValue({
        json: () =>
          Promise.resolve({
            data: {
              enablePullRequestAutoMerge: {
                pullRequest: {
                  number: pullRequestReference.pullRequestNumber,
                  autoMergeRequest: {
                    mergeMethod: expectedMergeMethod
                  }
                }
              }
            },
            errors: [
              {
                message: "Error message 1"
              },
              {
                message: "Error message 2"
              }
            ]
          })
      });
      await enableAutoMerge(pullRequestReference, mergeOptions, mockedContextInMonorepo);
      expect(mockedLogger.logWarn).toHaveBeenCalledWith(
        "Failed to enable the auto-merge for the pull request."
      );
    });
    it("should enable the auto-merge with the appropriate method in monorepo", async () => {
      vi.mocked(mockedFetch).mockResolvedValue({
        json: () =>
          Promise.resolve({
            data: {
              enablePullRequestAutoMerge: {
                pullRequest: {
                  number: pullRequestReference.pullRequestNumber,
                  autoMergeRequest: {
                    mergeMethod: expectedMergeMethod
                  }
                }
              }
            }
          })
      });
      await enableAutoMerge(pullRequestReference, mergeOptions, mockedContextInMonorepo);
      expect(mockedFetch).toHaveBeenCalledWith(GITHUB_GRAPHQL_API_ENDPOINT, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${mockedIssuePRToken}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          query: `
mutation EnablePullRequestAutoMerge(
  $pullRequestId: ID!,
  $mergeMethod: PullRequestMergeMethod!,
  $commitHeadline: String,
  $commitBody: String
) {
  enablePullRequestAutoMerge(
    input: {
      pullRequestId: $pullRequestId,
      mergeMethod: $mergeMethod,
      commitHeadline: $commitHeadline,
      commitBody: $commitBody
    }
  ) {
    pullRequest {
      number
    }
  }
}
`,
          variables: {
            pullRequestId: mockedNodeId,
            mergeMethod: expectedMergeMethod,
            commitHeadline: expectedCommitHeadline,
            commitBody: expectedCommitBody
          }
        })
      });
      expect(mockedLogger.logInfo).toHaveBeenCalledWith(
        `Enabled the auto-merge for the pull request with the ${expectedMergeMethod} method.`
      );
    });
  }
);
