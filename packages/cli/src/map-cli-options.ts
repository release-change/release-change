import type { ParsedCliOptions } from "@release-change/shared";
import type { ParsedCliArgs } from "./cli.types.js";

import { AVAILABLE_CLI_OPTIONS } from "./constants.js";

/**
 * Maps the CLI options to their internal representation.
 * @param values - The values provided by the CLI and parsed.
 * @return The mapped CLI options.
 */
export const mapCliOptions = (values: ParsedCliArgs): ParsedCliOptions => {
  const mappedCliOptions: ParsedCliOptions = {};
  for (const cliOption of Object.values(AVAILABLE_CLI_OPTIONS)) {
    const { flag, cliOptionName } = cliOption;
    const parsedValue = values[flag.replace(/^-+/, "")];
    if (parsedValue !== undefined) {
      Object.assign(mappedCliOptions, { [cliOptionName]: parsedValue });
    }
  }
  return mappedCliOptions;
};
