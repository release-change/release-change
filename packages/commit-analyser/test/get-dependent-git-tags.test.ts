import path from "node:path";

import { getPackageDependencies } from "@release-change/get-packages";
import { beforeEach, expect, it, vi } from "vitest";

import { getDependentGitTags } from "../src/get-dependent-git-tags.js";
import { mockedContext, mockedContextInMonorepo } from "./fixtures/mocked-context.js";
import { mockedGitTags } from "./fixtures/mocked-git.tags.js";
import { mockedMonoreposWithInternalDependencies } from "./fixtures/mocked-monorepos-with-internal.dependencies.js";

vi.mock("@release-change/get-packages", () => ({
  getPackageDependencies: vi.fn()
}));

const mockDependencies = (dependenciesByPathname: Record<string, string[] | null>): void => {
  vi.mocked(getPackageDependencies).mockImplementation(packageManifestPath => {
    for (const [pathname, dependencies] of Object.entries(dependenciesByPathname)) {
      if (
        packageManifestPath === path.join(mockedContextInMonorepo.cwd, pathname, "package.json")
      ) {
        return dependencies;
      }
    }
    return null;
  });
};

beforeEach(() => {
  vi.resetAllMocks();
});

it.each([mockedContext, mockedContextInMonorepo])(
  "should return an empty array when `context.nextRelease` is undefined",
  context => {
    expect(getDependentGitTags(mockedGitTags, context)).toEqual([]);
  }
);
it("should return an empty array outside a monorepo context", () => {
  const context = {
    ...mockedContext,
    nextRelease: [
      {
        name: "",
        pathname: ".",
        gitTag: "v1.2.3",
        version: "v1.2.3"
      }
    ]
  };
  expect(getDependentGitTags(mockedGitTags, context)).toEqual([]);
});
it("should return an empty array if `context.nextRelease` is an empty array", () => {
  const context = {
    ...mockedContextInMonorepo,
    nextRelease: []
  };
  expect(getDependentGitTags(mockedGitTags, context)).toEqual([]);
});
it("should return an empty array if there are no Git tags", () => {
  const context = {
    ...mockedContextInMonorepo,
    nextRelease: [
      {
        name: "@monorepo/a",
        pathname: "packages/a",
        gitTag: "@monorepo/a@v1.2.3",
        version: "1.2.3"
      },
      {
        name: "",
        pathname: ".",
        gitTag: "v1.2.3",
        version: "1.2.3"
      }
    ]
  };
  expect(getDependentGitTags([], context)).toEqual([]);
});
it("should return an empty array if there are no dependents", () => {
  const context = {
    ...mockedContextInMonorepo,
    nextRelease: [
      {
        name: "@monorepo/a",
        pathname: "packages/a",
        gitTag: "@monorepo/a@v1.2.3",
        version: "1.2.3"
      },
      {
        name: "@monorepo/b",
        pathname: "packages/b",
        gitTag: "@monorepo/b@v1.1.2",
        version: "1.1.2"
      },
      {
        name: "@monorepo/c",
        pathname: "packages/c",
        gitTag: "@monorepo/c@v1.0.3",
        version: "1.0.3"
      },
      {
        name: "",
        pathname: ".",
        gitTag: "v1.2.3",
        version: "1.2.3"
      }
    ]
  };
  vi.mocked(getPackageDependencies).mockReturnValue(null);
  expect(getDependentGitTags(mockedGitTags, context)).toEqual([]);
});
it.each(mockedMonoreposWithInternalDependencies)(
  "should return the dependent Git tags ($title)",
  ({ nextRelease, gitTags, dependencies, expected }) => {
    const context = { ...mockedContextInMonorepo, nextRelease };
    mockDependencies(dependencies);
    expect(getDependentGitTags(gitTags, context)).toEqual(expected);
  }
);
