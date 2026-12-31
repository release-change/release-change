import type { Context, Reference } from "@release-change/shared";
import type { GitHubResponseError } from "./github.types.js";

import { getIssueAndPullRequestToken } from "@release-change/ci";
import { setLogger } from "@release-change/logger";
import {
  agreeInNumber,
  deepInspectObject,
  formatDetailedError,
  GITHUB_API_ACCEPT_HEADER,
  GITHUB_API_VERSION
} from "@release-change/shared";

import { findNpmTagFromGitTag } from "./find-npm-tag-from-git-tag.js";
import { getRepositoryRelatedEndpoint } from "./get-repository-related-endpoint.js";

/**
 * Tags the pull request and the issue with the release information.
 * @param reference - The reference to the pull request or issue.
 * @param context - The context where the CLI is running.
 */
export const tagPullRequestAndIssue = async (
  reference: Reference,
  context: Context
): Promise<void> => {
  const { number, isPullRequest, gitTags } = reference;
  const {
    env,
    config: { debug, repositoryUrl },
    nextRelease
  } = context;
  const logger = setLogger(debug);
  logger.setScope("github");
  if (nextRelease) {
    const issuePullRequestToken = getIssueAndPullRequestToken(env);
    const repositoryEndpoint = getRepositoryRelatedEndpoint(repositoryUrl);
    const uri = `${repositoryEndpoint}/issues/${number}/labels`;
    const requestBody = {
      labels: [
        ...new Set(
          gitTags
            .map(gitTag => findNpmTagFromGitTag(gitTag, nextRelease))
            .filter(npmTag => npmTag !== null)
            .map(npmTag => `released${npmTag ? ` on @${npmTag}` : ""}`)
        )
      ]
    };
    const pullRequestAndIssueResponse = await fetch(uri, {
      method: "POST",
      headers: {
        Accept: GITHUB_API_ACCEPT_HEADER,
        Authorization: `Bearer ${issuePullRequestToken}`,
        "Content-Type": "application/json",
        "X-GitHub-Api-Version": GITHUB_API_VERSION
      },
      body: JSON.stringify(requestBody)
    });
    const { headers, status, statusText } = pullRequestAndIssueResponse;
    const pullRequestAndIssueResponseData = pullRequestAndIssueResponse.json();
    if (debug) {
      logger.setDebugScope("github:tag-pull-request-and-issue");
      logger.logDebug(`API endpoint: ${uri}`);
      logger.logDebug(`Request body: ${deepInspectObject(requestBody)}`);
      logger.logDebug(`Response status: ${status}`);
      logger.logDebug(`Response status text: ${statusText}`);
      logger.logDebug(`Response headers: ${deepInspectObject(headers)}`);
      logger.logDebug(`Response JSON: ${deepInspectObject(await pullRequestAndIssueResponseData)}`);
    }
    const issueType = isPullRequest ? "pull request" : "issue";
    if (status === 200) {
      const { labels } = requestBody;
      const totalLabels = labels.length;
      const labelEnumeration = new Intl.ListFormat("en-GB", {
        style: "long",
        type: "conjunction"
      }).format(labels.map(label => `\`${label}\``));
      const labelMessage = totalLabels
        ? ` with ${agreeInNumber(totalLabels, ["label", "labels"])} ${labelEnumeration}`
        : "";
      logger.logSuccess(`Tagged ${issueType} #${number} successfully${labelMessage}.`);
    } else if (status === 404) {
      logger.logWarn(
        `The resource requested for ${issueType} #${number} has not been found; therefore, no labels have been added.`
      );
    } else {
      const responseError: GitHubResponseError = await pullRequestAndIssueResponseData;
      const { message, documentation_url: documentationUrl } = responseError;
      const documentationReference = documentationUrl ? ` See ${documentationUrl}.` : "";
      logger.logError(`Failed to tag ${issueType} #${number}.`);
      process.exitCode = 1;
      throw formatDetailedError({
        title: "Failed to tag the issue or pull request",
        message: `${message}${documentationReference}`,
        details: {
          output: `status: ${status}`
        }
      });
    }
  } else {
    process.exitCode = 1;
    throw formatDetailedError({
      title: "Failed to tag the issue or pull request",
      message: "The next release is not defined.",
      details: {
        output: "nextRelease: undefined"
      }
    });
  }
};
