import process from "node:process";

import { setLogger } from "@release-change/logger";
import { WORKSPACE_NAME } from "@release-change/shared";
import { afterEach, describe, expect, it, vi } from "vitest";

import { cli } from "../src/cli.js";
import { run } from "../src/run.js";
import { mockedLogger } from "./fixtures/mocked-logger.js";
import { mockedRepositoryUrl } from "./fixtures/mocked-repository-url.js";

vi.mock("@release-change/logger", () => ({
  setLogger: vi.fn()
}));
vi.mock("../src/run.js", () => ({
  run: vi.fn()
}));
vi.mocked(setLogger).mockReturnValue(mockedLogger);

afterEach(() => {
  vi.restoreAllMocks();
});

describe.each(["npm", "pnpm", "yarn"])("for %s", packageManager => {
  it("should return an error code when the CLI provides invalid options", async () => {
    vi.spyOn(process, "argv", "get").mockReturnValue([
      packageManager,
      WORKSPACE_NAME,
      "--an-option-that-does-not-exist"
    ]);
    await expect(cli()).resolves.toBe(1);
    expect(mockedLogger.logError).toHaveBeenCalledWith(
      "Run `release-change --help` to list the available options."
    );
  });
  it.each(["-h", "--help", "-v", "--version"])(
    "should not call `run()` when `%s` is used",
    async cliOption => {
      vi.spyOn(process, "argv", "get").mockReturnValue([packageManager, WORKSPACE_NAME, cliOption]);
      await expect(cli()).resolves.toBe(0);
      expect(run).not.toHaveBeenCalled();
    }
  );
  it("should call `run()` with the parsed CLI options", async () => {
    vi.spyOn(process, "argv", "get").mockReturnValue([
      packageManager,
      WORKSPACE_NAME,
      "--branches",
      "main",
      "next",
      "--repository-url",
      mockedRepositoryUrl,
      "--remote-name",
      "origin",
      "--dry-run"
    ]);
    await cli();
    expect(run).toHaveBeenCalledWith(
      {
        branches: ["main", "next"],
        repositoryUrl: mockedRepositoryUrl,
        remoteName: "origin",
        dryRun: true
      },
      expect.objectContaining({
        config: { debug: false }
      })
    );
  });
});
