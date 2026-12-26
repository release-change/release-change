import { WORKSPACE_NAME } from "@release-change/shared";

export const STANDALONE_SSH_URL_PATTERN =
  /^git@(?<host>[^:]+):(?<user>[-_./a-z0-9]+)\/(?<repo>[-_./a-z0-9]+)(?<extension>\.git)$/i;
export const SSH_URL_PATTERN =
  /^(git\+)?s{2}h:\/{2}git@(?<host>[^/]+)\/(?<user>[-_./a-z0-9]+)\/(?<repo>[-_./a-z0-9]+)(?<extension>\.git)$/i;
export const GITHUB_URL_PATTERN = /^github:(?<user>[-_./a-z0-9]+)\/(?<repo>[-_./a-z0-9]+)$/i;
export const GITLAB_URL_PATTERN = /^gitlab:(?<user>[-_./a-z0-9]+)\/(?<repo>[-_./a-z0-9]+)$/i;
export const BITBUCKET_URL_PATTERN = /^bitbucket:(?<user>[-_./a-z0-9]+)\/(?<repo>[-_./a-z0-9]+)$/i;
export const HTTPS_URL_REPLACEMENT_PATTERN = "https://$<host>/$<user>/$<repo>.git";
export const HTTPS_GITHUB_URL_REPLACEMENT_PATTERN = "https://github.com/$<user>/$<repo>.git";
export const HTTPS_GITLAB_URL_REPLACEMENT_PATTERN = "https://gitlab.com/$<user>/$<repo>.git";
export const HTTPS_BITBUCKET_URL_REPLACEMENT_PATTERN = "https://bitbucket.org/$<user>/$<repo>.git";
export const VALID_GIT_HOSTS = ["github.com"];
export const DEFAULT_CONFIG = {
  branches: ["alpha", "beta", "main", "master", "next"],
  releaseType: {
    alpha: {
      channel: "alpha",
      prerelease: true,
      prereleaseIdentifier: "alpha"
    },
    beta: {
      channel: "beta",
      prerelease: true,
      prereleaseIdentifier: "beta"
    },
    main: {
      channel: "default"
    },
    master: {
      channel: "default"
    },
    next: {
      channel: "next",
      prerelease: true,
      prereleaseIdentifier: "rc"
    }
  },
  isMonorepo: false,
  dependencyUpdateMethod: null,
  remoteName: "origin",
  debug: false,
  dryRun: false
} as const;
export const CONFIG_FILE_NAME = `${WORKSPACE_NAME}.config.json`;
