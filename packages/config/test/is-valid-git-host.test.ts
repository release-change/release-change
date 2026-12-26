import { expect, it } from "vitest";

import { isValidGitHost } from "../src/is-valid-git-host.js";
import { mockedRemoteUrlsWithInvalidGitHost } from "./fixtures/mocked-remote-urls-with-invalid-git-host.js";
import { mockedRemoteUrlsWithValidGitHost } from "./fixtures/mocked-remote-urls-with-valid-git-host.js";

it.each(mockedRemoteUrlsWithInvalidGitHost)("should return `false` for URL %s", url => {
  expect(isValidGitHost(url)).toBe(false);
});
it.each(mockedRemoteUrlsWithValidGitHost)("should return `true` for URL %s", url => {
  expect(isValidGitHost(url)).toBe(true);
});
