import { expect, it } from "vitest";

import { getExitCodeFromProcessSignal } from "../src/get-exit-code-from-process-signal.js";
import { mockedSignals } from "./fixtures/mocked-signals.js";

it("should return 1 if the signal is not found", () => {
  expect(getExitCodeFromProcessSignal("SIGFAKE" as NodeJS.Signals)).toBe(1);
});
it.each(mockedSignals)("should return $expected for $signal", ({ signal, expected }) => {
  expect(getExitCodeFromProcessSignal(signal)).toBe(expected);
});
