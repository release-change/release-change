import { mockedRepositoryUrl } from "./mocked-repository-url.js";

export const mockedValidCliOptions = [
  { args: ["--help"], expected: { help: true } },
  { args: ["-h"], expected: { help: true } },
  { args: ["--version"], expected: { version: true } },
  { args: ["-v"], expected: { version: true } },
  {
    args: ["--branches", "main", "next"],
    expected: { branches: ["main", "next"] }
  },
  {
    args: ["-b", "main", "next"],
    expected: { branches: ["main", "next"] }
  },
  {
    args: ["--repository-url", mockedRepositoryUrl],
    expected: { "repository-url": mockedRepositoryUrl }
  },
  {
    args: ["-r", mockedRepositoryUrl],
    expected: { "repository-url": mockedRepositoryUrl }
  },
  {
    args: ["--remote-name", "non-origin"],
    expected: { "remote-name": "non-origin" }
  },
  {
    args: ["--debug"],
    expected: { debug: true }
  },
  {
    args: ["--dry-run"],
    expected: { "dry-run": true }
  },
  {
    args: ["-d"],
    expected: { "dry-run": true }
  },
  {
    args: ["--branches", "main", "next", "--debug", "-d"],
    expected: { branches: ["main", "next"], debug: true, "dry-run": true }
  },
  {
    args: ["--branches", "main", "next", "--branches", "stable", "beta"],
    expected: { branches: ["main", "next", "stable", "beta"] }
  },
  {
    args: ["--branches", "main", "next", "-b", "stable", "beta"],
    expected: { branches: ["main", "next", "stable", "beta"] }
  },
  {
    args: ["--branches=main", "next"],
    expected: { branches: ["main", "next"] }
  },
  {
    args: ["--branches", "main", "--debug", "--branches", "next"],
    expected: { branches: ["main", "next"], debug: true }
  }
];
