import process from "node:process";

import { setLogger } from "@release-change/logger";
import { expect, it, vi } from "vitest";

import { checkRepositoryUrl } from "../src/check-repository-url.js";
import { mockedLogger } from "./fixtures/mocked-logger.js";
import { mockedRemoteUrlsWithInvalidGitHost } from "./fixtures/mocked-remote-urls-with-invalid-git-host.js";
import { mockedRemoteUrlsWithValidGitHost } from "./fixtures/mocked-remote-urls-with-valid-git-host.js";

vi.mock("@release-change/logger", () => ({
  setLogger: vi.fn()
}));
vi.mocked(setLogger).mockReturnValue(mockedLogger);

it("should throw an error if the repository URL is empty", () => {
  const expectedError = "No repository URL found.";
  vi.spyOn(process, "exit").mockImplementation(() => {
    throw new Error(expectedError);
  });
  expect(() => checkRepositoryUrl("")).toThrow(expectedError);
  expect(mockedLogger.logError).toHaveBeenCalledWith(expectedError);
});
it.each(mockedRemoteUrlsWithInvalidGitHost)(
  "should throw an error for the repository URL %s",
  url => {
    const expectedError = `The Git host of the repository (${url}) is not supported by release-change.`;
    vi.spyOn(process, "exit").mockImplementation(() => {
      throw new Error(expectedError);
    });
    expect(() => checkRepositoryUrl(url)).toThrow(expectedError);
    expect(mockedLogger.logError).toHaveBeenCalledWith(expectedError);
  }
);
it.each(mockedRemoteUrlsWithValidGitHost)(
  "should not throw any errors for the repository URL %s",
  url => {
    expect(() => checkRepositoryUrl(url)).not.toThrow();
  }
);
