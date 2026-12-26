export const mockedSignals: { signal: NodeJS.Signals; expected: number }[] = [
  { signal: "SIGHUP", expected: 129 },
  { signal: "SIGINT", expected: 130 },
  { signal: "SIGQUIT", expected: 131 },
  { signal: "SIGABRT", expected: 134 },
  { signal: "SIGKILL", expected: 137 },
  { signal: "SIGALRM", expected: 142 },
  { signal: "SIGTERM", expected: 143 }
];
