export const mockedPullRequests = [
  {
    isMonorepo: false,
    isAutoMerge: false,
    nextRelease: [],
    releaseNotesSections: [],
    expectedTitle: "chore: release version package",
    expectedBody: `This is a release pull request.

The auto-merge is disabled. Please merge this pull request manually.

---

This PR was generated with [release-change](https://github.com/release-change/release-change). See [documentation](https://github.com/release-change/release-change/blob/main/README.md).
`
  },
  {
    isMonorepo: false,
    isAutoMerge: true,
    nextRelease: [],
    releaseNotesSections: [],
    expectedTitle: "chore: release version package",
    expectedBody: `This is a release pull request.

The auto-merge is enabled.

---

This PR was generated with [release-change](https://github.com/release-change/release-change). See [documentation](https://github.com/release-change/release-change/blob/main/README.md).
`
  },
  {
    isMonorepo: false,
    isAutoMerge: false,
    nextRelease: [
      {
        name: "",
        pathname: ".",
        gitTag: "v1.2.3",
        version: "1.2.3"
      }
    ],
    releaseNotesSections: [],
    expectedTitle: "chore: release version package",
    expectedBody: `This is a release pull request.

The auto-merge is disabled. Please merge this pull request manually.

---

This PR was generated with [release-change](https://github.com/release-change/release-change). See [documentation](https://github.com/release-change/release-change/blob/main/README.md).
`
  },
  {
    isMonorepo: false,
    isAutoMerge: true,
    nextRelease: [
      {
        name: "",
        pathname: ".",
        gitTag: "v1.2.3",
        version: "1.2.3"
      }
    ],
    releaseNotesSections: [],
    expectedTitle: "chore: release version package",
    expectedBody: `This is a release pull request.

The auto-merge is enabled.

---

This PR was generated with [release-change](https://github.com/release-change/release-change). See [documentation](https://github.com/release-change/release-change/blob/main/README.md).
`
  },
  {
    isMonorepo: false,
    isAutoMerge: false,
    nextRelease: [
      {
        name: "",
        pathname: ".",
        gitTag: "v1.2.3",
        version: "1.2.3"
      }
    ],
    releaseNotesSections: [
      `##### v1.2.3

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))
`
    ],
    expectedTitle: "chore: release version package",
    expectedBody: `This release pull request updates the package manifest and changelog files to use the latest versions of the released package mentioned below.

The auto-merge is disabled. Please merge this pull request manually.

#### Releases

##### v1.2.3

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

---

This PR was generated with [release-change](https://github.com/release-change/release-change). See [documentation](https://github.com/release-change/release-change/blob/main/README.md).
`
  },
  {
    isMonorepo: false,
    isAutoMerge: true,
    nextRelease: [
      {
        name: "",
        pathname: ".",
        gitTag: "v1.2.3",
        version: "1.2.3"
      }
    ],
    releaseNotesSections: [
      `##### v1.2.3

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))
`
    ],
    expectedTitle: "chore: release version package",
    expectedBody: `This release pull request updates the package manifest and changelog files to use the latest versions of the released package mentioned below.

The auto-merge is enabled.

#### Releases

##### v1.2.3

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

---

This PR was generated with [release-change](https://github.com/release-change/release-change). See [documentation](https://github.com/release-change/release-change/blob/main/README.md).
`
  },
  {
    isMonorepo: true,
    isAutoMerge: false,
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
    ],
    releaseNotesSections: [],
    expectedTitle: "chore: release version packages",
    expectedBody: `This is a release pull request.

The auto-merge is disabled. Please merge this pull request manually.

---

This PR was generated with [release-change](https://github.com/release-change/release-change). See [documentation](https://github.com/release-change/release-change/blob/main/README.md).
`
  },
  {
    isMonorepo: true,
    isAutoMerge: true,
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
    ],
    releaseNotesSections: [],
    expectedTitle: "chore: release version packages",
    expectedBody: `This is a release pull request.

The auto-merge is enabled.

---

This PR was generated with [release-change](https://github.com/release-change/release-change). See [documentation](https://github.com/release-change/release-change/blob/main/README.md).
`
  },
  {
    isMonorepo: true,
    isAutoMerge: false,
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
    ],
    releaseNotesSections: [
      `##### @monorepo/a@v1.2.3

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))
`,
      `##### v1.2.3

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))
`
    ],
    expectedTitle: "chore: release version packages",
    expectedBody: `This release pull request updates the package manifest and changelog files to use the latest versions of the released packages mentioned below.

The auto-merge is disabled. Please merge this pull request manually.

#### Releases

##### @monorepo/a@v1.2.3

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

##### v1.2.3

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

---

This PR was generated with [release-change](https://github.com/release-change/release-change). See [documentation](https://github.com/release-change/release-change/blob/main/README.md).
`
  },
  {
    isMonorepo: true,
    isAutoMerge: true,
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
    ],
    releaseNotesSections: [
      `##### @monorepo/a@v1.2.3

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))
`,
      `##### v1.2.3

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))
`
    ],
    expectedTitle: "chore: release version packages",
    expectedBody: `This release pull request updates the package manifest and changelog files to use the latest versions of the released packages mentioned below.

The auto-merge is enabled.

#### Releases

##### @monorepo/a@v1.2.3

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

##### v1.2.3

###### Patch changes

- **release:** add exit code in case the pathname is not found ([\`cfd9eed\`](https://github.com/user-id/repo-name/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))

---

This PR was generated with [release-change](https://github.com/release-change/release-change). See [documentation](https://github.com/release-change/release-change/blob/main/README.md).
`
  }
];
