import type { ParseArgsOptionsConfig } from "node:util";

import { AVAILABLE_CLI_OPTIONS } from "./constants.js";

/**
 * Gets the available CLI options.
 * @return An object containing the available CLI options formatted for options config in the `parseArgs` function from `node:util`.
 */
export const getAvailableCliOptions = (): ParseArgsOptionsConfig => {
  const options: ParseArgsOptionsConfig = {};
  for (const cliOption of Object.values(AVAILABLE_CLI_OPTIONS)) {
    const { flag, type } = cliOption;
    const alias = "alias" in cliOption ? cliOption.alias : null;
    const option = flag.replace(/^-+/, "");
    const optionType = type === "boolean" ? type : "string";
    options[option] = {
      type: optionType,
      ...(type === "array" ? { multiple: true } : {}),
      ...(alias ? { short: alias.replace("-", "") } : {})
    };
  }
  return options;
};
