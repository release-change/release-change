export const mockedUnknownCommands = [
  {
    command: "non-existant-command-12345",
    args: [],
    commandIntroduction: "non-existant-command-12345",
    completeCommand: "non-existant-command-12345"
  },
  {
    command: "non-existant-command-12345",
    args: ["--some-flag"],
    commandIntroduction: "non-existant-command-12345",
    completeCommand: "non-existant-command-12345 --some-flag"
  },
  {
    command: "non-existant-command-12345",
    args: ["some", "args"],
    commandIntroduction: "non-existant-command-12345 some",
    completeCommand: "non-existant-command-12345 some args"
  }
];
export const mockedFailingCommands = [
  {
    command: "git",
    args: [],
    commandIntroduction: "git",
    completeCommand: "git"
  },
  {
    command: "git",
    args: ["-v"],
    commandIntroduction: "git",
    completeCommand: "git -v"
  },
  {
    command: "git",
    args: ["status"],
    commandIntroduction: "git status",
    completeCommand: "git status"
  }
];
