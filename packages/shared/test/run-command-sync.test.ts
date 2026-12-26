import { spawnSync } from "node:child_process";

import { afterEach, assert, expect, expectTypeOf, it, vi } from "vitest";

import { formatOutputFromCommandResult, runCommandSync } from "../src/index.js";
import { mockedArgs } from "./fixtures/mocked-args.js";
import {
  mockedFailingCommands,
  mockedUnknownCommands
} from "./fixtures/mocked-failing-commands.js";
import { mockedOptionsSync } from "./fixtures/mocked-options.js";

const mockSpawnSync = spawnSync as ReturnType<typeof vi.fn>;

vi.mock("node:child_process", () => ({ spawnSync: vi.fn() }));
vi.mock("../src/format-output-from-command-result.js", () => ({
  formatOutputFromCommandResult: vi.fn()
}));

afterEach(() => {
  process.exitCode = 0;
});

it.each([...mockedUnknownCommands, ...mockedFailingCommands])(
  "should throw an error mentioning the failure cause if the command could not be spawned",
  ({ command, args, commandIntroduction, completeCommand }) => {
    const mockedErrorMessage = `spawnSync ${command} ENOENT`;
    const expectedOutput = "status: null\n\nstdout: \n\nstderr: ";
    mockSpawnSync.mockImplementation(() => ({
      error: Object.assign(new Error(mockedErrorMessage), {
        code: "ENOENT",
        errno: -2,
        syscall: `spawnSync ${command}`,
        path: command,
        spawnargs: args
      }),
      status: null,
      signal: null,
      output: null,
      stdout: null,
      stderr: null
    }));
    vi.mocked(formatOutputFromCommandResult).mockReturnValue(expectedOutput);
    expect(() => runCommandSync(command, args)).toThrow(
      new Error(
        `Failed to run the \`${commandIntroduction}\` command: The command could not be started: ${mockedErrorMessage}.`,
        {
          cause: {
            title: `Failed to run the \`${commandIntroduction}\` command`,
            message: `The command could not be started: ${mockedErrorMessage}.`,
            details: {
              output: expectedOutput,
              command: completeCommand
            }
          }
        }
      )
    );
    expect(process.exitCode).toBe(1);
  }
);
it.each(mockedFailingCommands)(
  "should throw an error and a non-zero exit code if the command was terminated by a signal",
  ({ command, args, commandIntroduction, completeCommand }) => {
    const expectedOutput = "status: 1\n\nstdout: \n\nstderr: ";
    mockSpawnSync.mockImplementation(() => ({
      error: null,
      status: null,
      signal: "SIGTERM",
      output: null,
      stdout: null,
      stderr: null
    }));
    vi.mocked(formatOutputFromCommandResult).mockReturnValue(expectedOutput);
    expect(() => runCommandSync(command, args)).toThrow(
      new Error(
        `Failed to run the \`${commandIntroduction}\` command: The command was terminated by the SIGTERM signal.`,
        {
          cause: {
            title: `Failed to run the \`${commandIntroduction}\` command`,
            message: "The command was terminated by the SIGTERM signal.",
            details: {
              output: expectedOutput,
              command: completeCommand
            }
          }
        }
      )
    );
    expect(process.exitCode).toBe(143);
  }
);
it("should throw an error containing the command and args in the cause if the command returns a non-zero status", () => {
  const mockedCommand = "git";
  const mockedArgs = ["add", "file.txt"];
  const mockedCommandForTitle = "git add";
  const expectedOutput = "status: 1\n\nstdout: \n\nstderr: Stderr";
  mockSpawnSync.mockImplementation(() => ({
    status: 1,
    stdout: "",
    stderr: "Stderr"
  }));
  vi.mocked(formatOutputFromCommandResult).mockReturnValue(expectedOutput);
  expect(() => runCommandSync(mockedCommand, mockedArgs)).toThrow(
    new Error(
      `Failed to run the \`${mockedCommandForTitle}\` command: The command failed with status 1.`,
      {
        cause: {
          title: `Failed to run the \`${mockedCommandForTitle}\` command`,
          message: "The command failed with status 1.",
          details: { output: expectedOutput, command: `${mockedCommand} ${mockedArgs.join(" ")}` }
        }
      }
    )
  );
});
it("should not throw any errors and return an empty output when `stdout` and `stderr` are `null` with a zero status", () => {
  mockSpawnSync.mockImplementation(() => ({
    status: 0,
    signal: null,
    output: null,
    stdout: null,
    stderr: null
  }));
  assert.deepEqual(runCommandSync("git", ["diff", "--quiet"]), {
    status: 0,
    stdout: "",
    stderr: ""
  });
});
it("should not throw any errors and return the command result when the command returns a zero status", () => {
  mockSpawnSync.mockImplementation(() => ({
    status: 0,
    signal: null,
    stdout: "Stdout",
    stderr: "Stderr"
  }));
  assert.deepEqual(runCommandSync("git", ["diff", "--quiet"]), {
    status: 0,
    stdout: "Stdout",
    stderr: "Stderr"
  });
});
it("should return an object with status, stdout and stderr properties and correct types", () => {
  mockSpawnSync.mockImplementation(() => ({
    status: 0,
    stdout: "Stdout",
    stderr: "Stderr"
  }));
  expectTypeOf(runCommandSync("git", mockedArgs, mockedOptionsSync)).toMatchObjectType<{
    status: number | null;
    stdout: string;
    stderr: string;
  }>();
});
