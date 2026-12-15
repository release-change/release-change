import { expect, it } from "vitest";

import { prepareCommandErrorMessage } from "../src/prepare-command-error-message.js";
import {
  mockedFailingCommands,
  mockedUnknownCommands
} from "./fixtures/mocked-failing-commands.js";

it.each([...mockedUnknownCommands, ...mockedFailingCommands])(
  "should return an object with `commandIntroduction: $commandIntroduction` and `completeCommand: $completeCommand`",
  ({ command, args, commandIntroduction, completeCommand }) => {
    expect(prepareCommandErrorMessage(command, args)).toStrictEqual({
      commandIntroduction,
      completeCommand
    });
  }
);
