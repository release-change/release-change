import { constants } from "node:os";

import { POSIX_EXIT_CODE_BASE } from "./constants.js";

/**
 * Gets the exit code from a process signal.
 *
 * This function is a fallback for `util.convertProcessSignalToExitCode`, which is only available from Node.js 24.14.0.
 * @param signal - The process signal.
 * @return The corresponding POSIX exit code if the signal is valid, 1 otherwise.
 */
export const getExitCodeFromProcessSignal = (signal: NodeJS.Signals): number => {
  const { signals } = constants;
  return signal in signals ? signals[signal] + POSIX_EXIT_CODE_BASE : 1;
};
