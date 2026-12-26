import { expect, it, vi } from "vitest";

import { getAvailableCliOptions } from "../src/get-available-cli-options.js";
import { mockedParseArgsOptionsConfig } from "./fixtures/mocked-parse-args-options-config.js";

vi.mock("../src/constants.js", () => ({
  AVAILABLE_CLI_OPTIONS: {
    branches: {
      cliOptionName: "branches",
      flag: "--branches",
      alias: "-b",
      description: "Git branches to release from",
      type: "array"
    },
    repositoryUrl: {
      cliOptionName: "repositoryUrl",
      flag: "--repository-url",
      alias: "-r",
      description: "Git repository URL",
      type: "string"
    },
    remoteName: {
      cliOptionName: "remoteName",
      flag: "--remote-name",
      description: "Remote Git repository name",
      type: "string"
    },
    debug: {
      cliOptionName: "debug",
      flag: "--debug",
      description: "Output debugging information",
      type: "boolean"
    },
    dryRun: {
      cliOptionName: "dryRun",
      flag: "--dry-run",
      alias: "-d",
      description: "Skip release and publishing",
      type: "boolean"
    },
    version: {
      cliOptionName: "version",
      flag: "--version",
      alias: "-v",
      description: "Show version number",
      type: "boolean"
    },
    help: {
      cliOptionName: "help",
      flag: "--help",
      alias: "-h",
      description: "Show help",
      type: "boolean"
    }
  }
}));

it("should get the available CLI options and return them in the appropriate format", () => {
  expect(getAvailableCliOptions()).toStrictEqual(mockedParseArgsOptionsConfig);
});
