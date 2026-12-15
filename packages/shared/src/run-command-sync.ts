import type { SpawnSyncOptions } from "node:child_process";
import type { CommandResult } from "./shared.types.js";

import { spawnSync } from "node:child_process";

import { getExitCodeFromProcessSignal } from "./get-exit-code-from-process-signal.js";
import { formatDetailedError, formatOutputFromCommandResult } from "./index.js";
import { prepareCommandErrorMessage } from "./prepare-command-error-message.js";

/**
 * Runs a command synchronously.
 * @param command - The command to run.
 * @param args - The command arguments.
 * @param [options] - The options for the synchronous command.
 * @return The command result with the exit code, the standard output and the standard error.
 */
export const runCommandSync = (
  command: string,
  args: readonly string[],
  options?: SpawnSyncOptions
): CommandResult => {
  const childProcess = spawnSync(command, args, options);
  const { error, signal, status, stdout, stderr } = childProcess;
  const stdoutString = stdout?.toString() ?? "";
  const stderrString = stderr?.toString() ?? "";
  if (error || status !== 0) {
    const { commandIntroduction, completeCommand } = prepareCommandErrorMessage(command, args);
    process.exitCode = signal ? getExitCodeFromProcessSignal(signal) : (status ?? 1);
    throw formatDetailedError({
      title: `Failed to run the \`${commandIntroduction}\` command`,
      message: signal
        ? `The command was terminated by the ${signal} signal.`
        : error
          ? `The command could not be started: ${error.message}.`
          : `The command failed with status ${status}.`,
      details: {
        output: formatOutputFromCommandResult({
          status,
          stdout: stdoutString,
          stderr: stderrString
        }),
        command: completeCommand
      }
    });
  }
  return {
    status,
    stdout: stdoutString,
    stderr: stderrString
  };
};
