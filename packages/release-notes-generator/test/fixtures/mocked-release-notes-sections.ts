export const mockedReleaseNotesSections = [
  {
    releaseNotes: {
      tagName: "v1.0.0",
      target: "main",
      isPrerelease: false,
      body: {
        major: [
          "**node:** drop support for Node 18 ([`d652880`](https://github.com/user-id/repo-name/commit/d652880132e1100d4c8cf6a3540019b7b094fcf3))"
        ],
        minor: [
          "**release:** set last release ([`08a2eba`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))"
        ],
        patch: [
          "**release:** add exit code in case the pathname is not found ([`cfd9eed`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))"
        ]
      }
    },
    formattedBody: `###### Major changes

- **node:** drop support for Node 18 ([\`d652880\`](https://github.com/user-id/repo-name/commit/d652880132e1100d4c8cf6a3540019b7b094fcf3))

###### Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))
`,
    formattedSection: `##### v1.0.0

###### Major changes

- **node:** drop support for Node 18 ([\`d652880\`](https://github.com/user-id/repo-name/commit/d652880132e1100d4c8cf6a3540019b7b094fcf3))

###### Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))
`
  },
  {
    releaseNotes: {
      tagName: "@monorepo/a@v1.0.0",
      target: "main",
      isPrerelease: false,
      body: {
        major: [
          "**node:** drop support for Node 18 ([`d652880`](https://github.com/user-id/repo-name/commit/d652880132e1100d4c8cf6a3540019b7b094fcf3))"
        ],
        minor: [
          "**release:** set last release ([`08a2eba`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))"
        ],
        patch: [
          "**release:** add exit code in case the pathname is not found ([`cfd9eed`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))"
        ],
        dependencies: [
          "[@monorepo/c@1.0.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.0/packages/c)"
        ]
      }
    },
    formattedBody: `###### Major changes

- **node:** drop support for Node 18 ([\`d652880\`](https://github.com/user-id/repo-name/commit/d652880132e1100d4c8cf6a3540019b7b094fcf3))

###### Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

###### Dependencies updates

- [@monorepo/c@1.0.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.0/packages/c)
`,
    formattedSection: `##### @monorepo/a@v1.0.0

###### Major changes

- **node:** drop support for Node 18 ([\`d652880\`](https://github.com/user-id/repo-name/commit/d652880132e1100d4c8cf6a3540019b7b094fcf3))

###### Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

###### Dependencies updates

- [@monorepo/c@1.0.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.0/packages/c)
`
  },
  {
    releaseNotes: {
      tagName: "@monorepo/a@v2.0.0",
      target: "main",
      isPrerelease: false,
      body: {
        major: [
          "**node:** drop support for Node 18 ([`d652880`](https://github.com/user-id/repo-name/commit/d652880132e1100d4c8cf6a3540019b7b094fcf3))"
        ],
        minor: [
          "**release:** set last release ([`08a2eba`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))"
        ],
        patch: [
          "**release:** add exit code in case the pathname is not found ([`cfd9eed`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))"
        ],
        changelog:
          "**Full changelog:** [`@monorepo/a@v1.2.3...@monorepo/a@v2.0.0`](https://github.com/user-id/repo-name/compare/%40monorepo%2Fa%40v1.2.3...%40monorepo%2Fa%40v2.0.0)"
      }
    },
    formattedBody: `###### Major changes

- **node:** drop support for Node 18 ([\`d652880\`](https://github.com/user-id/repo-name/commit/d652880132e1100d4c8cf6a3540019b7b094fcf3))

###### Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))
`,
    formattedSection: `##### @monorepo/a@v2.0.0

###### Major changes

- **node:** drop support for Node 18 ([\`d652880\`](https://github.com/user-id/repo-name/commit/d652880132e1100d4c8cf6a3540019b7b094fcf3))

###### Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))
`
  },
  {
    releaseNotes: {
      tagName: "@monorepo/a@v2.0.0",
      target: "main",
      isPrerelease: false,
      body: {
        major: [
          "**node:** drop support for Node 18 ([`d652880`](https://github.com/user-id/repo-name/commit/d652880132e1100d4c8cf6a3540019b7b094fcf3))"
        ],
        minor: [
          "**release:** set last release ([`08a2eba`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))"
        ],
        patch: [
          "**release:** add exit code in case the pathname is not found ([`cfd9eed`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))"
        ],
        dependencies: [
          "[@monorepo/c@1.0.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.0/packages/c)"
        ],
        changelog:
          "**Full changelog:** [`@monorepo/a@v1.2.3...@monorepo/a@v2.0.0`](https://github.com/user-id/repo-name/compare/%40monorepo%2Fa%40v1.2.3...%40monorepo%2Fa%40v2.0.0)"
      }
    },
    formattedBody: `###### Major changes

- **node:** drop support for Node 18 ([\`d652880\`](https://github.com/user-id/repo-name/commit/d652880132e1100d4c8cf6a3540019b7b094fcf3))

###### Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

###### Dependencies updates

- [@monorepo/c@1.0.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.0/packages/c)
`,
    formattedSection: `##### @monorepo/a@v2.0.0

###### Major changes

- **node:** drop support for Node 18 ([\`d652880\`](https://github.com/user-id/repo-name/commit/d652880132e1100d4c8cf6a3540019b7b094fcf3))

###### Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

###### Dependencies updates

- [@monorepo/c@1.0.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.0/packages/c)
`
  },
  {
    releaseNotes: {
      tagName: "v1.3.0",
      target: "main",
      isPrerelease: false,
      body: {
        minor: [
          "**release:** set last release ([`08a2eba`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))"
        ],
        patch: [
          "**release:** add exit code in case the pathname is not found ([`cfd9eed`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))"
        ]
      }
    },
    formattedBody: `###### Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))
`,
    formattedSection: `##### v1.3.0

###### Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))
`
  },
  {
    releaseNotes: {
      tagName: "@monorepo/a@v1.3.0",
      target: "main",
      isPrerelease: false,
      body: {
        minor: [
          "**release:** set last release ([`08a2eba`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))"
        ],
        patch: [
          "**release:** add exit code in case the pathname is not found ([`cfd9eed`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))"
        ],
        dependencies: [
          "[@monorepo/c@1.1.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.1.0/packages/c)"
        ]
      }
    },
    formattedBody: `###### Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

###### Dependencies updates

- [@monorepo/c@1.1.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.1.0/packages/c)
`,
    formattedSection: `##### @monorepo/a@v1.3.0

###### Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

###### Dependencies updates

- [@monorepo/c@1.1.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.1.0/packages/c)
`
  },
  {
    releaseNotes: {
      tagName: "@monorepo/a@v1.3.0",
      target: "main",
      isPrerelease: false,
      body: {
        minor: [
          "**release:** set last release ([`08a2eba`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))"
        ],
        patch: [
          "**release:** add exit code in case the pathname is not found ([`cfd9eed`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))"
        ],
        changelog:
          "**Full changelog:** [`@monorepo/a@v1.2.3...@monorepo/a@v1.3.0`](https://github.com/user-id/repo-name/compare/%40monorepo%2Fa%40v1.2.3...%40monorepo%2Fa%40v1.3.0)"
      }
    },
    formattedBody: `###### Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))
`,
    formattedSection: `##### @monorepo/a@v1.3.0

###### Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))
`
  },
  {
    releaseNotes: {
      tagName: "@monorepo/a@v1.3.0",
      target: "main",
      isPrerelease: false,
      body: {
        minor: [
          "**release:** set last release ([`08a2eba`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))"
        ],
        patch: [
          "**release:** add exit code in case the pathname is not found ([`cfd9eed`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))"
        ],
        dependencies: [
          "[@monorepo/c@1.1.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.1.0/packages/c)"
        ],
        changelog:
          "**Full changelog:** [`@monorepo/a@v1.2.3...@monorepo/a@v1.3.0`](https://github.com/user-id/repo-name/compare/%40monorepo%2Fa%40v1.2.3...%40monorepo%2Fa%40v1.3.0)"
      }
    },
    formattedBody: `###### Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

###### Dependencies updates

- [@monorepo/c@1.1.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.1.0/packages/c)
`,
    formattedSection: `##### @monorepo/a@v1.3.0

###### Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

###### Dependencies updates

- [@monorepo/c@1.1.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.1.0/packages/c)
`
  },
  {
    releaseNotes: {
      tagName: "v1.2.4",
      target: "main",
      isPrerelease: false,
      body: {
        patch: [
          "**release:** add exit code in case the pathname is not found ([`cfd9eed`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))"
        ]
      }
    },
    formattedBody: `###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))
`,
    formattedSection: `##### v1.2.4

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))
`
  },
  {
    releaseNotes: {
      tagName: "@monorepo/a@v1.2.4",
      target: "main",
      isPrerelease: false,
      body: {
        patch: [
          "**release:** add exit code in case the pathname is not found ([`cfd9eed`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))"
        ],
        dependencies: [
          "[@monorepo/c@1.0.1](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.1/packages/c)"
        ]
      }
    },
    formattedBody: `###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

###### Dependencies updates

- [@monorepo/c@1.0.1](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.1/packages/c)
`,
    formattedSection: `##### @monorepo/a@v1.2.4

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

###### Dependencies updates

- [@monorepo/c@1.0.1](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.1/packages/c)
`
  },
  {
    releaseNotes: {
      tagName: "@monorepo/a@v1.2.4",
      target: "main",
      isPrerelease: false,
      body: {
        patch: [
          "**release:** add exit code in case the pathname is not found ([`cfd9eed`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))"
        ],
        changelog:
          "**Full changelog:** [`@monorepo/a@v1.2.3...@monorepo/a@v1.2.4`](https://github.com/user-id/repo-name/compare/%40monorepo%2Fa%40v1.2.3...%40monorepo%2Fa%40v1.2.4)"
      }
    },
    formattedBody: `###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))
`,
    formattedSection: `##### @monorepo/a@v1.2.4

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))
`
  },
  {
    releaseNotes: {
      tagName: "@monorepo/a@v1.2.4",
      target: "main",
      isPrerelease: false,
      body: {
        patch: [
          "**release:** add exit code in case the pathname is not found ([`cfd9eed`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))"
        ],
        dependencies: [
          "[@monorepo/c@1.0.1](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.1/packages/c)"
        ],
        changelog:
          "**Full changelog:** [`@monorepo/a@v1.2.3...@monorepo/a@v1.2.4`](https://github.com/user-id/repo-name/compare/%40monorepo%2Fa%40v1.2.3...%40monorepo%2Fa%40v1.2.4)"
      }
    },
    formattedBody: `###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

###### Dependencies updates

- [@monorepo/c@1.0.1](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.1/packages/c)
`,
    formattedSection: `##### @monorepo/a@v1.2.4

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

###### Dependencies updates

- [@monorepo/c@1.0.1](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.1/packages/c)
`
  },
  {
    releaseNotes: {
      tagName: "v1.0.0",
      target: "main",
      isPrerelease: false,
      body: {}
    },
    formattedBody: "",
    formattedSection: ""
  },
  {
    releaseNotes: {
      tagName: "@monorepo/a@v1.0.0",
      target: "main",
      isPrerelease: false,
      body: {
        dependencies: [
          "[@monorepo/c@1.0.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.0/packages/c)"
        ]
      }
    },
    formattedBody: `###### Dependencies updates

- [@monorepo/c@1.0.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.0/packages/c)
`,
    formattedSection: `##### @monorepo/a@v1.0.0

###### Dependencies updates

- [@monorepo/c@1.0.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.0/packages/c)
`
  },
  {
    releaseNotes: {
      tagName: "@monorepo/a@v2.0.0",
      target: "main",
      isPrerelease: false,
      body: {
        changelog:
          "**Full changelog:** [`@monorepo/a@v1.2.3...@monorepo/a@v2.0.0`](https://github.com/user-id/repo-name/compare/%40monorepo%2Fa%40v1.2.3...%40monorepo%2Fa%40v2.0.0)"
      }
    },
    formattedBody: "",
    formattedSection: ""
  },
  {
    releaseNotes: {
      tagName: "@monorepo/a@v2.0.0",
      target: "main",
      isPrerelease: false,
      body: {
        dependencies: [
          "[@monorepo/c@1.0.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.0/packages/c)"
        ],
        changelog:
          "**Full changelog:** [`@monorepo/a@v1.2.3...@monorepo/a@v2.0.0`](https://github.com/user-id/repo-name/compare/%40monorepo%2Fa%40v1.2.3...%40monorepo%2Fa%40v2.0.0)"
      }
    },
    formattedBody: `###### Dependencies updates

- [@monorepo/c@1.0.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.0/packages/c)
`,
    formattedSection: `##### @monorepo/a@v2.0.0

###### Dependencies updates

- [@monorepo/c@1.0.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.0/packages/c)
`
  }
];
