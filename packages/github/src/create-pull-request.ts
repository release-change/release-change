import type { Context } from "@release-change/shared";
import type {
  GitHubResponseError,
  PullRequestReference,
  RepositoryMergeOptions
} from "./github.types.js";

import { getIssueAndPullRequestToken } from "@release-change/ci";
import { setLogger } from "@release-change/logger";
import {
  deepInspectObject,
  formatDetailedError,
  GITHUB_API_ACCEPT_HEADER,
  GITHUB_API_VERSION
} from "@release-change/shared";

import { getRepositoryRelatedEndpoint } from "./get-repository-related-endpoint.js";

import { PR_FOOTER } from "./constants.js";

/**
 * Creates a pull request.
 * @param headBranch - The name of the branch to create the pull request from.
 * @param mergeOptions - The repository merge options.
 * @param releaseNotesSections - The release notes sections to include in the pull request body.
 * @param context - The context where the CLI is running.
 * @return The number and the node ID of the newly created pull request.
 */
export const createPullRequest = async (
  headBranch: string,
  mergeOptions: RepositoryMergeOptions,
  releaseNotesSections: string[],
  context: Context
): Promise<Omit<PullRequestReference, "commits">> => {
  const {
    env,
    config: { debug, repositoryUrl, isMonorepo },
    branch
  } = context;
  if (branch && headBranch) {
    const logger = setLogger(debug);
    logger.setScope("github");
    const issuePullRequestToken = getIssueAndPullRequestToken(env);
    const repositoryEndpoint = getRepositoryRelatedEndpoint(repositoryUrl);
    const uri = `${repositoryEndpoint}/pulls`;
    const packageNumber = isMonorepo ? "packages" : "package";
    const releasesBody = releaseNotesSections.length
      ? `\n#### Releases\n\n${releaseNotesSections.join("\n")}`
      : "";
    const autoMergeBody = mergeOptions.autoMergeAllowed
      ? "The auto-merge is enabled."
      : "The auto-merge is disabled. Please merge this pull request manually.";
    const introductionBody = releasesBody
      ? `This release pull request updates the package manifest and changelog files to use the latest versions of the released ${packageNumber} mentioned below.`
      : "This is a release pull request.";
    const commentBody = `${introductionBody}

${autoMergeBody}
${releasesBody}
${PR_FOOTER}`;
    const requestBody = {
      title: `chore: release version ${packageNumber}`,
      head: headBranch,
      base: branch,
      body: commentBody
    };
    const pullRequestCreationResponse = await fetch(uri, {
      method: "POST",
      headers: {
        Accept: GITHUB_API_ACCEPT_HEADER,
        Authorization: `Bearer ${issuePullRequestToken}`,
        "Content-Type": "application/json",
        "X-GitHub-Api-Version": GITHUB_API_VERSION
      },
      body: JSON.stringify(requestBody)
    });
    const { headers, status, statusText } = pullRequestCreationResponse;
    const pullRequestCreationResponseData = await pullRequestCreationResponse.json();
    if (debug) {
      logger.setDebugScope("github:create-pull-request");
      logger.logDebug(`API endpoint: ${uri}`);
      logger.logDebug(`Request body: ${deepInspectObject(requestBody)}`);
      logger.logDebug(`Response status: ${status}`);
      logger.logDebug(`Response status text: ${statusText}`);
      logger.logDebug(`Response headers: ${deepInspectObject(headers)}`);
      logger.logDebug(`Response JSON: ${deepInspectObject(pullRequestCreationResponseData)}`);
    }
    if (status === 201) {
      logger.logSuccess("Created the pull request successfully.");
      const { number, node_id } = pullRequestCreationResponseData;
      return {
        pullRequestNumber: number,
        pullRequestId: node_id
      };
    }
    const responseError: GitHubResponseError = await pullRequestCreationResponseData;
    const { message, documentation_url: documentationUrl } = responseError;
    const documentationReference = documentationUrl ? ` See ${documentationUrl}.` : "";
    logger.logError("Failed to create the pull request.");
    process.exitCode = status;
    throw formatDetailedError({
      title: "Failed to create the pull request",
      message: `${message}${documentationReference}`,
      details: {
        output: `status: ${status}`,
        command: `POST ${uri}`
      }
    });
  }
  process.exitCode = 1;
  throw formatDetailedError({
    title: "Failed to create the pull request",
    message: branch
      ? "The head branch must not be empty."
      : headBranch
        ? "The target branch is not defined."
        : "Both the target branch and the head branch must be defined.",
    details: {
      output: branch
        ? `branch: ${branch}, headBranch: `
        : headBranch
          ? `branch: undefined, headBranch: ${headBranch}`
          : "branch: undefined, headBranch: ",
      command: "POST /repos/:owner/:repo/pulls"
    }
  });
};
