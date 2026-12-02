import type { Context, Reference } from "@release-change/shared";
import type { GitHubResponseError } from "./github.types.js";

import { getIssueAndPullRequestToken } from "@release-change/ci";
import { setLogger } from "@release-change/logger";
import {
  deepInspectObject,
  formatDetailedError,
  GITHUB_API_ACCEPT_HEADER,
  GITHUB_API_VERSION
} from "@release-change/shared";

import { describeReleases } from "./describe-releases.js";
import { getRepositoryRelatedEndpoint } from "./get-repository-related-endpoint.js";

/**
 * Posts a success comment on the issue or the pull request to notify the release success.
 * @param reference - The reference of the issue or pull request.
 * @param context - The context where the CLI is running.
 */
export const postSuccessComment = async (reference: Reference, context: Context): Promise<void> => {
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
    const { number, isPullRequest, gitTags, dependentGitTags } = reference;
    const uri = `${repositoryEndpoint}/issues/${number}/comments`;
    const directReleases = describeReleases(gitTags, context);
    const dependentReleases = describeReleases(dependentGitTags ?? [], context, true);
    const { versions: directVersions, releaseInfosAvailabilities: directInfosAvailabilities } =
      directReleases;
    const {
      versions: dependentVersions,
      releaseInfosAvailabilities: dependentInfosAvailabilities
    } = dependentReleases;
    const totalDirectVersions = directVersions.length;
    const [firstDirectVersion] = directVersions;
    const directVersionEnumeration =
      totalDirectVersions > 1
        ? `in versions ${new Intl.ListFormat("en-GB", { style: "long", type: "conjunction" }).format(directVersions)}`
        : `in version ${firstDirectVersion}`;
    const directReleasesCommentSummary = totalDirectVersions
      ? `This ${isPullRequest ? "pull request is included" : "issue has been resolved"} ${directVersionEnumeration}.`
      : "";
    const totalDependentVersions = dependentVersions.length;
    const dependentVersionEnumeration = totalDependentVersions
      ? new Intl.ListFormat("en-GB", { style: "long", type: "conjunction" }).format(
          dependentVersions
        )
      : "";
    const dependentReleasesCommentSummary = totalDependentVersions
      ? `${directReleasesCommentSummary ? " " : ""}It has also updated ${dependentVersionEnumeration}.`
      : "";
    const commentSummary = `${directReleasesCommentSummary}${dependentReleasesCommentSummary}`;
    const commentBody = `#### The release succeeded\n\n${commentSummary}${directInfosAvailabilities.join("")}${dependentInfosAvailabilities.join("")}`;
    const requestBody = {
      body: commentBody
    };
    const successCommentResponse = await fetch(uri, {
      method: "POST",
      headers: {
        Accept: GITHUB_API_ACCEPT_HEADER,
        Authorization: `Bearer ${issuePullRequestToken}`,
        "Content-Type": "application/json",
        "X-GitHub-Api-Version": GITHUB_API_VERSION
      },
      body: JSON.stringify(requestBody)
    });
    const { headers, status, statusText } = successCommentResponse;
    const issueType = isPullRequest ? "pull request" : "issue";
    const successCommentResponseData = successCommentResponse.json();
    if (debug) {
      logger.setDebugScope("github:post-success-comment");
      logger.logDebug(`API endpoint: ${uri}`);
      logger.logDebug(`Request body: ${deepInspectObject(requestBody)}`);
      logger.logDebug(`Response status: ${status}`);
      logger.logDebug(`Response status text: ${statusText}`);
      logger.logDebug(`Response headers: ${deepInspectObject(headers)}`);
      logger.logDebug(`Response JSON: ${deepInspectObject(await successCommentResponseData)}`);
    }
    if (status === 201) logger.logSuccess(`Added success comment on ${issueType} #${number}.`);
    else if (status === 404)
      logger.logWarn(
        `The resource requested for ${issueType} #${number} has not been found; therefore, the success comment has not been added.`
      );
    else {
      const responseError: GitHubResponseError = await successCommentResponseData;
      const { message, documentation_url: documentationUrl } = responseError;
      const documentationReference = documentationUrl ? ` See ${documentationUrl}.` : "";
      logger.logError(`Failed to post the success comment on ${issueType} #${number}.`);
      process.exitCode = status;
      throw formatDetailedError({
        title: "Failed to post the success comment",
        message: `${message}${documentationReference}`,
        details: {
          output: `status: ${status}`
        }
      });
    }
  } else {
    process.exitCode = 1;
    throw formatDetailedError({
      title: "Failed to post the success comment",
      message: "The next release is not defined.",
      details: {
        output: "nextRelease: undefined"
      }
    });
  }
};
