import type { ParseArgsOptionsConfig } from "node:util";
import type { ParsedCliArgs } from "./cli.types.js";

import { parseArgs } from "node:util";

/**
 * Parses CLI args.
 * @param args - The CLI args to parse.
 * @param options - The options to use when parsing the CLI args.
 * @return The parsed CLI args.
 */
export const parseCliArgs = (args: string[], options: ParseArgsOptionsConfig): ParsedCliArgs => {
  const { values, tokens } = parseArgs({ args, options, tokens: true, allowPositionals: true });
  const multipleOptionNames = new Set(
    Object.entries(options)
      .filter(([_, optionConfig]) => optionConfig.type === "string" && optionConfig.multiple)
      .map(([optionName]) => optionName)
  );
  const multipleOptionValues = new Map<string, string[]>();
  let currentMultipleOption: string | null = null;
  for (const token of tokens) {
    const { kind } = token;
    switch (kind) {
      case "option":
        if (token.value !== undefined && !token.value.trim().length) {
          throw new Error(`The option --${token.name} must not be empty.`);
        }
        currentMultipleOption = multipleOptionNames.has(token.name) ? token.name : null;
        if (currentMultipleOption) {
          const optionValues = multipleOptionValues.get(currentMultipleOption) ?? [];
          if (token.value !== undefined) optionValues.push(token.value);
          multipleOptionValues.set(currentMultipleOption, optionValues);
        }
        break;
      case "positional": {
        if (!currentMultipleOption) {
          throw new Error(`Unexpected argument ${token.value}.`);
        }
        if (!token.value.trim().length) {
          throw new Error(`The option --${currentMultipleOption} cannot have an empty value.`);
        }
        const optionValues = multipleOptionValues.get(currentMultipleOption) ?? [];
        optionValues.push(token.value);
        multipleOptionValues.set(currentMultipleOption, optionValues);
        break;
      }
      case "option-terminator":
        currentMultipleOption = null;
        break;
    }
  }
  for (const [optionName, optionValues] of multipleOptionValues) {
    values[optionName] = optionValues;
  }
  return values;
};
