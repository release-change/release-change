import type { Commit, Context, Reference } from "@release-change/shared";
import type { AssociatedPullRequest } from "./github.types.js";

import { getDependentGitTags, getGitTags } from "@release-change/commit-analyser";
import { addErrorToContext, checkErrorType, setLogger } from "@release-change/logger";
import { agreeInNumber, deepInspectObject } from "@release-change/shared";

import { getAssociatedPullRequests } from "./get-associated-pull-requests.js";
import { getIssues } from "./get-issues.js";
import { getRepositoryRelatedEndpoint } from "./get-repository-related-endpoint.js";
import { mergeReferencesByNumber } from "./merge-references-by-number.js";

/**
 * Gets pull requests and issues related to the commits which are part of the release.
 *
 * First, the pull requests associated with each commit are retrieved. Then, the issues mentioned in the commit message, body and footer are retrieved. Finally, those mentioned in the pull request titles and bodies are retrieved.
 * @param commits - The commits to parse.
 * @param context - The context where the CLI is running.
 */
export const getRelatedPullRequestsAndIssues = async (
  commits: Commit[],
  context: Context
): Promise<void> => {
  const { config, nextRelease } = context;
  const { debug, repositoryUrl } = config;
  const logger = setLogger(debug);
  logger.setScope("github");
  try {
    const repositoryEndpoint = getRepositoryRelatedEndpoint(repositoryUrl);
    if (commits.length && nextRelease) {
      logger.logInfo("Searching for related pull requests and issues…");
      const references: Reference[] = [];
      const relatedPullRequests: AssociatedPullRequest[] = [];
      const commitsWithSha = commits.filter(
        commit =>
          typeof commit.sha === "string" &&
          !commit.message.match(/^chore: (@[^@]+@v?|v)\d+\.\d+\.\d+/i) &&
          !commit.message.startsWith("chore: release version package")
      );
      if (commitsWithSha.length) {
        const pullRequestReferences: Reference[] = [];
        for (const commitWithSha of commitsWithSha) {
          const associatedPullRequests = await getAssociatedPullRequests(
            `${repositoryEndpoint}/commits/${commitWithSha.sha}/pulls`,
            getGitTags(commitWithSha, context),
            context
          );
          relatedPullRequests.push(...associatedPullRequests);
          pullRequestReferences.push(
            ...associatedPullRequests.map(associatedPullRequest => associatedPullRequest.reference)
          );
        }
        references.push(...mergeReferencesByNumber(pullRequestReferences));
      }
      const pullRequestNumberSet = new Set(
        relatedPullRequests.map(pullRequestReference => pullRequestReference.reference.number)
      );
      const issueReferences: Reference[] = [];
      for (const commit of commits) {
        const issues = getIssues(commit, getGitTags(commit, context), debug).filter(
          issue => !pullRequestNumberSet.has(issue.number)
        );
        issueReferences.push(...issues);
      }
      const pullRequestTitlesAndBodies = relatedPullRequests.flatMap(pullRequestReference =>
        getIssues(
          {
            message: pullRequestReference.title,
            body: pullRequestReference.body?.split(/\n{2,}/) ?? [""]
          },
          pullRequestReference.reference.gitTags,
          debug
        ).filter(issue => !pullRequestNumberSet.has(issue.number))
      );
      issueReferences.push(...pullRequestTitlesAndBodies);
      references.push(...mergeReferencesByNumber(issueReferences));
      context.references = references.map(reference => ({
        ...reference,
        dependentGitTags: getDependentGitTags(reference.gitTags, context)
      }));
      const totalPullRequestReferences = context.references.filter(
        reference => reference.isPullRequest
      ).length;
      const totalIssueReferences = context.references.filter(
        reference => !reference.isPullRequest
      ).length;
      const totalPullRequestReferencesMessage = `${totalPullRequestReferences || "No"} pull ${agreeInNumber(totalPullRequestReferences, ["request", "requests"])}`;
      const totalIssueReferencesMessage = `${totalIssueReferences || "no"} ${agreeInNumber(totalIssueReferences, ["issue", "issues"])}`;
      logger.logInfo(
        !totalPullRequestReferences && !totalIssueReferences
          ? "No pull requests nor issues found."
          : `${totalPullRequestReferencesMessage} and ${totalIssueReferencesMessage} found.`
      );
    } else {
      context.references = [];
      logger.logInfo("No pull requests nor issues found.");
    }
    if (debug) {
      logger.setDebugScope("github:get-related-pull-requests-and-issues");
      logger.logDebug("context.references:");
      logger.logDebug(deepInspectObject(context.references));
    }
  } catch (error) {
    logger.logError("Failed to get related pull requests and issues.");
    logger.logError(checkErrorType(error));
    addErrorToContext(error, context);
    process.exit(process.exitCode ?? 1);
  }
};
