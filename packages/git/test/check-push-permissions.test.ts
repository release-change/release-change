import type { DetailedError } from "@release-change/shared";

import { addErrorToContext, setLogger } from "@release-change/logger";
import { afterEach, assert, expect, it, vi } from "vitest";

import { checkAuthorisation } from "../src/check-authorisation.js";
import { checkPushPermissions } from "../src/index.js";
import { isBranchUpToDate } from "../src/is-branch-up-to-date.js";
import { mockedContext, mockedContextWithEligibleBranch } from "./fixtures/mocked-context.js";
import { mockedLogger } from "./fixtures/mocked-logger.js";
import { mockedRepositoryUrl } from "./fixtures/mocked-repository-url.js";

vi.mock("@release-change/logger", () => ({
  addErrorToContext: vi.fn(),
  checkErrorType: vi.fn(),
  setLogger: vi.fn()
}));
vi.mock("../src/check-authorisation.js", () => ({
  checkAuthorisation: vi.fn()
}));
vi.mock("../src/is-branch-up-to-date.js", () => ({ isBranchUpToDate: vi.fn() }));
vi.mocked(setLogger).mockReturnValue(mockedLogger);
vi.mocked(addErrorToContext).mockImplementation((error, context) => {
  if (error instanceof Error) {
    const { cause } = error;
    if (
      cause &&
      typeof cause === "object" &&
      "title" in cause &&
      "message" in cause &&
      "details" in cause
    ) {
      context.errors.push(cause as DetailedError);
    }
  }
});

afterEach(() => {
  vi.restoreAllMocks();
});

it("should log an error message when an error is thrown", async () => {
  const mockedError = new Error("Error: Error message.", {
    cause: {
      title: "Error: Error message.",
      message: "Error message.",
      details: { output: "Error", command: "git push" }
    }
  });
  vi.spyOn(process, "exit").mockImplementation(code => {
    throw new Error(`process.exit called with code ${code}`);
  });
  vi.mocked(isBranchUpToDate).mockResolvedValue(true);
  vi.mocked(checkAuthorisation).mockRejectedValueOnce(mockedError);
  await expect(
    checkPushPermissions(mockedRepositoryUrl, mockedContextWithEligibleBranch)
  ).rejects.toThrow("process.exit called with code 1");
  expect(mockedLogger.logError).toHaveBeenCalledWith("Not allowed to push to the Git repository.");
  expect(process.exit).toHaveBeenCalledWith(1);
  assert.deepNestedInclude(mockedContextWithEligibleBranch.errors, mockedError.cause);
});
it("should log a warning message when the local branch is not up to date", async () => {
  vi.mocked(isBranchUpToDate).mockResolvedValue(false);
  await checkPushPermissions(mockedRepositoryUrl, mockedContextWithEligibleBranch);
  expect(mockedLogger.logWarn).toHaveBeenCalledWith(
    "The local branch main is behind the remote one; therefore, a new version will not be published."
  );
});
it("should not log a warning message when the branch context is not one of those from which the CLI is configured to publish", async () => {
  vi.mocked(isBranchUpToDate).mockResolvedValue(false);
  await checkPushPermissions(mockedRepositoryUrl, mockedContext);
  expect(mockedLogger.logWarn).not.toHaveBeenCalled();
});
it("should activate dry-run mode if the local branch is not up to date", async () => {
  vi.mocked(isBranchUpToDate).mockResolvedValue(false);
  await checkPushPermissions(mockedRepositoryUrl, mockedContextWithEligibleBranch);
  expect(mockedContextWithEligibleBranch.config.dryRun).toBe(true);
});
it("should log a success message when push is allowed and the local branch up to date", async () => {
  vi.mocked(isBranchUpToDate).mockResolvedValue(true);
  await checkPushPermissions(mockedRepositoryUrl, mockedContextWithEligibleBranch);
  expect(mockedLogger.logSuccess).toHaveBeenCalledWith("Allowed to push to the Git repository.");
});
it("should not log a success message when the branch context is not one of those from which the CLI is configured to publish", async () => {
  await checkPushPermissions(mockedRepositoryUrl, mockedContext);
  expect(mockedLogger.logSuccess).not.toHaveBeenCalled();
});
