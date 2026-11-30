export const mockedPullRequests = [
  {
    isMonorepo: false,
    isAutoMerge: false,
    nextRelease: [],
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
    expectedTitle: "chore: release version package",
    expectedBody: `This release pull request updates the package manifest and changelog files to use the latest versions of the released package mentioned below.

The auto-merge is disabled. Please merge this pull request manually.

#### Releases

- v1.2.3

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
    expectedTitle: "chore: release version package",
    expectedBody: `This release pull request updates the package manifest and changelog files to use the latest versions of the released package mentioned below.

The auto-merge is enabled.

#### Releases

- v1.2.3

---

This PR was generated with [release-change](https://github.com/release-change/release-change). See [documentation](https://github.com/release-change/release-change/blob/main/README.md).
`
  },
  {
    isMonorepo: true,
    isAutoMerge: false,
    nextRelease: [
      {
        name: "",
        pathname: ".",
        gitTag: "v1.2.3",
        version: "1.2.3"
      },
      {
        name: "@monorepo/a",
        pathname: "packages/a",
        gitTag: "@monorepo/a@v1.2.3",
        version: "1.2.3"
      }
    ],
    expectedTitle: "chore: release version packages",
    expectedBody: `This release pull request updates the package manifest and changelog files to use the latest versions of the released packages mentioned below.

The auto-merge is disabled. Please merge this pull request manually.

#### Releases

- v1.2.3
- @monorepo/a@v1.2.3

---

This PR was generated with [release-change](https://github.com/release-change/release-change). See [documentation](https://github.com/release-change/release-change/blob/main/README.md).
`
  },
  {
    isMonorepo: true,
    isAutoMerge: true,
    nextRelease: [
      {
        name: "",
        pathname: ".",
        gitTag: "v1.2.3",
        version: "1.2.3"
      },
      {
        name: "@monorepo/a",
        pathname: "packages/a",
        gitTag: "@monorepo/a@v1.2.3",
        version: "1.2.3"
      }
    ],
    expectedTitle: "chore: release version packages",
    expectedBody: `This release pull request updates the package manifest and changelog files to use the latest versions of the released packages mentioned below.

The auto-merge is enabled.

#### Releases

- v1.2.3
- @monorepo/a@v1.2.3

---

This PR was generated with [release-change](https://github.com/release-change/release-change). See [documentation](https://github.com/release-change/release-change/blob/main/README.md).
`
  }
];
