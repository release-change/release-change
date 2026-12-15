import type { SpawnOptions } from "node:child_process";
import type { CommandResult } from "./shared.types.js";

import { spawn } from "node:child_process";

import { formatDetailedError } from "./format-detailed-error.js";
import { formatOutputFromCommandResult } from "./format-output-from-command-result.js";
import { getExitCodeFromProcessSignal } from "./get-exit-code-from-process-signal.js";
import { prepareCommandErrorMessage } from "./prepare-command-error-message.js";

/**
 * Runs a command asynchronously.
 * @param command - The command to run.
 * @param args - The command arguments.
 * @param [options] - The options for the asynchronous command.
 * @return The command result with the exit code, the standard output and the standard error.
 */
export const runCommand = async (
  command: string,
  args: readonly string[],
  options?: SpawnOptions
): Promise<CommandResult> => {
  return new Promise((resolve, reject) => {
    const { commandIntroduction, completeCommand } = prepareCommandErrorMessage(command, args);
    const commandResult: CommandResult = {
      status: null,
      stdout: "",
      stderr: ""
    };
    const childProcess = spawn(command, args, options ?? {});
    let isSettled = false;
    childProcess.stdout?.on("data", data => {
      commandResult.stdout += data.toString();
    });
    childProcess.stderr?.on("data", data => {
      commandResult.stderr += data.toString();
    });
    childProcess.on("close", (code, signal) => {
      if (isSettled) return;
      isSettled = true;
      if (code !== 0) {
        process.exitCode = signal ? getExitCodeFromProcessSignal(signal) : (code ?? 1);
        reject(
          formatDetailedError({
            title: `Failed to run the \`${commandIntroduction}\` command`,
            message: signal
              ? `The command was terminated by the ${signal} signal.`
              : `The command failed with status ${code}.`,
            details: {
              output: formatOutputFromCommandResult({
                status: code,
                stdout: commandResult.stdout,
                stderr: commandResult.stderr
              }),
              command: completeCommand
            }
          })
        );
        return;
      }
      commandResult.status = code;
      resolve(commandResult);
    });
    childProcess.on("error", error => {
      if (isSettled) return;
      isSettled = true;
      process.exitCode = 1;
      reject(
        formatDetailedError({
          title: `Failed to run the \`${commandIntroduction}\` command`,
          message: `The command could not be started: ${error.message}.`,
          details: {
            output: formatOutputFromCommandResult({
              status: null,
              stdout: commandResult.stdout,
              stderr: commandResult.stderr
            }),
            command: completeCommand
          }
        })
      );
    });
  });
};
