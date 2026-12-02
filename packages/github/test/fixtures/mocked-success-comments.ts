import type { NextRelease, Reference, ReleaseInfo } from "@release-change/shared";

export const mockedSuccessComments: {
  type: "issue" | "pull request";
  isMonorepo: boolean;
  nextRelease?: NextRelease;
  reference: Reference;
  releaseInfos: ReleaseInfo[];
  expectedDirectDescription: {
    versions: string[];
    releaseInfosAvailabilities: string[];
  };
  expectedDependentDescription?: {
    versions: string[];
    releaseInfosAvailabilities: string[];
  };
  expectedBody: string;
}[] = [
  {
    type: "issue",
    isMonorepo: false,
    reference: {
      number: 123,
      isPullRequest: false,
      gitTags: ["v1.2.3"],
      dependentGitTags: []
    },
    releaseInfos: [],
    expectedDirectDescription: {
      versions: ["1.2.3"],
      releaseInfosAvailabilities: []
    },
    expectedBody: `#### The release succeeded

This issue has been resolved in version 1.2.3.`
  },
  {
    type: "pull request",
    isMonorepo: false,
    reference: {
      number: 123,
      isPullRequest: true,
      gitTags: ["v1.2.3"],
      dependentGitTags: []
    },
    releaseInfos: [],
    expectedDirectDescription: {
      versions: ["1.2.3"],
      releaseInfosAvailabilities: []
    },
    expectedBody: `#### The release succeeded

This pull request is included in version 1.2.3.`
  },
  {
    type: "issue",
    isMonorepo: true,
    reference: {
      number: 123,
      isPullRequest: false,
      gitTags: ["v1.2.3", "@monorepo/a@v1.2.3"],
      dependentGitTags: []
    },
    releaseInfos: [],
    expectedDirectDescription: {
      versions: ["1.2.3 of root package", "1.2.3 of @monorepo/a package"],
      releaseInfosAvailabilities: []
    },
    expectedDependentDescription: {
      versions: [],
      releaseInfosAvailabilities: []
    },
    expectedBody: `#### The release succeeded

This issue has been resolved in versions 1.2.3 of root package and 1.2.3 of @monorepo/a package.`
  },
  {
    type: "pull request",
    isMonorepo: true,
    reference: {
      number: 123,
      isPullRequest: true,
      gitTags: ["v1.2.3", "@monorepo/a@v1.2.3"],
      dependentGitTags: []
    },
    releaseInfos: [],
    expectedDirectDescription: {
      versions: ["1.2.3 of root package", "1.2.3 of @monorepo/a package"],
      releaseInfosAvailabilities: []
    },
    expectedDependentDescription: {
      versions: [],
      releaseInfosAvailabilities: []
    },
    expectedBody: `#### The release succeeded

This pull request is included in versions 1.2.3 of root package and 1.2.3 of @monorepo/a package.`
  },
  {
    type: "issue",
    isMonorepo: true,
    nextRelease: [
      { name: "", pathname: ".", gitTag: "v1.2.3", version: "1.2.3" },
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
      }
    ],
    reference: {
      number: 123,
      isPullRequest: false,
      gitTags: ["v1.2.3", "@monorepo/a@v1.2.3"],
      dependentGitTags: ["@monorepo/b@v1.1.2", "@monorepo/c@v1.0.3"]
    },
    releaseInfos: [],
    expectedDirectDescription: {
      versions: ["1.2.3 of root package", "1.2.3 of @monorepo/a package"],
      releaseInfosAvailabilities: []
    },
    expectedDependentDescription: {
      versions: ["@monorepo/b package to 1.1.2", "@monorepo/c package to 1.0.3"],
      releaseInfosAvailabilities: []
    },
    expectedBody: `#### The release succeeded

This issue has been resolved in versions 1.2.3 of root package and 1.2.3 of @monorepo/a package. It has also updated @monorepo/b package to 1.1.2 and @monorepo/c package to 1.0.3.`
  },
  {
    type: "pull request",
    isMonorepo: true,
    nextRelease: [
      { name: "", pathname: ".", gitTag: "v1.2.3", version: "1.2.3" },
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
      }
    ],
    reference: {
      number: 123,
      isPullRequest: true,
      gitTags: ["v1.2.3", "@monorepo/a@v1.2.3"],
      dependentGitTags: ["@monorepo/b@v1.1.2", "@monorepo/c@v1.0.3"]
    },
    releaseInfos: [],
    expectedDirectDescription: {
      versions: ["1.2.3 of root package", "1.2.3 of @monorepo/a package"],
      releaseInfosAvailabilities: []
    },
    expectedDependentDescription: {
      versions: ["@monorepo/b package to 1.1.2", "@monorepo/c package to 1.0.3"],
      releaseInfosAvailabilities: []
    },
    expectedBody: `#### The release succeeded

This pull request is included in versions 1.2.3 of root package and 1.2.3 of @monorepo/a package. It has also updated @monorepo/b package to 1.1.2 and @monorepo/c package to 1.0.3.`
  },
  {
    type: "issue",
    isMonorepo: false,
    reference: {
      number: 123,
      isPullRequest: false,
      gitTags: ["v1.2.3"],
      dependentGitTags: []
    },
    releaseInfos: [
      {
        type: "github",
        name: "GitHub release",
        url: "https://github.com/user-id/repo-name/releases/tag/v1.2.3"
      }
    ],
    expectedDirectDescription: {
      versions: ["1.2.3"],
      releaseInfosAvailabilities: [
        "\n\nThe release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/v1.2.3)."
      ]
    },
    expectedBody: `#### The release succeeded

This issue has been resolved in version 1.2.3.

The release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/v1.2.3).`
  },
  {
    type: "pull request",
    isMonorepo: false,
    reference: {
      number: 123,
      isPullRequest: true,
      gitTags: ["v1.2.3"],
      dependentGitTags: []
    },
    releaseInfos: [
      {
        type: "github",
        name: "GitHub release",
        url: "https://github.com/user-id/repo-name/releases/tag/v1.2.3"
      }
    ],
    expectedDirectDescription: {
      versions: ["1.2.3"],
      releaseInfosAvailabilities: [
        "\n\nThe release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/v1.2.3)."
      ]
    },
    expectedBody: `#### The release succeeded

This pull request is included in version 1.2.3.

The release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/v1.2.3).`
  },
  {
    type: "issue",
    isMonorepo: true,
    reference: {
      number: 123,
      isPullRequest: false,
      gitTags: ["v1.2.3", "@monorepo/a@v1.2.3"],
      dependentGitTags: []
    },
    releaseInfos: [
      {
        type: "github",
        name: "GitHub release",
        url: "https://github.com/user-id/repo-name/releases/tag/v1.2.3"
      },
      {
        type: "github",
        name: "GitHub release",
        url: "https://github.com/user-id/repo-name/releases/tag/@monorepo/a@v1.2.3"
      }
    ],
    expectedDirectDescription: {
      versions: ["1.2.3 of root package", "1.2.3 of @monorepo/a package"],
      releaseInfosAvailabilities: [
        "\n\n##### 1.2.3\n\nThe release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/v1.2.3).",
        "\n\n##### @monorepo/a@1.2.3\n\nThe release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/@monorepo/a@v1.2.3)."
      ]
    },
    expectedDependentDescription: {
      versions: [],
      releaseInfosAvailabilities: []
    },
    expectedBody: `#### The release succeeded

This issue has been resolved in versions 1.2.3 of root package and 1.2.3 of @monorepo/a package.

##### 1.2.3

The release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/v1.2.3).

##### @monorepo/a@1.2.3

The release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/@monorepo/a@v1.2.3).`
  },
  {
    type: "pull request",
    isMonorepo: true,
    reference: {
      number: 123,
      isPullRequest: true,
      gitTags: ["v1.2.3", "@monorepo/a@v1.2.3"],
      dependentGitTags: []
    },
    releaseInfos: [
      {
        type: "github",
        name: "GitHub release",
        url: "https://github.com/user-id/repo-name/releases/tag/v1.2.3"
      },
      {
        type: "github",
        name: "GitHub release",
        url: "https://github.com/user-id/repo-name/releases/tag/@monorepo/a@v1.2.3"
      }
    ],
    expectedDirectDescription: {
      versions: ["1.2.3 of root package", "1.2.3 of @monorepo/a package"],
      releaseInfosAvailabilities: [
        "\n\n##### 1.2.3\n\nThe release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/v1.2.3).",
        "\n\n##### @monorepo/a@1.2.3\n\nThe release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/@monorepo/a@v1.2.3)."
      ]
    },
    expectedDependentDescription: {
      versions: [],
      releaseInfosAvailabilities: []
    },
    expectedBody: `#### The release succeeded

This pull request is included in versions 1.2.3 of root package and 1.2.3 of @monorepo/a package.

##### 1.2.3

The release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/v1.2.3).

##### @monorepo/a@1.2.3

The release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/@monorepo/a@v1.2.3).`
  },
  {
    type: "issue",
    isMonorepo: true,
    nextRelease: [
      { name: "", pathname: ".", gitTag: "v1.2.3", version: "1.2.3" },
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
      }
    ],
    reference: {
      number: 123,
      isPullRequest: false,
      gitTags: ["v1.2.3", "@monorepo/a@v1.2.3"],
      dependentGitTags: ["@monorepo/b@v1.1.2", "@monorepo/c@v1.0.3"]
    },
    releaseInfos: [
      {
        type: "github",
        name: "GitHub release",
        url: "https://github.com/user-id/repo-name/releases/tag/v1.2.3"
      },
      {
        type: "github",
        name: "GitHub release",
        url: "https://github.com/user-id/repo-name/releases/tag/@monorepo/a@v1.2.3"
      },
      {
        type: "github",
        name: "GitHub release",
        url: "https://github.com/user-id/repo-name/releases/tag/@monorepo/b@v1.1.2"
      },
      {
        type: "github",
        name: "GitHub release",
        url: "https://github.com/user-id/repo-name/releases/tag/@monorepo/c@v1.0.3"
      }
    ],
    expectedDirectDescription: {
      versions: ["1.2.3 of root package", "1.2.3 of @monorepo/a package"],
      releaseInfosAvailabilities: [
        "\n\n##### 1.2.3\n\nThe release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/v1.2.3).",
        "\n\n##### @monorepo/a@1.2.3\n\nThe release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/@monorepo/a@v1.2.3)."
      ]
    },
    expectedDependentDescription: {
      versions: ["@monorepo/b package to 1.1.2", "@monorepo/c package to 1.0.3"],
      releaseInfosAvailabilities: [
        "\n\n##### @monorepo/b@1.1.2 (dependencies updates)\n\nThe release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/@monorepo/b@v1.1.2).",
        "\n\n##### @monorepo/c@1.0.3 (dependencies updates)\n\nThe release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/@monorepo/c@v1.0.3)."
      ]
    },
    expectedBody: `#### The release succeeded

This issue has been resolved in versions 1.2.3 of root package and 1.2.3 of @monorepo/a package. It has also updated @monorepo/b package to 1.1.2 and @monorepo/c package to 1.0.3.

##### 1.2.3

The release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/v1.2.3).

##### @monorepo/a@1.2.3

The release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/@monorepo/a@v1.2.3).

##### @monorepo/b@1.1.2 (dependencies updates)

The release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/@monorepo/b@v1.1.2).

##### @monorepo/c@1.0.3 (dependencies updates)

The release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/@monorepo/c@v1.0.3).`
  },
  {
    type: "pull request",
    isMonorepo: true,
    nextRelease: [
      { name: "", pathname: ".", gitTag: "v1.2.3", version: "1.2.3" },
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
      }
    ],
    reference: {
      number: 123,
      isPullRequest: true,
      gitTags: ["v1.2.3", "@monorepo/a@v1.2.3"],
      dependentGitTags: ["@monorepo/b@v1.1.2", "@monorepo/c@v1.0.3"]
    },
    releaseInfos: [
      {
        type: "github",
        name: "GitHub release",
        url: "https://github.com/user-id/repo-name/releases/tag/v1.2.3"
      },
      {
        type: "github",
        name: "GitHub release",
        url: "https://github.com/user-id/repo-name/releases/tag/@monorepo/a@v1.2.3"
      },
      {
        type: "github",
        name: "GitHub release",
        url: "https://github.com/user-id/repo-name/releases/tag/@monorepo/b@v1.1.2"
      },
      {
        type: "github",
        name: "GitHub release",
        url: "https://github.com/user-id/repo-name/releases/tag/@monorepo/c@v1.0.3"
      }
    ],
    expectedDirectDescription: {
      versions: ["1.2.3 of root package", "1.2.3 of @monorepo/a package"],
      releaseInfosAvailabilities: [
        "\n\n##### 1.2.3\n\nThe release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/v1.2.3).",
        "\n\n##### @monorepo/a@1.2.3\n\nThe release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/@monorepo/a@v1.2.3)."
      ]
    },
    expectedDependentDescription: {
      versions: ["@monorepo/b package to 1.1.2", "@monorepo/c package to 1.0.3"],
      releaseInfosAvailabilities: [
        "\n\n##### @monorepo/b@1.1.2 (dependencies updates)\n\nThe release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/@monorepo/b@v1.1.2).",
        "\n\n##### @monorepo/c@1.0.3 (dependencies updates)\n\nThe release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/@monorepo/c@v1.0.3)."
      ]
    },
    expectedBody: `#### The release succeeded

This pull request is included in versions 1.2.3 of root package and 1.2.3 of @monorepo/a package. It has also updated @monorepo/b package to 1.1.2 and @monorepo/c package to 1.0.3.

##### 1.2.3

The release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/v1.2.3).

##### @monorepo/a@1.2.3

The release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/@monorepo/a@v1.2.3).

##### @monorepo/b@1.1.2 (dependencies updates)

The release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/@monorepo/b@v1.1.2).

##### @monorepo/c@1.0.3 (dependencies updates)

The release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/@monorepo/c@v1.0.3).`
  },
  {
    type: "issue",
    isMonorepo: false,
    reference: {
      number: 123,
      isPullRequest: false,
      gitTags: ["v1.2.3"],
      dependentGitTags: []
    },
    releaseInfos: [
      {
        type: "npm",
        name: "NPM (latest distribution tag)",
        url: "https://npmjs.com/package/foo/v/1.2.3"
      }
    ],
    expectedDirectDescription: {
      versions: ["1.2.3"],
      releaseInfosAvailabilities: [
        "\n\nThe release is available on [NPM (latest distribution tag)](https://npmjs.com/package/foo/v/1.2.3)."
      ]
    },
    expectedBody: `#### The release succeeded

This issue has been resolved in version 1.2.3.

The release is available on [NPM (latest distribution tag)](https://npmjs.com/package/foo/v/1.2.3).`
  },
  {
    type: "pull request",
    isMonorepo: false,
    reference: {
      number: 123,
      isPullRequest: true,
      gitTags: ["v1.2.3"],
      dependentGitTags: []
    },
    releaseInfos: [
      {
        type: "npm",
        name: "NPM (latest distribution tag)",
        url: "https://npmjs.com/package/foo/v/1.2.3"
      }
    ],
    expectedDirectDescription: {
      versions: ["1.2.3"],
      releaseInfosAvailabilities: [
        "\n\nThe release is available on [NPM (latest distribution tag)](https://npmjs.com/package/foo/v/1.2.3)."
      ]
    },
    expectedBody: `#### The release succeeded

This pull request is included in version 1.2.3.

The release is available on [NPM (latest distribution tag)](https://npmjs.com/package/foo/v/1.2.3).`
  },
  {
    type: "issue",
    isMonorepo: true,
    reference: {
      number: 123,
      isPullRequest: false,
      gitTags: ["v1.2.3", "@monorepo/a@v1.2.3"],
      dependentGitTags: []
    },
    releaseInfos: [
      {
        type: "npm",
        name: "NPM (latest distribution tag)",
        url: "https://npmjs.com/package/@monorepo/a/v/1.2.3"
      }
    ],
    expectedDirectDescription: {
      versions: ["1.2.3 of root package", "1.2.3 of @monorepo/a package"],
      releaseInfosAvailabilities: [
        "\n\n##### @monorepo/a@1.2.3\n\nThe release is available on [NPM (latest distribution tag)](https://npmjs.com/package/@monorepo/a/v/1.2.3)."
      ]
    },
    expectedDependentDescription: {
      versions: [],
      releaseInfosAvailabilities: []
    },
    expectedBody: `#### The release succeeded

This issue has been resolved in versions 1.2.3 of root package and 1.2.3 of @monorepo/a package.

##### @monorepo/a@1.2.3

The release is available on [NPM (latest distribution tag)](https://npmjs.com/package/@monorepo/a/v/1.2.3).`
  },
  {
    type: "pull request",
    isMonorepo: true,
    reference: {
      number: 123,
      isPullRequest: true,
      gitTags: ["v1.2.3", "@monorepo/a@v1.2.3"],
      dependentGitTags: []
    },
    releaseInfos: [
      {
        type: "npm",
        name: "NPM (latest distribution tag)",
        url: "https://npmjs.com/package/@monorepo/a/v/1.2.3"
      }
    ],
    expectedDirectDescription: {
      versions: ["1.2.3 of root package", "1.2.3 of @monorepo/a package"],
      releaseInfosAvailabilities: [
        "\n\n##### @monorepo/a@1.2.3\n\nThe release is available on [NPM (latest distribution tag)](https://npmjs.com/package/@monorepo/a/v/1.2.3)."
      ]
    },
    expectedDependentDescription: {
      versions: [],
      releaseInfosAvailabilities: []
    },
    expectedBody: `#### The release succeeded

This pull request is included in versions 1.2.3 of root package and 1.2.3 of @monorepo/a package.

##### @monorepo/a@1.2.3

The release is available on [NPM (latest distribution tag)](https://npmjs.com/package/@monorepo/a/v/1.2.3).`
  },
  {
    type: "issue",
    isMonorepo: true,
    nextRelease: [
      { name: "", pathname: ".", gitTag: "v1.2.3", version: "1.2.3" },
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
      }
    ],
    reference: {
      number: 123,
      isPullRequest: false,
      gitTags: ["v1.2.3", "@monorepo/a@v1.2.3"],
      dependentGitTags: ["@monorepo/b@v1.1.2", "@monorepo/c@v1.0.3"]
    },
    releaseInfos: [
      {
        type: "npm",
        name: "NPM (latest distribution tag)",
        url: "https://npmjs.com/package/@monorepo/a/v/1.2.3"
      },
      {
        type: "npm",
        name: "NPM (latest distribution tag)",
        url: "https://npmjs.com/package/@monorepo/b/v/1.1.2"
      },
      {
        type: "npm",
        name: "NPM (latest distribution tag)",
        url: "https://npmjs.com/package/@monorepo/c/v/1.0.3"
      }
    ],
    expectedDirectDescription: {
      versions: ["1.2.3 of root package", "1.2.3 of @monorepo/a package"],
      releaseInfosAvailabilities: [
        "\n\n##### @monorepo/a@1.2.3\n\nThe release is available on [NPM (latest distribution tag)](https://npmjs.com/package/@monorepo/a/v/1.2.3)."
      ]
    },
    expectedDependentDescription: {
      versions: ["@monorepo/b package to 1.1.2", "@monorepo/c package to 1.0.3"],
      releaseInfosAvailabilities: [
        "\n\n##### @monorepo/b@1.1.2 (dependencies updates)\n\nThe release is available on [NPM (latest distribution tag)](https://npmjs.com/package/@monorepo/b/v/1.1.2).",
        "\n\n##### @monorepo/c@1.0.3 (dependencies updates)\n\nThe release is available on [NPM (latest distribution tag)](https://npmjs.com/package/@monorepo/c/v/1.0.3)."
      ]
    },
    expectedBody: `#### The release succeeded

This issue has been resolved in versions 1.2.3 of root package and 1.2.3 of @monorepo/a package. It has also updated @monorepo/b package to 1.1.2 and @monorepo/c package to 1.0.3.

##### @monorepo/a@1.2.3

The release is available on [NPM (latest distribution tag)](https://npmjs.com/package/@monorepo/a/v/1.2.3).

##### @monorepo/b@1.1.2 (dependencies updates)

The release is available on [NPM (latest distribution tag)](https://npmjs.com/package/@monorepo/b/v/1.1.2).

##### @monorepo/c@1.0.3 (dependencies updates)

The release is available on [NPM (latest distribution tag)](https://npmjs.com/package/@monorepo/c/v/1.0.3).`
  },
  {
    type: "pull request",
    isMonorepo: true,
    nextRelease: [
      { name: "", pathname: ".", gitTag: "v1.2.3", version: "1.2.3" },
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
      }
    ],
    reference: {
      number: 123,
      isPullRequest: true,
      gitTags: ["v1.2.3", "@monorepo/a@v1.2.3"],
      dependentGitTags: ["@monorepo/b@v1.1.2", "@monorepo/c@v1.0.3"]
    },
    releaseInfos: [
      {
        type: "npm",
        name: "NPM (latest distribution tag)",
        url: "https://npmjs.com/package/@monorepo/a/v/1.2.3"
      },
      {
        type: "npm",
        name: "NPM (latest distribution tag)",
        url: "https://npmjs.com/package/@monorepo/b/v/1.1.2"
      },
      {
        type: "npm",
        name: "NPM (latest distribution tag)",
        url: "https://npmjs.com/package/@monorepo/c/v/1.0.3"
      }
    ],
    expectedDirectDescription: {
      versions: ["1.2.3 of root package", "1.2.3 of @monorepo/a package"],
      releaseInfosAvailabilities: [
        "\n\n##### @monorepo/a@1.2.3\n\nThe release is available on [NPM (latest distribution tag)](https://npmjs.com/package/@monorepo/a/v/1.2.3)."
      ]
    },
    expectedDependentDescription: {
      versions: ["@monorepo/b package to 1.1.2", "@monorepo/c package to 1.0.3"],
      releaseInfosAvailabilities: [
        "\n\n##### @monorepo/b@1.1.2 (dependencies updates)\n\nThe release is available on [NPM (latest distribution tag)](https://npmjs.com/package/@monorepo/b/v/1.1.2).",
        "\n\n##### @monorepo/c@1.0.3 (dependencies updates)\n\nThe release is available on [NPM (latest distribution tag)](https://npmjs.com/package/@monorepo/c/v/1.0.3)."
      ]
    },
    expectedBody: `#### The release succeeded

This pull request is included in versions 1.2.3 of root package and 1.2.3 of @monorepo/a package. It has also updated @monorepo/b package to 1.1.2 and @monorepo/c package to 1.0.3.

##### @monorepo/a@1.2.3

The release is available on [NPM (latest distribution tag)](https://npmjs.com/package/@monorepo/a/v/1.2.3).

##### @monorepo/b@1.1.2 (dependencies updates)

The release is available on [NPM (latest distribution tag)](https://npmjs.com/package/@monorepo/b/v/1.1.2).

##### @monorepo/c@1.0.3 (dependencies updates)

The release is available on [NPM (latest distribution tag)](https://npmjs.com/package/@monorepo/c/v/1.0.3).`
  },
  {
    type: "issue",
    isMonorepo: false,
    reference: {
      number: 123,
      isPullRequest: false,
      gitTags: ["v1.2.3"],
      dependentGitTags: []
    },
    releaseInfos: [
      {
        type: "github",
        name: "GitHub release",
        url: "https://github.com/user-id/repo-name/releases/tag/v1.2.3"
      },
      {
        type: "npm",
        name: "NPM (latest distribution tag)",
        url: "https://npmjs.com/package/foo/v/1.2.3"
      }
    ],
    expectedDirectDescription: {
      versions: ["1.2.3"],
      releaseInfosAvailabilities: [
        `\n\nThe release is available on:
- [GitHub release](https://github.com/user-id/repo-name/releases/tag/v1.2.3),
- [NPM (latest distribution tag)](https://npmjs.com/package/foo/v/1.2.3).`
      ]
    },
    expectedBody: `#### The release succeeded

This issue has been resolved in version 1.2.3.

The release is available on:
- [GitHub release](https://github.com/user-id/repo-name/releases/tag/v1.2.3),
- [NPM (latest distribution tag)](https://npmjs.com/package/foo/v/1.2.3).`
  },
  {
    type: "pull request",
    isMonorepo: false,
    reference: {
      number: 123,
      isPullRequest: true,
      gitTags: ["v1.2.3"],
      dependentGitTags: []
    },
    releaseInfos: [
      {
        type: "github",
        name: "GitHub release",
        url: "https://github.com/user-id/repo-name/releases/tag/v1.2.3"
      },
      {
        type: "npm",
        name: "NPM (latest distribution tag)",
        url: "https://npmjs.com/package/foo/v/1.2.3"
      }
    ],
    expectedDirectDescription: {
      versions: ["1.2.3"],
      releaseInfosAvailabilities: [
        `\n\nThe release is available on:
- [GitHub release](https://github.com/user-id/repo-name/releases/tag/v1.2.3),
- [NPM (latest distribution tag)](https://npmjs.com/package/foo/v/1.2.3).`
      ]
    },
    expectedBody: `#### The release succeeded

This pull request is included in version 1.2.3.

The release is available on:
- [GitHub release](https://github.com/user-id/repo-name/releases/tag/v1.2.3),
- [NPM (latest distribution tag)](https://npmjs.com/package/foo/v/1.2.3).`
  },
  {
    type: "issue",
    isMonorepo: true,
    reference: {
      number: 123,
      isPullRequest: false,
      gitTags: ["v1.2.3", "@monorepo/a@v1.2.3"],
      dependentGitTags: []
    },
    releaseInfos: [
      {
        type: "github",
        name: "GitHub release",
        url: "https://github.com/user-id/repo-name/releases/tag/v1.2.3"
      },
      {
        type: "github",
        name: "GitHub release",
        url: "https://github.com/user-id/repo-name/releases/tag/@monorepo/a@v1.2.3"
      },
      {
        type: "npm",
        name: "NPM (latest distribution tag)",
        url: "https://npmjs.com/package/@monorepo/a/v/1.2.3"
      }
    ],
    expectedDirectDescription: {
      versions: ["1.2.3 of root package", "1.2.3 of @monorepo/a package"],
      releaseInfosAvailabilities: [
        "\n\n##### 1.2.3\n\nThe release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/v1.2.3).",
        `\n\n##### @monorepo/a@1.2.3\n\nThe release is available on:
- [GitHub release](https://github.com/user-id/repo-name/releases/tag/@monorepo/a@v1.2.3),
- [NPM (latest distribution tag)](https://npmjs.com/package/@monorepo/a/v/1.2.3).`
      ]
    },
    expectedDependentDescription: {
      versions: [],
      releaseInfosAvailabilities: []
    },
    expectedBody: `#### The release succeeded

This issue has been resolved in versions 1.2.3 of root package and 1.2.3 of @monorepo/a package.

##### 1.2.3

The release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/v1.2.3).

##### @monorepo/a@1.2.3

The release is available on:
- [GitHub release](https://github.com/user-id/repo-name/releases/tag/@monorepo/a@v1.2.3),
- [NPM (latest distribution tag)](https://npmjs.com/package/@monorepo/a/v/1.2.3).`
  },
  {
    type: "pull request",
    isMonorepo: true,
    reference: {
      number: 123,
      isPullRequest: true,
      gitTags: ["v1.2.3", "@monorepo/a@v1.2.3"],
      dependentGitTags: []
    },
    releaseInfos: [
      {
        type: "github",
        name: "GitHub release",
        url: "https://github.com/user-id/repo-name/releases/tag/v1.2.3"
      },
      {
        type: "github",
        name: "GitHub release",
        url: "https://github.com/user-id/repo-name/releases/tag/@monorepo/a@v1.2.3"
      },
      {
        type: "npm",
        name: "NPM (latest distribution tag)",
        url: "https://npmjs.com/package/@monorepo/a/v/1.2.3"
      }
    ],
    expectedDirectDescription: {
      versions: ["1.2.3 of root package", "1.2.3 of @monorepo/a package"],
      releaseInfosAvailabilities: [
        "\n\n##### 1.2.3\n\nThe release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/v1.2.3).",
        `\n\n##### @monorepo/a@1.2.3\n\nThe release is available on:
- [GitHub release](https://github.com/user-id/repo-name/releases/tag/@monorepo/a@v1.2.3),
- [NPM (latest distribution tag)](https://npmjs.com/package/@monorepo/a/v/1.2.3).`
      ]
    },
    expectedDependentDescription: {
      versions: [],
      releaseInfosAvailabilities: []
    },
    expectedBody: `#### The release succeeded

This pull request is included in versions 1.2.3 of root package and 1.2.3 of @monorepo/a package.

##### 1.2.3

The release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/v1.2.3).

##### @monorepo/a@1.2.3

The release is available on:
- [GitHub release](https://github.com/user-id/repo-name/releases/tag/@monorepo/a@v1.2.3),
- [NPM (latest distribution tag)](https://npmjs.com/package/@monorepo/a/v/1.2.3).`
  },
  {
    type: "issue",
    isMonorepo: true,
    nextRelease: [
      { name: "", pathname: ".", gitTag: "v1.2.3", version: "1.2.3" },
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
      }
    ],
    reference: {
      number: 123,
      isPullRequest: false,
      gitTags: ["v1.2.3", "@monorepo/a@v1.2.3"],
      dependentGitTags: ["@monorepo/b@v1.1.2", "@monorepo/c@v1.0.3"]
    },
    releaseInfos: [
      {
        type: "github",
        name: "GitHub release",
        url: "https://github.com/user-id/repo-name/releases/tag/v1.2.3"
      },
      {
        type: "github",
        name: "GitHub release",
        url: "https://github.com/user-id/repo-name/releases/tag/@monorepo/a@v1.2.3"
      },
      {
        type: "npm",
        name: "NPM (latest distribution tag)",
        url: "https://npmjs.com/package/@monorepo/a/v/1.2.3"
      },
      {
        type: "github",
        name: "GitHub release",
        url: "https://github.com/user-id/repo-name/releases/tag/@monorepo/b@v1.1.2"
      },
      {
        type: "npm",
        name: "NPM (latest distribution tag)",
        url: "https://npmjs.com/package/@monorepo/b/v/1.1.2"
      },
      {
        type: "github",
        name: "GitHub release",
        url: "https://github.com/user-id/repo-name/releases/tag/@monorepo/c@v1.0.3"
      },
      {
        type: "npm",
        name: "NPM (latest distribution tag)",
        url: "https://npmjs.com/package/@monorepo/c/v/1.0.3"
      }
    ],
    expectedDirectDescription: {
      versions: ["1.2.3 of root package", "1.2.3 of @monorepo/a package"],
      releaseInfosAvailabilities: [
        "\n\n##### 1.2.3\n\nThe release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/v1.2.3).",
        `\n\n##### @monorepo/a@1.2.3\n\nThe release is available on:
- [GitHub release](https://github.com/user-id/repo-name/releases/tag/@monorepo/a@v1.2.3),
- [NPM (latest distribution tag)](https://npmjs.com/package/@monorepo/a/v/1.2.3).`
      ]
    },
    expectedDependentDescription: {
      versions: ["@monorepo/b package to 1.1.2", "@monorepo/c package to 1.0.3"],
      releaseInfosAvailabilities: [
        `\n\n##### @monorepo/b@1.1.2 (dependencies updates)\n\nThe release is available on:
- [GitHub release](https://github.com/user-id/repo-name/releases/tag/@monorepo/b@v1.1.2),
- [NPM (latest distribution tag)](https://npmjs.com/package/@monorepo/b/v/1.1.2).`,
        `\n\n##### @monorepo/c@1.0.3 (dependencies updates)\n\nThe release is available on:
- [GitHub release](https://github.com/user-id/repo-name/releases/tag/@monorepo/c@v1.0.3),
- [NPM (latest distribution tag)](https://npmjs.com/package/@monorepo/c/v/1.0.3).`
      ]
    },
    expectedBody: `#### The release succeeded

This issue has been resolved in versions 1.2.3 of root package and 1.2.3 of @monorepo/a package. It has also updated @monorepo/b package to 1.1.2 and @monorepo/c package to 1.0.3.

##### 1.2.3

The release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/v1.2.3).

##### @monorepo/a@1.2.3

The release is available on:
- [GitHub release](https://github.com/user-id/repo-name/releases/tag/@monorepo/a@v1.2.3),
- [NPM (latest distribution tag)](https://npmjs.com/package/@monorepo/a/v/1.2.3).

##### @monorepo/b@1.1.2 (dependencies updates)

The release is available on:
- [GitHub release](https://github.com/user-id/repo-name/releases/tag/@monorepo/b@v1.1.2),
- [NPM (latest distribution tag)](https://npmjs.com/package/@monorepo/b/v/1.1.2).

##### @monorepo/c@1.0.3 (dependencies updates)

The release is available on:
- [GitHub release](https://github.com/user-id/repo-name/releases/tag/@monorepo/c@v1.0.3),
- [NPM (latest distribution tag)](https://npmjs.com/package/@monorepo/c/v/1.0.3).`
  },
  {
    type: "pull request",
    isMonorepo: true,
    nextRelease: [
      { name: "", pathname: ".", gitTag: "v1.2.3", version: "1.2.3" },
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
      }
    ],
    reference: {
      number: 123,
      isPullRequest: true,
      gitTags: ["v1.2.3", "@monorepo/a@v1.2.3"],
      dependentGitTags: ["@monorepo/b@v1.1.2", "@monorepo/c@v1.0.3"]
    },
    releaseInfos: [
      {
        type: "github",
        name: "GitHub release",
        url: "https://github.com/user-id/repo-name/releases/tag/v1.2.3"
      },
      {
        type: "github",
        name: "GitHub release",
        url: "https://github.com/user-id/repo-name/releases/tag/@monorepo/a@v1.2.3"
      },
      {
        type: "npm",
        name: "NPM (latest distribution tag)",
        url: "https://npmjs.com/package/@monorepo/a/v/1.2.3"
      },
      {
        type: "github",
        name: "GitHub release",
        url: "https://github.com/user-id/repo-name/releases/tag/@monorepo/b@v1.1.2"
      },
      {
        type: "npm",
        name: "NPM (latest distribution tag)",
        url: "https://npmjs.com/package/@monorepo/b/v/1.1.2"
      },
      {
        type: "github",
        name: "GitHub release",
        url: "https://github.com/user-id/repo-name/releases/tag/@monorepo/c@v1.0.3"
      },
      {
        type: "npm",
        name: "NPM (latest distribution tag)",
        url: "https://npmjs.com/package/@monorepo/c/v/1.0.3"
      }
    ],
    expectedDirectDescription: {
      versions: ["1.2.3 of root package", "1.2.3 of @monorepo/a package"],
      releaseInfosAvailabilities: [
        "\n\n##### 1.2.3\n\nThe release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/v1.2.3).",
        `\n\n##### @monorepo/a@1.2.3\n\nThe release is available on:
- [GitHub release](https://github.com/user-id/repo-name/releases/tag/@monorepo/a@v1.2.3),
- [NPM (latest distribution tag)](https://npmjs.com/package/@monorepo/a/v/1.2.3).`
      ]
    },
    expectedDependentDescription: {
      versions: ["@monorepo/b package to 1.1.2", "@monorepo/c package to 1.0.3"],
      releaseInfosAvailabilities: [
        `\n\n##### @monorepo/b@1.1.2 (dependencies updates)\n\nThe release is available on:
- [GitHub release](https://github.com/user-id/repo-name/releases/tag/@monorepo/b@v1.1.2),
- [NPM (latest distribution tag)](https://npmjs.com/package/@monorepo/b/v/1.1.2).`,
        `\n\n##### @monorepo/c@1.0.3 (dependencies updates)\n\nThe release is available on:
- [GitHub release](https://github.com/user-id/repo-name/releases/tag/@monorepo/c@v1.0.3),
- [NPM (latest distribution tag)](https://npmjs.com/package/@monorepo/c/v/1.0.3).`
      ]
    },
    expectedBody: `#### The release succeeded

This pull request is included in versions 1.2.3 of root package and 1.2.3 of @monorepo/a package. It has also updated @monorepo/b package to 1.1.2 and @monorepo/c package to 1.0.3.

##### 1.2.3

The release is available on [GitHub release](https://github.com/user-id/repo-name/releases/tag/v1.2.3).

##### @monorepo/a@1.2.3

The release is available on:
- [GitHub release](https://github.com/user-id/repo-name/releases/tag/@monorepo/a@v1.2.3),
- [NPM (latest distribution tag)](https://npmjs.com/package/@monorepo/a/v/1.2.3).

##### @monorepo/b@1.1.2 (dependencies updates)

The release is available on:
- [GitHub release](https://github.com/user-id/repo-name/releases/tag/@monorepo/b@v1.1.2),
- [NPM (latest distribution tag)](https://npmjs.com/package/@monorepo/b/v/1.1.2).

##### @monorepo/c@1.0.3 (dependencies updates)

The release is available on:
- [GitHub release](https://github.com/user-id/repo-name/releases/tag/@monorepo/c@v1.0.3),
- [NPM (latest distribution tag)](https://npmjs.com/package/@monorepo/c/v/1.0.3).`
  }
];
