import type { CliOptions } from "@release-change/shared";

import { expect, it } from "vitest";

import { mapCliOptions } from "../src/map-cli-options.js";
import { mockedRepositoryUrl } from "./fixtures/mocked-repository-url.js";

it("should map the CLI options", () => {
  const parsedCliOptions = {
    branches: ["main", "next"],
    "repository-url": mockedRepositoryUrl,
    "remote-name": "non-origin",
    debug: true,
    "dry-run": true
  };
  const expectedCliOptions: CliOptions = {
    branches: ["main", "next"],
    repositoryUrl: mockedRepositoryUrl,
    remoteName: "non-origin",
    debug: true,
    dryRun: true
  };
  expect(mapCliOptions(parsedCliOptions)).toEqual(expectedCliOptions);
});
