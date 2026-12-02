import type { NextRelease } from "@release-change/shared";

import { mockedGitTags } from "./mocked-git.tags.js";

export const mockedMonoreposWithInternalDependencies: {
  title: string;
  nextRelease: NextRelease;
  gitTags: string[];
  dependencies: Record<string, string[] | null>;
  expected: string[];
}[] = [
  {
    title: "chain: c → b → a, a modified",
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
    ],
    gitTags: mockedGitTags,
    dependencies: {
      "packages/a": [],
      "packages/b": ["@monorepo/a"],
      "packages/c": ["@monorepo/b"]
    },
    expected: ["@monorepo/b@v1.1.2", "@monorepo/c@v1.0.3"]
  },
  {
    title: "chain with packages listed in reverse order",
    nextRelease: [
      {
        name: "",
        pathname: ".",
        gitTag: "v1.2.3",
        version: "1.2.3"
      },
      {
        name: "@monorepo/c",
        pathname: "packages/c",
        gitTag: "@monorepo/c@v1.0.3",
        version: "1.0.3"
      },
      {
        name: "@monorepo/b",
        pathname: "packages/b",
        gitTag: "@monorepo/b@v1.1.2",
        version: "1.1.2"
      },
      {
        name: "@monorepo/a",
        pathname: "packages/a",
        gitTag: "@monorepo/a@v1.2.3",
        version: "1.2.3"
      }
    ],
    gitTags: mockedGitTags,
    dependencies: {
      "packages/a": [],
      "packages/b": ["@monorepo/a"],
      "packages/c": ["@monorepo/b"]
    },
    expected: ["@monorepo/c@v1.0.3", "@monorepo/b@v1.1.2"]
  },
  {
    title: "chain: c → b → a, only b modified",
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
    ],
    gitTags: ["v1.2.3", "@monorepo/b@v1.1.2"],
    dependencies: {
      "packages/a": [],
      "packages/b": ["@monorepo/a"],
      "packages/c": ["@monorepo/b"]
    },
    expected: ["@monorepo/c@v1.0.3"]
  },
  {
    title: "long chain: e → d → c → b → a",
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
        name: "@monorepo/d",
        pathname: "packages/d",
        gitTag: "@monorepo/d@v2.0.1",
        version: "2.0.1"
      },
      {
        name: "@monorepo/e",
        pathname: "packages/e",
        gitTag: "@monorepo/e@v0.1.1",
        version: "0.1.1"
      },
      {
        name: "",
        pathname: ".",
        gitTag: "v1.2.3",
        version: "1.2.3"
      }
    ],
    gitTags: mockedGitTags,
    dependencies: {
      "packages/a": [],
      "packages/b": ["@monorepo/a"],
      "packages/c": ["@monorepo/b"],
      "packages/d": ["@monorepo/c"],
      "packages/e": ["@monorepo/d"]
    },
    expected: [
      "@monorepo/b@v1.1.2",
      "@monorepo/c@v1.0.3",
      "@monorepo/d@v2.0.1",
      "@monorepo/e@v0.1.1"
    ]
  },
  {
    title: "diamond: b → a, c → a, d → b and c",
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
        name: "@monorepo/d",
        pathname: "packages/d",
        gitTag: "@monorepo/d@v2.0.1",
        version: "2.0.1"
      },
      {
        name: "",
        pathname: ".",
        gitTag: "v1.2.3",
        version: "1.2.3"
      }
    ],
    gitTags: mockedGitTags,
    dependencies: {
      "packages/a": [],
      "packages/b": ["@monorepo/a"],
      "packages/c": ["@monorepo/a"],
      "packages/d": ["@monorepo/b", "@monorepo/c"]
    },
    expected: ["@monorepo/b@v1.1.2", "@monorepo/c@v1.0.3", "@monorepo/d@v2.0.1"]
  },
  {
    title: "external dependencies and unrelated package ignored",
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
        name: "@monorepo/d",
        pathname: "packages/d",
        gitTag: "@monorepo/d@v2.0.1",
        version: "2.0.1"
      },
      {
        name: "",
        pathname: ".",
        gitTag: "v1.2.3",
        version: "1.2.3"
      }
    ],
    gitTags: mockedGitTags,
    dependencies: {
      "packages/a": ["lodash"],
      "packages/b": ["lodash", "@monorepo/a"],
      "packages/c": ["@monorepo/b", "vitest"],
      "packages/d": ["vitest"]
    },
    expected: ["@monorepo/b@v1.1.2", "@monorepo/c@v1.0.3"]
  },
  {
    title: "two independent chains: b → a and e → d, a and d modified",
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
        name: "@monorepo/d",
        pathname: "packages/d",
        gitTag: "@monorepo/d@v2.0.1",
        version: "2.0.1"
      },
      {
        name: "@monorepo/e",
        pathname: "packages/e",
        gitTag: "@monorepo/e@v0.1.1",
        version: "0.1.1"
      },
      {
        name: "",
        pathname: ".",
        gitTag: "v1.2.3",
        version: "1.2.3"
      }
    ],
    gitTags: ["v1.2.3", "@monorepo/a@v1.2.3", "@monorepo/d@v2.0.1"],
    dependencies: {
      "packages/a": [],
      "packages/b": ["@monorepo/a"],
      "packages/c": null,
      "packages/d": [],
      "packages/e": ["@monorepo/d"]
    },
    expected: ["@monorepo/b@v1.1.2", "@monorepo/e@v0.1.1"]
  },
  {
    title: "circular dependencies: b ↔ c, b → a",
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
    ],
    gitTags: mockedGitTags,
    dependencies: {
      "packages/a": [],
      "packages/b": ["@monorepo/a", "@monorepo/c"],
      "packages/c": ["@monorepo/b"]
    },
    expected: ["@monorepo/b@v1.1.2", "@monorepo/c@v1.0.3"]
  }
];
