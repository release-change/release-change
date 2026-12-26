export const mockedInvalidCliOptions = [
  {
    args: ["--branches", "main", "--an-option-that-does-not-exist"],
    expectedErrorMessage: "Unknown option '--an-option-that-does-not-exist'"
  },
  {
    args: ["--repository-url"],
    expectedErrorMessage: "Option '-r, --repository-url <value>' argument missing"
  },
  {
    args: ["--dry-run=yes"],
    expectedErrorMessage: "Option '-d, --dry-run' does not take an argument"
  },
  {
    args: ["positional"],
    expectedErrorMessage: "Unexpected argument positional"
  },
  {
    args: ["--", "foo"],
    expectedErrorMessage: "Unexpected argument foo"
  },
  {
    args: ["--repository-url", ""],
    expectedErrorMessage: "The option --repository-url must not be empty"
  },
  {
    args: ["--repository-url", " "],
    expectedErrorMessage: "The option --repository-url must not be empty"
  },
  {
    args: ["--repository-url="],
    expectedErrorMessage: "The option --repository-url must not be empty"
  },
  {
    args: ["--remote-name", ""],
    expectedErrorMessage: "The option --remote-name must not be empty"
  },
  {
    args: ["--branches", ""],
    expectedErrorMessage: "The option --branches must not be empty"
  },
  {
    args: ["--branches", "main", ""],
    expectedErrorMessage: "The option --branches cannot have an empty value"
  },
  {
    args: ["--branches", "main", " "],
    expectedErrorMessage: "The option --branches cannot have an empty value"
  }
];
