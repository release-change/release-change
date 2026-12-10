export const mockedReleaseNotesBodies = [
  {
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
    },
    formattedBodyForGitHubRelease: `## Major changes

- **node:** drop support for Node 18 ([\`d652880\`](https://github.com/user-id/repo-name/commit/d652880132e1100d4c8cf6a3540019b7b094fcf3))

## Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

## Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))
`,
    formattedBodyForChangelog: `### Major changes

- **node:** drop support for Node 18 ([\`d652880\`](https://github.com/user-id/repo-name/commit/d652880132e1100d4c8cf6a3540019b7b094fcf3))

### Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))
`,
    formattedBodyForPullRequest: `###### Major changes

- **node:** drop support for Node 18 ([\`d652880\`](https://github.com/user-id/repo-name/commit/d652880132e1100d4c8cf6a3540019b7b094fcf3))

###### Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))
`
  },
  {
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
    },
    formattedBodyForGitHubRelease: `## Major changes

- **node:** drop support for Node 18 ([\`d652880\`](https://github.com/user-id/repo-name/commit/d652880132e1100d4c8cf6a3540019b7b094fcf3))

## Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

## Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

## Dependencies updates

- [@monorepo/c@1.0.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.0/packages/c)
`,
    formattedBodyForChangelog: `### Major changes

- **node:** drop support for Node 18 ([\`d652880\`](https://github.com/user-id/repo-name/commit/d652880132e1100d4c8cf6a3540019b7b094fcf3))

### Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

### Dependencies updates

- [@monorepo/c@1.0.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.0/packages/c)
`,
    formattedBodyForPullRequest: `###### Major changes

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
    },
    formattedBodyForGitHubRelease: `## Major changes

