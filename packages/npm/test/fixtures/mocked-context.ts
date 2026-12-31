import type { Context } from "@release-change/shared";

import { mockedConfig, mockedConfigWithNoNpmPublish } from "./mocked-config.js";

export const mockedContext: Context = {
  cwd: "/fake/path",
  env: {
    NPM_TOKEN: "token"
  },
  branch: "main",
  ci: {
    isCi: true,
    isPullRequest: false
  },
  isAppTool: false,
  config: mockedConfig,
  packages: [{ name: "", pathname: "." }],
  releaseInfos: [],
  errors: []
};
export const mockedContextWithNoNpmPublish: Context = {
  ...mockedContext,
  config: mockedConfigWithNoNpmPublish
};
export const mockedContextWithAuthToken: Context = {
  ...mockedContext,
  authToken: {
    fileExists: true,
    authTokenExists: true
  }
};
export const mockedContextWithIdToken: Context = {
  ...mockedContext,
  env: {
    ACTIONS_ID_TOKEN_REQUEST_URL: "https://github.com"
  }
};
