import type { GitHubResponseError } from "@release-change/github";
import type { Context, ReleaseInfoGithub } from "@release-change/shared";
import type { ReleaseNotes } from "./release-notes-generator.types.js";

import { getReleaseToken } from "@release-change/ci";
import { getRepositoryRelatedEndpoint } from "@release-change/github";
import { setLogger } from "@release-change/logger";
import {
  deepInspectObject,
  formatDetailedError,
  GITHUB_API_ACCEPT_HEADER,
  GITHUB_API_VERSION
} from "@release-change/shared";

import { prepareReleaseNotesBodyFormatting } from "./prepare-release-notes-body-formatting.js";

/**
 * Creates release notes on GitHub from the prepared notes.
 * @param releaseNotes - The prepared release notes to use.
 * @param context - The context where the CLI is running.
 */
export const createReleaseNotes = async (
  releaseNotes: ReleaseNotes,
  context: Context
): Promise<void> => {
  const { tagName, target, isPrerelease, body } = releaseNotes;
  const { env, config } = context;
  const { debug, repositoryUrl } = config;
  const logger = setLogger(debug);
  logger.setScope("release-notes-generator");
  const releaseToken = getReleaseToken(env);
  const uri = `${getRepositoryRelatedEndpoint(repositoryUrl)}/releases`;
  const requestBody = {
    tag_name: tagName,
    target_commitish: target,
    name: tagName,
    prerelease: isPrerelease,
    make_latest: String(!isPrerelease),
    body: prepareReleaseNotesBodyFormatting(body, "github-release")
  };
  const releaseNotesResponse = await fetch(uri, {
    method: "POST",
    headers: {
      Accept: GITHUB_API_ACCEPT_HEADER,
      Authorization: `Bearer ${releaseToken}`,
      "Content-Type": "application/json",
      "X-GitHub-Api-Version": GITHUB_API_VERSION
    },
    body: JSON.stringify(requestBody)
  });
  const { headers, status, statusText } = releaseNotesResponse;
  const releaseNotesResponseData = releaseNotesResponse.json();
  if (debug) {
    logger.setDebugScope("release-notes-generator:create-release-notes");
    logger.logDebug(`Release notes: ${deepInspectObject(releaseNotes)}`);
    logger.logDebug(`API endpoint: ${uri}`);
    logger.logDebug(`Request body: ${deepInspectObject(requestBody)}`);
    logger.logDebug(`Response status: ${status}`);
    logger.logDebug(`Response status text: ${statusText}`);
    logger.logDebug(`Response headers: ${deepInspectObject(headers)}`);
    logger.logDebug(`Response JSON: ${deepInspectObject(await releaseNotesResponseData)}`);
  }
  if (status === 201) {
    logger.logSuccess(`Created release notes for Git tag ${tagName}.`);
    const releaseInfo: ReleaseInfoGithub = {
      type: "github",
      name: "GitHub release",
      url: `${repositoryUrl.replace(/\.git$/, "")}/releases/tag/${tagName}`
    };
    context.releaseInfos.push(releaseInfo);
    if (debug) {
      logger.logDebug("context.releaseInfos:");
      logger.logDebug(deepInspectObject(context.releaseInfos));
    }
  } else {
    const responseError: GitHubResponseError = await releaseNotesResponseData;
    const { message, documentation_url: documentationUrl } = responseError;
    const documentationReference = documentationUrl ? ` See ${documentationUrl}.` : "";
    logger.logError(`Failed to create release notes for Git tag ${tagName}.`);
    if (status === 404) {
      process.exitCode = 404;
      throw formatDetailedError({
        title: "Failed to create the release notes",
        message: `Failed to fetch URI ${uri}.`,
        details: {
          output: `status: ${status}`,
          command: `POST ${uri}`
        }
      });
    }
    process.exitCode = status;
    throw formatDetailedError({
      title: "Failed to create the release notes",
      message: `${message}${documentationReference}`,
      details: {
        output: `status: ${status}`,
        command: `POST ${uri}`
      }
    });
  }
};
