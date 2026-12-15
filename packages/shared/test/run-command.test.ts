import { spawn } from "node:child_process";

import { afterEach, expect, expectTypeOf, it, vi } from "vitest";

import { formatOutputFromCommandResult, runCommand } from "../src/index.js";
import { mockedArgs } from "./fixtures/mocked-args.js";
import {
  mockedFailingCommands,
  mockedUnknownCommands
} from "./fixtures/mocked-failing-commands.js";
import { mockedOptions } from "./fixtures/mocked-options.js";

const mockedChildProcessFactory = ({
  exitCode = null,
  withStreams = true
}: {
  exitCode?: number | null;
  withStreams?: boolean;
} = {}) => ({
  stdout: withStreams ? { on: vi.fn() } : null,
  stderr: withStreams ? { on: vi.fn() } : null,
  on: vi.fn(),
  exitCode
});
const getEventCallback = (
  mockedChildProcess: ReturnType<typeof mockedChildProcessFactory>,
  event: "close" | "error"
) => mockedChildProcess.on.mock.calls.find(call => call[0] === event)?.[1];
const mockSpawn = spawn as ReturnType<typeof vi.fn>;

vi.mock("node:child_process", () => ({ spawn: vi.fn() }));
vi.mock("../src/format-output-from-command-result.js", () => ({
  formatOutputFromCommandResult: vi.fn()
}));

afterEach(() => {
  vi.clearAllMocks();
  process.exitCode = 0;
});

it.each([...mockedUnknownCommands, ...mockedFailingCommands])(
  "should throw an error mentioning the failure cause if the command could not be spawned",
  async ({ command, args, commandIntroduction, completeCommand }) => {
    const mockedErrorMessage = `spawn ${command} ENOENT`;
    const expectedOutput = "status: null\n\nstdout: \n\nstderr: ";
    const mockedChildProcess = mockedChildProcessFactory({ withStreams: false });
    mockSpawn.mockImplementation(() => {
      setTimeout(() => {
        getEventCallback(
          mockedChildProcess,
          "error"
        )?.(
          Object.assign(new Error(mockedErrorMessage), {
            code: "ENOENT",
            errno: -2,
            syscall: `spawn ${command}`,
            path: command,
            spawnargs: args
          })
        );
      }, 0);
      return mockedChildProcess;
    });
    vi.mocked(formatOutputFromCommandResult).mockReturnValue(expectedOutput);
    await expect(runCommand(command, args)).rejects.toThrow(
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
it.each([...mockedUnknownCommands, ...mockedFailingCommands])(
  "should throw an error and a non-zero exit code if the command was terminated by a signal",
  async ({ command, args, commandIntroduction, completeCommand }) => {
    const expectedOutput = "status: 1\n\nstdout: \n\nstderr: ";
    const mockedChildProcess = mockedChildProcessFactory();
    mockSpawn.mockImplementation(() => {
      setTimeout(() => {
        getEventCallback(mockedChildProcess, "close")?.(null, "SIGTERM");
      }, 0);
      return mockedChildProcess;
    });
    vi.mocked(formatOutputFromCommandResult).mockReturnValue(expectedOutput);
    await expect(runCommand(command, args)).rejects.toThrow(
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
it("should throw an error containing the command and args in the cause if the command returns a non-zero status", async () => {
  const mockedCommand = "git";
  const mockedArgs = ["add", "file.txt"];
  const mockedCommandForTitle = "git add";
  const expectedOutput = "status: 1\n\nstdout: Stdout\n\nstderr: ";
  const mockedChildProcess = mockedChildProcessFactory();
  mockSpawn.mockImplementation(() => {
    setTimeout(() => {
      const dataCallback = mockedChildProcess.stdout?.on.mock.calls.find(
        call => call[0] === "data"
      )?.[1];
      dataCallback?.("Stdout");
      getEventCallback(mockedChildProcess, "close")?.(1, null);
    }, 0);
    return mockedChildProcess;
  });
  vi.mocked(formatOutputFromCommandResult).mockReturnValue(expectedOutput);
  await expect(runCommand(mockedCommand, mockedArgs)).rejects.toThrow(
    new Error(
      `Failed to run the \`${mockedCommandForTitle}\` command: The command failed with status 1.`,
      {
        cause: {
          title: `Failed to run the \`${mockedCommandForTitle}\` command`,
          message: "The command failed with status 1.",
          details: {
            output: expectedOutput,
            command: `${mockedCommand} ${mockedArgs.join(" ")}`
          }
        }
      }
    )
  );
  expect(process.exitCode).toBe(1);
});
it("should keep the exit code set by the `error` event when the `close` event is emitted afterwards", async () => {
  const mockedCommand = "non-existant-command-12345";
  const mockedChildProcess = mockedChildProcessFactory({ withStreams: false });
  mockSpawn.mockImplementation(() => {
    setTimeout(() => {
      getEventCallback(mockedChildProcess, "error")?.(new Error(`spawn ${mockedCommand} ENOENT`));
      getEventCallback(mockedChildProcess, "close")?.(null, null);
    }, 0);
    return mockedChildProcess;
  });
  await expect(runCommand(mockedCommand, ["some", "args"])).rejects.toThrow();
  expect(process.exitCode).toBe(1);
});
it("should not throw any errors and return an empty output when `stdout` and `stderr` are `null` with a zero status", async () => {
  const mockedChildProcess = mockedChildProcessFactory({ withStreams: false, exitCode: 0 });
  mockSpawn.mockImplementation(() => {
    setTimeout(() => {
      getEventCallback(mockedChildProcess, "close")?.(0, null);
    }, 0);
    return mockedChildProcess;
  });
  await expect(runCommand("git", ["diff", "--quiet"], { stdio: "ignore" })).resolves.toStrictEqual({
    status: 0,
    stdout: "",
    stderr: ""
  });
  expect(process.exitCode).toBe(0);
});
it("should not throw any errors and return the command result when the command returns a zero status", async () => {
  const mockedChildProcess = mockedChildProcessFactory({ exitCode: 0 });
  mockSpawn.mockImplementation(() => {
    setTimeout(() => {
      const stdoutDataCallback = mockedChildProcess.stdout?.on.mock.calls.find(
        call => call[0] === "data"
      )?.[1];
      const stderrDataCallback = mockedChildProcess.stderr?.on.mock.calls.find(
        call => call[0] === "data"
      )?.[1];
      stdoutDataCallback?.("Stdout");
      stderrDataCallback?.("Stderr");
      getEventCallback(mockedChildProcess, "close")?.(0, null);
    }, 0);
    return mockedChildProcess;
  });
  await expect(runCommand("git", ["diff", "--quiet"])).resolves.toStrictEqual({
    status: 0,
    stdout: "Stdout",
    stderr: "Stderr"
  });
  expect(process.exitCode).toBe(0);
});
it("should return an object with status, stdout and stderr properties and correct types", async () => {
  const mockedChildProcess = mockedChildProcessFactory({ exitCode: 0 });
  mockSpawn.mockImplementation(() => {
    setTimeout(() => {
      getEventCallback(mockedChildProcess, "close")?.(0, null);
    }, 0);
    return mockedChildProcess;
  });
  expectTypeOf(await runCommand("git", mockedArgs, mockedOptions)).toMatchObjectType<{
    status: number | null;
    stdout: string;
    stderr: string;
  }>();
});
