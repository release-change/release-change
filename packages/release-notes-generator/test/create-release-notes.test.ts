import { getRepositoryRelatedEndpoint } from "@release-change/github";
import { setLogger } from "@release-change/logger";
import {
  formatDetailedError,
  GITHUB_API_ACCEPT_HEADER,
  GITHUB_API_VERSION
} from "@release-change/shared";
import { assert, describe, expect, it, vi } from "vitest";

import { createReleaseNotes } from "../src/index.js";
import { prepareReleaseNotesBodyFormatting } from "../src/prepare-release-notes-body-formatting.js";
import { mockedContext } from "./fixtures/mocked-context.js";
import { mockedFailureFetches } from "./fixtures/mocked-failure-fetches.js";
import { mockedFetch } from "./fixtures/mocked-fetch.js";
import { mockedLogger } from "./fixtures/mocked-logger.js";
import { mockedReleaseNotesBodies } from "./fixtures/mocked-release-notes-bodies.js";
import { mockedRepositoryUrl } from "./fixtures/mocked-repository-url.js";
import { mockedUri } from "./fixtures/mocked-uri.js";

const mockedReleaseNotes = [
  {
    releaseNotes: {
      tagName: "v1.0.0-alpha.1",
      target: "alpha",
      isPrerelease: true
    },
    requestBody: {
      tag_name: "v1.0.0-alpha.1",
      target_commitish: "alpha",
      name: "v1.0.0-alpha.1",
      prerelease: true,
      make_latest: "false"
    }
  },
  {
    releaseNotes: {
      tagName: "v1.0.0",
      target: "main",
      isPrerelease: false
    },
    requestBody: {
      tag_name: "v1.0.0",
      target_commitish: "main",
      name: "v1.0.0",
      prerelease: false,
      make_latest: "true"
    }
  }
];
const mockedEnv = {
  RELEASE_TOKEN: "release-token"
};

global.fetch = mockedFetch;

vi.mock("@release-change/shared", () => ({
  formatDetailedError: vi.fn(),
  GITHUB_API_VERSION: "2026-03-10",
  GITHUB_API_ACCEPT_HEADER: "application/vnd.github+json"
}));
vi.mock("@release-change/logger", () => ({ setLogger: vi.fn() }));
vi.mock("@release-change/github", () => ({ getRepositoryRelatedEndpoint: vi.fn() }));
vi.mock("../src/prepare-release-notes-body-formatting.js", () => ({
  prepareReleaseNotesBodyFormatting: vi.fn()
}));
vi.mocked(setLogger).mockReturnValue(mockedLogger);
vi.mocked(getRepositoryRelatedEndpoint).mockReturnValue(
  "https://api.github.com/repos/user-id/repo-name"
);

it("should throw an error when the request fails", async () => {
  const expectedError = new Error(
    `Failed to create the release notes: Failed to fetch URI ${mockedUri}.`,
    {
      cause: {
        title: "Failed to create the release notes",
        message: `Failed to fetch URI ${mockedUri}.`,
        details: {
          output: "status: 404",
          command: `POST ${mockedUri}`
        }
      }
    }
  );
  vi.mocked(mockedFetch).mockRejectedValue(expectedError);
  vi.mocked(formatDetailedError).mockReturnValue(expectedError);
  await expect(
    createReleaseNotes(
      { tagName: "v1.0.0", target: "main", isPrerelease: true, body: {} },
      {
        ...mockedContext,
        env: mockedEnv
      }
    )
  ).rejects.toThrow(expectedError);
});
it.each(mockedFailureFetches)("$title", async ({ response, expectedError }) => {
  vi.mocked(mockedFetch).mockResolvedValue({
    ...response,
    json: () => Promise.resolve({ message: response.statusText })
  });
  vi.mocked(formatDetailedError).mockReturnValue(expectedError);
  await expect(
    createReleaseNotes(
      { tagName: "v1.0.0", target: "main", isPrerelease: true, body: {} },
      {
        ...mockedContext,
        env: mockedEnv
      }
    )
  ).rejects.toThrow(expectedError);
  expect(process.exitCode).toBe(response.status);
});
describe.each(mockedReleaseNotes)(
  "for $releaseNotes.tagName",
  async ({ releaseNotes, requestBody }) => {
    it.each(mockedReleaseNotesBodies)(
      "should create release notes for $body",
      async ({ body, formattedBodyForGitHubRelease }) => {
        const context = {
          ...mockedContext,
          env: mockedEnv
        };
        vi.mocked(prepareReleaseNotesBodyFormatting).mockReturnValue(formattedBodyForGitHubRelease);
        vi.mocked(mockedFetch).mockResolvedValue({
          status: 201,
          statusText: "Created",
          json: () => Promise.resolve({ message: "Created" })
        });
        await createReleaseNotes(
          {
            ...releaseNotes,
            body
          },
          context
        );
        expect(mockedFetch).toHaveBeenCalledWith(mockedUri, {
          method: "POST",
          headers: {
            Accept: GITHUB_API_ACCEPT_HEADER,
            Authorization: `Bearer ${mockedEnv.RELEASE_TOKEN}`,
            "Content-Type": "application/json",
            "X-GitHub-Api-Version": GITHUB_API_VERSION
          },
          body: JSON.stringify({
            ...requestBody,
            body: formattedBodyForGitHubRelease
          })
        });
        expect(prepareReleaseNotesBodyFormatting).toHaveBeenCalledWith(body, "github-release");
        assert.deepNestedInclude(context.releaseInfos, {
          type: "github",
          name: "GitHub release",
          url: `${mockedRepositoryUrl}/releases/tag/${releaseNotes.tagName}`
        });
      }
    );
  }
);
