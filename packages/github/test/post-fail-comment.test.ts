import { getIssueAndPullRequestToken } from "@release-change/ci";
import { checkErrorType, setLogger } from "@release-change/logger";
import {
  expurgateSecrets,
  formatDetailedError,
  GITHUB_API_ACCEPT_HEADER,
  GITHUB_API_VERSION
} from "@release-change/shared";
import { describe, expect, it, vi } from "vitest";

import { getRepositoryRelatedEndpoint, postFailComment } from "../src/index.js";
import {
  mockedContextWithNextRelease,
  mockedContextWithNextReleaseInMonorepo,
  mockedContextWithoutBranch
} from "./fixtures/mocked-context.js";
import { mockedFailComments } from "./fixtures/mocked-fail-comments.js";
import { mockedFailureFetches } from "./fixtures/mocked-failure-fetches.js";
import { mockedFetch } from "./fixtures/mocked-fetch.js";
import { mockedLogger } from "./fixtures/mocked-logger.js";
import { mockedIssuePRToken, mockedToken } from "./fixtures/mocked-token.js";
import { mockedUriForComments } from "./fixtures/mocked-uri.js";

global.fetch = mockedFetch;

vi.mock("@release-change/shared", () => ({
  formatDetailedError: vi.fn(),
  runCommand: vi.fn(),
  expurgateSecrets: vi.fn(),
  GITHUB_API_VERSION: "2026-03-10",
  GITHUB_API_ACCEPT_HEADER: "application/vnd.github+json"
}));
vi.mock("@release-change/logger", () => ({ checkErrorType: vi.fn(), setLogger: vi.fn() }));
vi.mock("@release-change/ci", () => ({
  getIssueAndPullRequestToken: vi.fn()
}));
vi.mock("../src/get-repository-related-endpoint.js", () => ({
  getRepositoryRelatedEndpoint: vi.fn()
}));
vi.mocked(setLogger).mockReturnValue(mockedLogger);
vi.mocked(getRepositoryRelatedEndpoint).mockReturnValue(
  "https://api.github.com/repos/user-id/repo-name"
);
vi.mocked(getIssueAndPullRequestToken).mockReturnValue(mockedIssuePRToken);

describe.each(mockedFailComments)(
  "for $type and reference $reference",
  ({ type, isMonorepo, reference, errors, expectedBody }) => {
    it("should throw an error if no branch is defined", async () => {
      const expectedError = new Error(
        "Failed to post the fail comment: The target branch is not defined.",
        {
          cause: {
            title: "Failed to post the fail comment",
            message: "The target branch is not defined.",
            details: {
              output: "targetBranch: undefined"
            }
          }
        }
      );
      vi.mocked(formatDetailedError).mockReturnValue(expectedError);
      await expect(postFailComment(reference, mockedContextWithoutBranch)).rejects.toThrow(
        "The target branch is not defined."
      );
    });
    it("should throw an error when the request fails", async () => {
      vi.mocked(mockedFetch).mockRejectedValue(new Error("Failed to request the URI."));
      await expect(postFailComment(reference, mockedContextWithNextRelease)).rejects.toThrow(
        "Failed to request the URI."
      );
    });
    it.each(mockedFailureFetches)("$title", async ({ response, expectedError }) => {
      vi.mocked(mockedFetch).mockResolvedValue({
        ...response,
        json: () => Promise.resolve({ message: response.statusText })
      });
      vi.mocked(formatDetailedError).mockReturnValue(expectedError);
      await expect(postFailComment(reference, mockedContextWithNextRelease)).rejects.toThrow(
        expectedError
      );
      expect(mockedLogger.logError).toHaveBeenCalledWith(
        `Failed to post the fail comment on ${type} #${reference.number}.`
      );
      expect(process.exitCode).toBe(response.status);
    });
    it("should log a warning message if the URI is not found", async () => {
      const context = isMonorepo
        ? { ...mockedContextWithNextReleaseInMonorepo, errors }
        : { ...mockedContextWithNextRelease, errors };
      vi.mocked(checkErrorType).mockImplementation(error =>
        error instanceof Error ? error.message : String(error)
      );
      vi.mocked(mockedFetch).mockResolvedValue({
        status: 404,
        statusText: "Not Found",
        json: () => Promise.resolve({ message: "Not Found" })
      });
      await postFailComment(reference, context);
      expect(mockedLogger.logWarn).toHaveBeenCalledWith(
        `The resource requested for ${type} #123 has not been found; therefore, the fail comment has not been added.`
      );
    });
    it("should post a fail comment", async () => {
      const context = isMonorepo
        ? { ...mockedContextWithNextReleaseInMonorepo, errors }
        : { ...mockedContextWithNextRelease, errors };
      vi.mocked(mockedFetch).mockResolvedValue({
        status: 201,
        statusText: "Created",
        json: () => Promise.resolve({ message: "Created" })
      });
      vi.mocked(expurgateSecrets).mockReturnValue(
        expectedBody.replaceAll(mockedToken, "***").replaceAll(mockedIssuePRToken, "***")
      );
      await postFailComment(reference, context);
      expect(mockedFetch).toHaveBeenCalledWith(mockedUriForComments, {
        method: "POST",
        headers: {
          Accept: GITHUB_API_ACCEPT_HEADER,
          Authorization: `Bearer ${mockedIssuePRToken}`,
          "Content-Type": "application/json",
          "X-GitHub-Api-Version": GITHUB_API_VERSION
        },
        body: JSON.stringify({
          body: expectedBody
        })
      });
      expect(mockedLogger.logInfo).toHaveBeenCalledWith(`Added fail comment on ${type} #123.`);
    });
  }
);
