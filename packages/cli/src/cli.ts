import type { ContextBase } from "@release-change/shared";
import type { ParsedCliArgs } from "./cli.types.js";

import process from "node:process";

import { setLogger } from "@release-change/logger";

import { getAvailableCliOptions } from "./get-available-cli-options.js";
import { mapCliOptions } from "./map-cli-options.js";
import { parseCliArgs } from "./parse-cli-args.js";
import { run } from "./run.js";
import { showHelp } from "./show-help.js";
import { showVersion } from "./show-version.js";

/**
 * Runs the CLI
 * @return The exit code.
 */
export const cli = async (): Promise<number> => {
  const { argv, cwd, env } = process;
  let parsedCliOptions: ParsedCliArgs;
  try {
    const args = argv.slice(2);
    const options = getAvailableCliOptions();
    parsedCliOptions = parseCliArgs(args, options);
  } catch (error) {
    const logger = setLogger();
    logger.setScope("cli");
    logger.logError(error instanceof Error ? error.message : String(error));
    logger.logError("Run `release-change --help` to list the available options.");
    return 1;
  }
  const { help, version, ...cliOptions } = mapCliOptions(parsedCliOptions);
  const context: ContextBase = {
    cwd: cwd(),
    env,
    config: { debug: Boolean(cliOptions.debug) },
    errors: []
  };
  if (help) {
    showHelp();
    return 0;
  }
  if (version) {
    showVersion();
    return 0;
  }
  await run(cliOptions, context);
  return Number(process.exitCode ?? 0);
};
