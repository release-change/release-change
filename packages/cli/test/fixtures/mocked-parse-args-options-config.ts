import type { ParseArgsOptionsConfig } from "node:util";

export const mockedParseArgsOptionsConfig: ParseArgsOptionsConfig = {
  branches: {
    type: "string",
    multiple: true,
    short: "b"
  },
  "repository-url": {
    type: "string",
    short: "r"
  },
  "remote-name": {
    type: "string"
  },
  debug: {
    type: "boolean"
  },
  "dry-run": {
    type: "boolean",
    short: "d"
  },
  version: {
    type: "boolean",
    short: "v"
  },
  help: {
    type: "boolean",
    short: "h"
  }
};