- **node:** drop support for Node 18 ([\`d652880\`](https://github.com/user-id/repo-name/commit/d652880132e1100d4c8cf6a3540019b7b094fcf3))

## Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

## Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

---

**Full changelog:** [\`@monorepo/a@v1.2.3...@monorepo/a@v2.0.0\`](https://github.com/user-id/repo-name/compare/%40monorepo%2Fa%40v1.2.3...%40monorepo%2Fa%40v2.0.0)
`,
    formattedBodyForChangelog: `### Major changes

- **node:** drop support for Node 18 ([\`d652880\`](https://github.com/user-id/repo-name/commit/d652880132e1100d4c8cf6a3540019b7b094fcf3))

### Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

---

**Full changelog:** [\`@monorepo/a@v1.2.3...@monorepo/a@v2.0.0\`](https://github.com/user-id/repo-name/compare/%40monorepo%2Fa%40v1.2.3...%40monorepo%2Fa%40v2.0.0)
`,
    formattedBodyForPullRequest: `###### Major changes

- **node:** drop support for Node 18 ([\`d652880\`](https://github.com/user-id/repo-name/commit/d652880132e1100d4c8cf6a3540019b7b094fcf3))

###### Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))
`
  },
  {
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
    },
    formattedBodyForGitHubRelease: `## Major changes

- **node:** drop support for Node 18 ([\`d652880\`](https://github.com/user-id/repo-name/commit/d652880132e1100d4c8cf6a3540019b7b094fcf3))

## Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

## Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

## Dependencies updates

- [@monorepo/c@1.0.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.0/packages/c)

---

**Full changelog:** [\`@monorepo/a@v1.2.3...@monorepo/a@v2.0.0\`](https://github.com/user-id/repo-name/compare/%40monorepo%2Fa%40v1.2.3...%40monorepo%2Fa%40v2.0.0)
`,
    formattedBodyForChangelog: `### Major changes

- **node:** drop support for Node 18 ([\`d652880\`](https://github.com/user-id/repo-name/commit/d652880132e1100d4c8cf6a3540019b7b094fcf3))

### Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

### Dependencies updates

- [@monorepo/c@1.0.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.0/packages/c)

---

**Full changelog:** [\`@monorepo/a@v1.2.3...@monorepo/a@v2.0.0\`](https://github.com/user-id/repo-name/compare/%40monorepo%2Fa%40v1.2.3...%40monorepo%2Fa%40v2.0.0)
`,
    formattedBodyForPullRequest: `###### Major changes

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
    body: {
      minor: [
        "**release:** set last release ([`08a2eba`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))"
      ],
      patch: [
        "**release:** add exit code in case the pathname is not found ([`cfd9eed`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))"
      ]
    },
    formattedBodyForGitHubRelease: `## Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

## Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))
`,
    formattedBodyForChangelog: `### Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))
`,
    formattedBodyForPullRequest: `###### Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))
`
  },
  {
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
    },
    formattedBodyForGitHubRelease: `## Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

## Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

## Dependencies updates

- [@monorepo/c@1.1.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.1.0/packages/c)
`,
    formattedBodyForChangelog: `### Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

### Dependencies updates

- [@monorepo/c@1.1.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.1.0/packages/c)
`,
    formattedBodyForPullRequest: `###### Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

###### Dependencies updates

- [@monorepo/c@1.1.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.1.0/packages/c)
`
  },
  {
    body: {
      minor: [
        "**release:** set last release ([`08a2eba`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))"
      ],
      patch: [
        "**release:** add exit code in case the pathname is not found ([`cfd9eed`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))"
      ],
      changelog:
        "**Full changelog:** [`@monorepo/a@v1.2.3...@monorepo/a@v1.3.0`](https://github.com/user-id/repo-name/compare/%40monorepo%2Fa%40v1.2.3...%40monorepo%2Fa%40v1.3.0)"
    },
    formattedBodyForGitHubRelease: `## Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

## Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

---

**Full changelog:** [\`@monorepo/a@v1.2.3...@monorepo/a@v1.3.0\`](https://github.com/user-id/repo-name/compare/%40monorepo%2Fa%40v1.2.3...%40monorepo%2Fa%40v1.3.0)
`,
    formattedBodyForChangelog: `### Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

---

**Full changelog:** [\`@monorepo/a@v1.2.3...@monorepo/a@v1.3.0\`](https://github.com/user-id/repo-name/compare/%40monorepo%2Fa%40v1.2.3...%40monorepo%2Fa%40v1.3.0)
`,
    formattedBodyForPullRequest: `###### Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))
`
  },
  {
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
    },
    formattedBodyForGitHubRelease: `## Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

## Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

## Dependencies updates

- [@monorepo/c@1.1.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.1.0/packages/c)

---

**Full changelog:** [\`@monorepo/a@v1.2.3...@monorepo/a@v1.3.0\`](https://github.com/user-id/repo-name/compare/%40monorepo%2Fa%40v1.2.3...%40monorepo%2Fa%40v1.3.0)
`,
    formattedBodyForChangelog: `### Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

### Dependencies updates

- [@monorepo/c@1.1.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.1.0/packages/c)

---

**Full changelog:** [\`@monorepo/a@v1.2.3...@monorepo/a@v1.3.0\`](https://github.com/user-id/repo-name/compare/%40monorepo%2Fa%40v1.2.3...%40monorepo%2Fa%40v1.3.0)
`,
    formattedBodyForPullRequest: `###### Minor changes

- **release:** set last release ([\`08a2eba\`](https://github.com/user-id/repo-name/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

###### Dependencies updates

- [@monorepo/c@1.1.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.1.0/packages/c)
`
  },
  {
    body: {
      patch: [
        "**release:** add exit code in case the pathname is not found ([`cfd9eed`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))"
      ]
    },
    formattedBodyForGitHubRelease: `## Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))
`,
    formattedBodyForChangelog: `### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))
`,
    formattedBodyForPullRequest: `###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))
`
  },
  {
    body: {
      patch: [
        "**release:** add exit code in case the pathname is not found ([`cfd9eed`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))"
      ],
      dependencies: [
        "[@monorepo/c@1.0.1](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.1/packages/c)"
      ]
    },
    formattedBodyForGitHubRelease: `## Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

## Dependencies updates

- [@monorepo/c@1.0.1](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.1/packages/c)
`,
    formattedBodyForChangelog: `### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

### Dependencies updates

- [@monorepo/c@1.0.1](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.1/packages/c)
`,
    formattedBodyForPullRequest: `###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

###### Dependencies updates

- [@monorepo/c@1.0.1](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.1/packages/c)
`
  },
  {
    body: {
      patch: [
        "**release:** add exit code in case the pathname is not found ([`cfd9eed`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))"
      ],
      changelog:
        "**Full changelog:** [`@monorepo/a@v1.2.3...@monorepo/a@v1.2.4`](https://github.com/user-id/repo-name/compare/%40monorepo%2Fa%40v1.2.3...%40monorepo%2Fa%40v1.2.4)"
    },
    formattedBodyForGitHubRelease: `## Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

---

**Full changelog:** [\`@monorepo/a@v1.2.3...@monorepo/a@v1.2.4\`](https://github.com/user-id/repo-name/compare/%40monorepo%2Fa%40v1.2.3...%40monorepo%2Fa%40v1.2.4)
`,
    formattedBodyForChangelog: `### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

---

**Full changelog:** [\`@monorepo/a@v1.2.3...@monorepo/a@v1.2.4\`](https://github.com/user-id/repo-name/compare/%40monorepo%2Fa%40v1.2.3...%40monorepo%2Fa%40v1.2.4)
`,
    formattedBodyForPullRequest: `###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))
`
  },
  {
    body: {
      patch: [
        "**release:** add exit code in case the pathname is not found ([`cfd9eed`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))"
      ],
      dependencies: [
        "[@monorepo/c@1.0.1](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.1/packages/c)"
      ],
      changelog:
        "**Full changelog:** [`@monorepo/a@v1.2.3...@monorepo/a@v1.2.4`](https://github.com/user-id/repo-name/compare/%40monorepo%2Fa%40v1.2.3...%40monorepo%2Fa%40v1.2.4)"
    },
    formattedBodyForGitHubRelease: `## Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

## Dependencies updates

- [@monorepo/c@1.0.1](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.1/packages/c)

---

**Full changelog:** [\`@monorepo/a@v1.2.3...@monorepo/a@v1.2.4\`](https://github.com/user-id/repo-name/compare/%40monorepo%2Fa%40v1.2.3...%40monorepo%2Fa%40v1.2.4)
`,
    formattedBodyForChangelog: `### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

### Dependencies updates

- [@monorepo/c@1.0.1](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.1/packages/c)

---

**Full changelog:** [\`@monorepo/a@v1.2.3...@monorepo/a@v1.2.4\`](https://github.com/user-id/repo-name/compare/%40monorepo%2Fa%40v1.2.3...%40monorepo%2Fa%40v1.2.4)
`,
    formattedBodyForPullRequest: `###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

###### Dependencies updates

- [@monorepo/c@1.0.1](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.1/packages/c)
`
  },
  {
    body: {},
    formattedBodyForGitHubRelease: "",
    formattedBodyForChangelog: "",
    formattedBodyForPullRequest: ""
  },
  {
    body: {
      dependencies: [
        "[@monorepo/c@1.0.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.0/packages/c)"
      ]
    },
    formattedBodyForGitHubRelease: `## Dependencies updates

- [@monorepo/c@1.0.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.0/packages/c)
`,
    formattedBodyForChangelog: `### Dependencies updates

- [@monorepo/c@1.0.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.0/packages/c)
`,
    formattedBodyForPullRequest: `###### Dependencies updates

- [@monorepo/c@1.0.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.0/packages/c)
`
  },
  {
    body: {
      changelog:
        "**Full changelog:** [`@monorepo/a@v1.2.3...@monorepo/a@v2.0.0`](https://github.com/user-id/repo-name/compare/%40monorepo%2Fa%40v1.2.3...%40monorepo%2Fa%40v2.0.0)"
    },
    formattedBodyForGitHubRelease: "",
    formattedBodyForChangelog: "",
    formattedBodyForPullRequest: ""
  },
  {
    body: {
      dependencies: [
        "[@monorepo/c@1.0.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.0/packages/c)"
      ],
      changelog:
        "**Full changelog:** [`@monorepo/a@v1.2.3...@monorepo/a@v2.0.0`](https://github.com/user-id/repo-name/compare/%40monorepo%2Fa%40v1.2.3...%40monorepo%2Fa%40v2.0.0)"
    },
    formattedBodyForGitHubRelease: `## Dependencies updates

- [@monorepo/c@1.0.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.0/packages/c)

---

**Full changelog:** [\`@monorepo/a@v1.2.3...@monorepo/a@v2.0.0\`](https://github.com/user-id/repo-name/compare/%40monorepo%2Fa%40v1.2.3...%40monorepo%2Fa%40v2.0.0)
`,
    formattedBodyForChangelog: `### Dependencies updates

- [@monorepo/c@1.0.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.0/packages/c)

---

**Full changelog:** [\`@monorepo/a@v1.2.3...@monorepo/a@v2.0.0\`](https://github.com/user-id/repo-name/compare/%40monorepo%2Fa%40v1.2.3...%40monorepo%2Fa%40v2.0.0)
`,
    formattedBodyForPullRequest: `###### Dependencies updates

- [@monorepo/c@1.0.0](https://github.com/user-id/repo-name/tree/@monorepo/c@v1.0.0/packages/c)
`
  }
];
