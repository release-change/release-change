import type { Context } from "@release-change/shared";

import { mockedContext, mockedContextInMonorepo } from "./mocked-context.js";

type LastReleaseCase = {
  title: string;
  usedContext: Context;
  branch: string;
  packages: {
    name: string;
    pathname: string;
    gitTag: string | null;
    packageVersion: string | null;
    expectedVersion: string;
  }[];
  expectedRef: string | null;
};

const branches = [
  { branch: "main", version: "2.0.0" },
  { branch: "next", version: "2.0.0-rc.2" },
  { branch: "beta", version: "2.0.0-beta.3" },
  { branch: "alpha", version: "2.0.0-alpha.4" }
];
const rootPackage = { name: "", pathname: "." };
const packageA = { name: "@monorepo/a", pathname: "packages/a" };
const packageB = { name: "@monorepo/b", pathname: "packages/b" };
const packageC = { name: "@monorepo/c", pathname: "packages/c" };
const buildCases = (branch: string, version: string): LastReleaseCase[] => [
  {
    title: "no Git tags nor package versions",
    usedContext: mockedContext,
    branch,
    packages: [{ ...rootPackage, gitTag: null, packageVersion: null, expectedVersion: "0.0.0" }],
    expectedRef: null
  },
  {
    title: "no Git tags, but a package version",
    usedContext: mockedContext,
    branch,
    packages: [{ ...rootPackage, gitTag: null, packageVersion: "1.0.0", expectedVersion: "1.0.0" }],
    expectedRef: null
  },
  {
    title: "a Git tag (taking precedence over the package version)",
    usedContext: mockedContext,
    branch,
    packages: [
      { ...rootPackage, gitTag: `v${version}`, packageVersion: "1.0.0", expectedVersion: version }
    ],
    expectedRef: `v${version}`
  },
  {
    title: "no Git tags nor package versions in a monorepo",
    usedContext: mockedContextInMonorepo,
    branch,
    packages: [rootPackage, packageA, packageB, packageC].map(packageItem => ({
      ...packageItem,
      gitTag: null,
      packageVersion: null,
      expectedVersion: "0.0.0"
    })),
    expectedRef: null
  },
  {
    title: "no Git tags, but package versions in a monorepo",
    usedContext: mockedContextInMonorepo,
    branch,
    packages: [rootPackage, packageA, packageB, packageC].map(packageItem => ({
      ...packageItem,
      gitTag: null,
      packageVersion: "1.0.0",
      expectedVersion: "1.0.0"
    })),
    expectedRef: null
  },
  {
    title: "Git tags for some packages and package versions for others in a monorepo",
    usedContext: mockedContextInMonorepo,
    branch,
    packages: [
      { ...rootPackage, gitTag: `v${version}`, packageVersion: "1.0.0", expectedVersion: version },
      {
        ...packageA,
        gitTag: `@monorepo/a@${version}`,
        packageVersion: "1.0.0",
        expectedVersion: version
      },
      { ...packageB, gitTag: null, packageVersion: "1.0.0", expectedVersion: "1.0.0" },
      { ...packageC, gitTag: null, packageVersion: null, expectedVersion: "0.0.0" }
    ],
    expectedRef: `v${version}`
  },
  {
    title: "Git tags for workspace packages only (not for the root package) in a monorepo",
    usedContext: mockedContextInMonorepo,
    branch,
    packages: [
      { ...rootPackage, gitTag: null, packageVersion: "1.0.0", expectedVersion: "1.0.0" },
      {
        ...packageA,
        gitTag: `@monorepo/a@${version}`,
        packageVersion: null,
        expectedVersion: version
      },
      {
        ...packageB,
        gitTag: `@monorepo/b@${version}`,
        packageVersion: null,
        expectedVersion: version
      },
      { ...packageC, gitTag: null, packageVersion: null, expectedVersion: "0.0.0" }
    ],
    expectedRef: null
  }
];

export const mockedLastReleaseCases: LastReleaseCase[] = branches.flatMap(({ branch, version }) =>
  buildCases(branch, version)
);
