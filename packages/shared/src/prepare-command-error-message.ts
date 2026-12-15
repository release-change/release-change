/**
 * Prepares the command error message, filling the command introduction and the complete command.
 *
 * The command introduction is inserted into the title of the detailed error and contains the command name and its first argument, provided this last one does not start with a single or double dash.
 *
 * The complete command, with both the command name and all its arguments, is inserted into the `command` property within the details of the detailed error.
 * @param command
 * @param args
 * @return An object containing the command introduction and the complete command.
 */
export const prepareCommandErrorMessage = (
  command: string,
  args: readonly string[]
): {
  commandIntroduction: string;
  completeCommand: string;
} => {
  const [firstArg] = args;
  const commandIntroduction =
    firstArg && !firstArg.startsWith("-") ? `${command} ${firstArg}` : command;
  const completeCommand = args.length ? `${command} ${args.join(" ")}` : command;
  return { commandIntroduction, completeCommand };
};
