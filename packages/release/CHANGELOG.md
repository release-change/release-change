# @release-change/release

## 0.9.2

### Dependencies updates

- [@release-change/config@0.5.5](https://github.com/release-change/release-change/tree/@release-change/config@0.5.5/packages/config)
- [@release-change/commit-analyser@0.5.6](https://github.com/release-change/release-change/tree/@release-change/commit-analyser@0.5.6/packages/commit-analyser)
- [@release-change/get-packages@0.5.6](https://github.com/release-change/release-change/tree/@release-change/get-packages@0.5.6/packages/get-packages)
- [@release-change/git@0.7.4](https://github.com/release-change/release-change/tree/@release-change/git@0.7.4/packages/git)
- [@release-change/github@0.8.2](https://github.com/release-change/release-change/tree/@release-change/github@0.8.2/packages/github)
- [@release-change/logger@0.5.4](https://github.com/release-change/release-change/tree/@release-change/logger@0.5.4/packages/logger)
- [@release-change/npm@0.5.6](https://github.com/release-change/release-change/tree/@release-change/npm@0.5.6/packages/npm)
- [@release-change/release-notes-generator@0.8.2](https://github.com/release-change/release-change/tree/@release-change/release-notes-generator@0.8.2/packages/release-notes-generator)
- [@release-change/shared@0.5.4](https://github.com/release-change/release-change/tree/@release-change/shared@0.5.4/packages/shared)

---

**Full changelog:** [`@release-change/release@0.9.1...@release-change/release@0.9.2`](https://github.com/release-change/release-change/compare/@release-change/release@0.9.1...@release-change/release@0.9.2)

## 0.9.1

### Patch changes

- **git:** sort Git tags in lexicographical order and sort their versions using `@release-change/semver` ([`2b0f305`](https://github.com/release-change/release-change/commit/2b0f3058940d4587ba06420457859799b4e2c89b))
- **git:** create Git tags without `v` for scoped packages in monorepo ([`ac553bd`](https://github.com/release-change/release-change/commit/ac553bd208bfb20a7a6f2967c02f07d4c248a6c8))
- **release:** rollback when lock file updates fail ([`81c06d6`](https://github.com/release-change/release-change/commit/81c06d6fc161b60daef2e53b5f2f10b22c583474))
- **release:** check command result when updating lock file ([`6b27163`](https://github.com/release-change/release-change/commit/6b2716397a0f010f7f8fcda98f5358fe895b9c04))

### Dependencies updates

- [@release-change/config@0.5.4](https://github.com/release-change/release-change/tree/@release-change/config@0.5.4/packages/config)
- [@release-change/commit-analyser@0.5.5](https://github.com/release-change/release-change/tree/@release-change/commit-analyser@0.5.5/packages/commit-analyser)
- [@release-change/get-packages@0.5.5](https://github.com/release-change/release-change/tree/@release-change/get-packages@0.5.5/packages/get-packages)
- [@release-change/git@0.7.3](https://github.com/release-change/release-change/tree/@release-change/git@0.7.3/packages/git)
- [@release-change/github@0.8.1](https://github.com/release-change/release-change/tree/@release-change/github@0.8.1/packages/github)
- [@release-change/logger@0.5.3](https://github.com/release-change/release-change/tree/@release-change/logger@0.5.3/packages/logger)
- [@release-change/npm@0.5.5](https://github.com/release-change/release-change/tree/@release-change/npm@0.5.5/packages/npm)
- [@release-change/release-notes-generator@0.8.1](https://github.com/release-change/release-change/tree/@release-change/release-notes-generator@0.8.1/packages/release-notes-generator)
- [@release-change/shared@0.5.3](https://github.com/release-change/release-change/tree/@release-change/shared@0.5.3/packages/shared)

---

**Full changelog:** [`@release-change/release@v0.9.0...@release-change/release@0.9.1`](https://github.com/release-change/release-change/compare/@release-change/release@v0.9.0...@release-change/release@0.9.1)

## 0.9.0

### Minor changes

- **release-notes-generator:** add release notes to release pull requests (#873) ([`f1e6fcc`](https://github.com/release-change/release-change/commit/f1e6fcc32dcc32c8f44ab5ae1d84eda3393040a3))

### Dependencies updates

- [@release-change/github@0.8.0](https://github.com/release-change/release-change/tree/@release-change/github@v0.8.0/packages/github)
- [@release-change/release-notes-generator@0.8.0](https://github.com/release-change/release-change/tree/@release-change/release-notes-generator@v0.8.0/packages/release-notes-generator)

---

**Full changelog:** [`@release-change/release@v0.8.2...@release-change/release@v0.9.0`](https://github.com/release-change/release-change/compare/@release-change/release@v0.8.2...@release-change/release@v0.9.0)

## 0.8.2

### Dependencies updates

- [@release-change/config@0.5.3](https://github.com/release-change/release-change/tree/@release-change/config@v0.5.3/packages/config)
- [@release-change/commit-analyser@0.5.4](https://github.com/release-change/release-change/tree/@release-change/commit-analyser@v0.5.4/packages/commit-analyser)
- [@release-change/get-packages@0.5.4](https://github.com/release-change/release-change/tree/@release-change/get-packages@v0.5.4/packages/get-packages)
- [@release-change/git@0.7.2](https://github.com/release-change/release-change/tree/@release-change/git@v0.7.2/packages/git)
- [@release-change/github@0.7.2](https://github.com/release-change/release-change/tree/@release-change/github@v0.7.2/packages/github)
- [@release-change/logger@0.5.2](https://github.com/release-change/release-change/tree/@release-change/logger@v0.5.2/packages/logger)
- [@release-change/npm@0.5.4](https://github.com/release-change/release-change/tree/@release-change/npm@v0.5.4/packages/npm)
- [@release-change/release-notes-generator@0.7.2](https://github.com/release-change/release-change/tree/@release-change/release-notes-generator@v0.7.2/packages/release-notes-generator)
- [@release-change/shared@0.5.2](https://github.com/release-change/release-change/tree/@release-change/shared@v0.5.2/packages/shared)

---

**Full changelog:** [`@release-change/release@v0.8.1...@release-change/release@v0.8.2`](https://github.com/release-change/release-change/compare/@release-change/release@v0.8.1...@release-change/release@v0.8.2)

## 0.8.1

### Patch changes

- **git:** check that branch and Git tag exist before removing on remote repository (#863) ([`4b8ee9b`](https://github.com/release-change/release-change/commit/4b8ee9b5d0e219cb988c955d42c5afba827183bb))

### Dependencies updates

- [@release-change/git@0.7.1](https://github.com/release-change/release-change/tree/@release-change/git@v0.7.1/packages/git)
- [@release-change/github@0.7.1](https://github.com/release-change/release-change/tree/@release-change/github@v0.7.1/packages/github)
- [@release-change/release-notes-generator@0.7.1](https://github.com/release-change/release-change/tree/@release-change/release-notes-generator@v0.7.1/packages/release-notes-generator)

---

**Full changelog:** [`@release-change/release@v0.8.0...@release-change/release@v0.8.1`](https://github.com/release-change/release-change/compare/@release-change/release@v0.8.0...@release-change/release@v0.8.1)

## 0.8.0

### Minor changes

- **github:** use GitHub user as committer ([`23bc997`](https://github.com/release-change/release-change/commit/23bc997fc337db8aacc4e60706ccc42da995ccd2))

### Dependencies updates

- [@release-change/git@0.7.0](https://github.com/release-change/release-change/tree/@release-change/git@v0.7.0/packages/git)
- [@release-change/github@0.7.0](https://github.com/release-change/release-change/tree/@release-change/github@v0.7.0/packages/github)
- [@release-change/release-notes-generator@0.7.0](https://github.com/release-change/release-change/tree/@release-change/release-notes-generator@v0.7.0/packages/release-notes-generator)

---

**Full changelog:** [`@release-change/release@v0.7.3...@release-change/release@v0.8.0`](https://github.com/release-change/release-change/compare/@release-change/release@v0.7.3...@release-change/release@v0.8.0)

## 0.7.3

### Dependencies updates

- [@release-change/config@0.5.2](https://github.com/release-change/release-change/tree/@release-change/config@v0.5.2/packages/config)
- [@release-change/commit-analyser@0.5.3](https://github.com/release-change/release-change/tree/@release-change/commit-analyser@v0.5.3/packages/commit-analyser)
- [@release-change/get-packages@0.5.3](https://github.com/release-change/release-change/tree/@release-change/get-packages@v0.5.3/packages/get-packages)
- [@release-change/git@0.6.3](https://github.com/release-change/release-change/tree/@release-change/git@v0.6.3/packages/git)
- [@release-change/github@0.6.3](https://github.com/release-change/release-change/tree/@release-change/github@v0.6.3/packages/github)
- [@release-change/npm@0.5.3](https://github.com/release-change/release-change/tree/@release-change/npm@v0.5.3/packages/npm)
- [@release-change/release-notes-generator@0.6.3](https://github.com/release-change/release-change/tree/@release-change/release-notes-generator@v0.6.3/packages/release-notes-generator)

---

**Full changelog:** [`@release-change/release@v0.7.2...@release-change/release@v0.7.3`](https://github.com/release-change/release-change/compare/@release-change/release@v0.7.2...@release-change/release@v0.7.3)

## 0.7.2

### Dependencies updates

- [@release-change/commit-analyser@0.5.2](https://github.com/release-change/release-change/tree/@release-change/commit-analyser@v0.5.2/packages/commit-analyser)
- [@release-change/get-packages@0.5.2](https://github.com/release-change/release-change/tree/@release-change/get-packages@v0.5.2/packages/get-packages)
- [@release-change/git@0.6.2](https://github.com/release-change/release-change/tree/@release-change/git@v0.6.2/packages/git)
- [@release-change/github@0.6.2](https://github.com/release-change/release-change/tree/@release-change/github@v0.6.2/packages/github)
- [@release-change/npm@0.5.2](https://github.com/release-change/release-change/tree/@release-change/npm@v0.5.2/packages/npm)
- [@release-change/release-notes-generator@0.6.2](https://github.com/release-change/release-change/tree/@release-change/release-notes-generator@v0.6.2/packages/release-notes-generator)
- [@release-change/semver@0.3.2](https://github.com/release-change/release-change/tree/@release-change/semver@v0.3.2/packages/semver)

---

**Full changelog:** [`@release-change/release@v0.7.1...@release-change/release@v0.7.2`](https://github.com/release-change/release-change/compare/@release-change/release@v0.7.1...@release-change/release@v0.7.2)

## 0.7.1

### Patch changes

- support Yarn from 4.10.3 ([`e3da27a`](https://github.com/release-change/release-change/commit/e3da27ac62f7708dbdea061d971a01c1d5d91716))

### Dependencies updates

- [@release-change/config@0.5.1](https://github.com/release-change/release-change/tree/@release-change/config@v0.5.1/packages/config)
- [@release-change/commit-analyser@0.5.1](https://github.com/release-change/release-change/tree/@release-change/commit-analyser@v0.5.1/packages/commit-analyser)
- [@release-change/get-packages@0.5.1](https://github.com/release-change/release-change/tree/@release-change/get-packages@v0.5.1/packages/get-packages)
- [@release-change/git@0.6.1](https://github.com/release-change/release-change/tree/@release-change/git@v0.6.1/packages/git)
- [@release-change/github@0.6.1](https://github.com/release-change/release-change/tree/@release-change/github@v0.6.1/packages/github)
- [@release-change/logger@0.5.1](https://github.com/release-change/release-change/tree/@release-change/logger@v0.5.1/packages/logger)
- [@release-change/npm@0.5.1](https://github.com/release-change/release-change/tree/@release-change/npm@v0.5.1/packages/npm)
- [@release-change/release-notes-generator@0.6.1](https://github.com/release-change/release-change/tree/@release-change/release-notes-generator@v0.6.1/packages/release-notes-generator)
- [@release-change/semver@0.3.1](https://github.com/release-change/release-change/tree/@release-change/semver@v0.3.1/packages/semver)
- [@release-change/shared@0.5.1](https://github.com/release-change/release-change/tree/@release-change/shared@v0.5.1/packages/shared)

---

**Full changelog:** [`@release-change/release@v0.7.0...@release-change/release@v0.7.1`](https://github.com/release-change/release-change/compare/@release-change/release@v0.7.0...@release-change/release@v0.7.1)

## 0.7.0

### Minor changes

- **node:** add support for Node 26 (#818) ([`30f4554`](https://github.com/release-change/release-change/commit/30f45544ee613f4fee866c43ce00a00414bbc99a))

### Dependencies updates

- [@release-change/config@0.5.0](https://github.com/release-change/release-change/tree/@release-change/config@v0.5.0/packages/config)
- [@release-change/commit-analyser@0.5.0](https://github.com/release-change/release-change/tree/@release-change/commit-analyser@v0.5.0/packages/commit-analyser)
- [@release-change/get-packages@0.5.0](https://github.com/release-change/release-change/tree/@release-change/get-packages@v0.5.0/packages/get-packages)
- [@release-change/git@0.6.0](https://github.com/release-change/release-change/tree/@release-change/git@v0.6.0/packages/git)
- [@release-change/github@0.6.0](https://github.com/release-change/release-change/tree/@release-change/github@v0.6.0/packages/github)
- [@release-change/logger@0.5.0](https://github.com/release-change/release-change/tree/@release-change/logger@v0.5.0/packages/logger)
- [@release-change/npm@0.5.0](https://github.com/release-change/release-change/tree/@release-change/npm@v0.5.0/packages/npm)
- [@release-change/release-notes-generator@0.6.0](https://github.com/release-change/release-change/tree/@release-change/release-notes-generator@v0.6.0/packages/release-notes-generator)
- [@release-change/semver@0.3.0](https://github.com/release-change/release-change/tree/@release-change/semver@v0.3.0/packages/semver)
- [@release-change/shared@0.5.0](https://github.com/release-change/release-change/tree/@release-change/shared@v0.5.0/packages/shared)

---

**Full changelog:** [`@release-change/release@v0.6.5...@release-change/release@v0.7.0`](https://github.com/release-change/release-change/compare/@release-change/release@v0.6.5...@release-change/release@v0.7.0)

## 0.6.5

### Patch changes

- **release:** use `*` instead of `workspace:*` when package manager is npm ([`34bc34e`](https://github.com/release-change/release-change/commit/34bc34eb52cce99cc92e8fa524a8ba61aa26053a))

---

**Full changelog:** [`@release-change/release@v0.6.4...@release-change/release@v0.6.5`](https://github.com/release-change/release-change/compare/@release-change/release@v0.6.4...@release-change/release@v0.6.5)

## 0.6.4

### Patch changes

- **release:** use `--ignore-scripts` option when updating lock file with npm (#808) ([`271a165`](https://github.com/release-change/release-change/commit/271a16590ffbef3fa99411e6647a157e856fb75a))

---

**Full changelog:** [`@release-change/release@v0.6.3...@release-change/release@v0.6.4`](https://github.com/release-change/release-change/compare/@release-change/release@v0.6.3...@release-change/release@v0.6.4)

## 0.6.3

### Dependencies updates

- [@release-change/commit-analyser@0.4.1](https://github.com/release-change/release-change/tree/@release-change/commit-analyser@v0.4.1/packages/commit-analyser)
- [@release-change/git@0.5.1](https://github.com/release-change/release-change/tree/@release-change/git@v0.5.1/packages/git)
- [@release-change/github@0.5.2](https://github.com/release-change/release-change/tree/@release-change/github@v0.5.2/packages/github)
- [@release-change/release-notes-generator@0.5.3](https://github.com/release-change/release-change/tree/@release-change/release-notes-generator@v0.5.3/packages/release-notes-generator)

---

**Full changelog:** [`@release-change/release@v0.6.2...@release-change/release@v0.6.3`](https://github.com/release-change/release-change/compare/@release-change/release@v0.6.2...@release-change/release@v0.6.3)

## 0.6.2

### Dependencies updates

- [@release-change/github@0.5.1](https://github.com/release-change/release-change/tree/@release-change/github@v0.5.1/packages/github)
- [@release-change/release-notes-generator@0.5.2](https://github.com/release-change/release-change/tree/@release-change/release-notes-generator@v0.5.2/packages/release-notes-generator)

---

**Full changelog:** [`@release-change/release@v0.6.1...@release-change/release@v0.6.2`](https://github.com/release-change/release-change/compare/@release-change/release@v0.6.1...@release-change/release@v0.6.2)

## 0.6.1

### Patch changes

- **release-notes-generator:** set links to dependencies versions listed in dependencies updates (#788) ([`dffa8e1`](https://github.com/release-change/release-change/commit/dffa8e1ac68a3449c6c500b2cd1768c7a8774319))

### Dependencies updates

- [@release-change/release-notes-generator@0.5.1](https://github.com/release-change/release-change/tree/@release-change/release-notes-generator@v0.5.1/packages/release-notes-generator)

---

**Full changelog:** [`@release-change/release@v0.6.0...@release-change/release@v0.6.1`](https://github.com/release-change/release-change/compare/@release-change/release@v0.6.0...@release-change/release@v0.6.1)

## 0.6.0

### Minor changes

- add support for Yarn ([`ecc8232`](https://github.com/release-change/release-change/commit/ecc82324fb0d0d0d737b7031a6cad1540273f363))

### Patch changes

- use current working directory to run package managers commands ([`c4dbac2`](https://github.com/release-change/release-change/commit/c4dbac2902e24f1adb59b2fcf66afb38a70f12c8))

### Dependencies updates

- @release-change/config@0.4.0
- @release-change/commit-analyser@0.4.0
- @release-change/get-packages@0.4.0
- @release-change/git@0.5.0
- @release-change/github@0.5.0
- @release-change/logger@0.4.0
- @release-change/npm@0.4.0
- @release-change/release-notes-generator@0.5.0
- @release-change/semver@0.2.0
- @release-change/shared@0.4.0

---

**Full changelog:** [`@release-change/release@v0.5.2...@release-change/release@v0.6.0`](https://github.com/release-change/release-change/compare/@release-change/release@v0.5.2...@release-change/release@v0.6.0)

## 0.5.2

### Dependencies updates

- @release-change/commit-analyser@0.3.2
- @release-change/get-packages@0.3.2
- @release-change/git@0.4.2
- @release-change/github@0.4.2
- @release-change/npm@0.3.2
- @release-change/release-notes-generator@0.4.2

---

**Full changelog:** [`@release-change/release@v0.5.1...@release-change/release@v0.5.2`](https://github.com/release-change/release-change/compare/@release-change/release@v0.5.1...@release-change/release@v0.5.2)

## 0.5.1

### Dependencies updates

- @release-change/commit-analyser@0.3.1
- @release-change/get-packages@0.3.1
- @release-change/git@0.4.1
- @release-change/github@0.4.1
- @release-change/npm@0.3.1
- @release-change/release-notes-generator@0.4.1

---

**Full changelog:** [`@release-change/release@v0.5.0...@release-change/release@v0.5.1`](https://github.com/release-change/release-change/compare/@release-change/release@v0.5.0...@release-change/release@v0.5.1)

## 0.5.0

### Minor changes

- **ci:** use the right committer name and e-mail ([`1e2ce2d`](https://github.com/release-change/release-change/commit/1e2ce2db23158008530a3b3b45e27744ba77fffb))
- **ci:** add app tool detection to context ([`0031188`](https://github.com/release-change/release-change/commit/0031188d9947b33fa224a2b87739f5ca02f4b35f))

### Dependencies updates

- @release-change/config@0.3.0
- @release-change/commit-analyser@0.3.0
- @release-change/get-packages@0.3.0
- @release-change/git@0.4.0
- @release-change/github@0.4.0
- @release-change/logger@0.3.0
- @release-change/npm@0.3.0
- @release-change/release-notes-generator@0.4.0
- @release-change/shared@0.3.0

---

**Full changelog:** [`@release-change/release@v0.4.4...@release-change/release@v0.5.0`](https://github.com/release-change/release-change/compare/@release-change/release@v0.4.4...@release-change/release@v0.5.0)

## 0.4.4

### Dependencies updates

- @release-change/config@0.2.1
- @release-change/commit-analyser@0.2.2
- @release-change/get-packages@0.2.2
- @release-change/git@0.3.2
- @release-change/github@0.3.4
- @release-change/npm@0.2.2
- @release-change/release-notes-generator@0.3.4

---

**Full changelog:** [`@release-change/release@v0.4.3...@release-change/release@v0.4.4`](https://github.com/release-change/release-change/compare/@release-change/release@v0.4.3...@release-change/release@v0.4.4)

## 0.4.3

### Dependencies updates

- @release-change/github@0.3.3
- @release-change/release-notes-generator@0.3.3

---

**Full changelog:** [`@release-change/release@v0.4.2...@release-change/release@v0.4.3`](https://github.com/release-change/release-change/compare/@release-change/release@v0.4.2...@release-change/release@v0.4.3)

## 0.4.2

### Dependencies updates

- @release-change/github@0.3.2
- @release-change/release-notes-generator@0.3.2

---

**Full changelog:** [`@release-change/release@v0.4.1...@release-change/release@v0.4.2`](https://github.com/release-change/release-change/compare/@release-change/release@v0.4.1...@release-change/release@v0.4.2)

## 0.4.1

### Patch changes

- **github:** do not skip CI on release pull requests ([`eea0cb4`](https://github.com/release-change/release-change/commit/eea0cb4a915c8dc0b1c598111c42e918c9c8655f))

### Dependencies updates

- @release-change/github@0.3.1
- @release-change/release-notes-generator@0.3.1

---

**Full changelog:** [`@release-change/release@v0.4.0...@release-change/release@v0.4.1`](https://github.com/release-change/release-change/compare/@release-change/release@v0.4.0...@release-change/release@v0.4.1)

## 0.4.0

### Minor changes

- **github:** enable auto-merge for release pull requests ([`273b6d8`](https://github.com/release-change/release-change/commit/273b6d88591bd4078cddc7639759aa863bc7abd0))

### Patch changes

- **github:** define commit explicitly when enabling auto-merge with merge or squash method ([`9e7f573`](https://github.com/release-change/release-change/commit/9e7f573aa55db23c919d83ed5ed8d7f542a9c462))

### Dependencies updates

- @release-change/github@0.3.0
- @release-change/release-notes-generator@0.3.0

---

**Full changelog:** [`@release-change/release@v0.3.1...@release-change/release@v0.4.0`](https://github.com/release-change/release-change/compare/@release-change/release@v0.3.1...@release-change/release@v0.4.0)

## 0.3.1

### Dependencies updates

- @release-change/commit-analyser@0.2.1
- @release-change/get-packages@0.2.1
- @release-change/git@0.3.1
- @release-change/github@0.2.1
- @release-change/npm@0.2.1
- @release-change/release-notes-generator@0.2.1

---

**Full changelog:** [`@release-change/release@v0.3.0...@release-change/release@v0.3.1`](https://github.com/release-change/release-change/compare/@release-change/release@v0.3.0...@release-change/release@v0.3.1)

## 0.3.0

### Minor changes

- use new GitHub API version ([`183fa7c`](https://github.com/release-change/release-change/commit/183fa7c5c9f79d8f412ddacd8a9d62c45db74123))

### Dependencies updates

- @release-change/config@0.2.0
- @release-change/commit-analyser@0.2.0
- @release-change/get-packages@0.2.0
- @release-change/git@0.3.0
- @release-change/github@0.2.0
- @release-change/logger@0.2.0
- @release-change/npm@0.2.0
- @release-change/release-notes-generator@0.2.0
- @release-change/shared@0.2.0

---

**Full changelog:** [`@release-change/release@v0.2.1...@release-change/release@v0.3.0`](https://github.com/release-change/release-change/compare/@release-change/release@v0.2.1...@release-change/release@v0.3.0)

## 0.2.1

### Patch changes

- **shared:** return both stdout and stderr when a command results in a non-zero status ([`943fcee`](https://github.com/release-change/release-change/commit/943fcee4a17cdbf2e59736a32328967b742d9362))

### Dependencies updates

- @release-change/config@0.1.3
- @release-change/commit-analyser@0.1.4
- @release-change/get-packages@0.1.3
- @release-change/git@0.2.1
- @release-change/github@0.1.5
- @release-change/logger@0.1.3
- @release-change/npm@0.1.3
- @release-change/release-notes-generator@0.1.6
- @release-change/shared@0.1.3

---

**Full changelog:** [`@release-change/release@v0.2.0...@release-change/release@v0.2.1`](https://github.com/release-change/release-change/compare/@release-change/release@v0.2.0...@release-change/release@v0.2.1)

## 0.2.0

### Minor changes

- **release:** delete release branch when release fails and needs rollback ([`40820d5`](https://github.com/release-change/release-change/commit/40820d56aeb7359e2e32c98f5754381e14fe8f72))

### Patch changes

- **release:** create the pull request after release notes ([`a6b66b1`](https://github.com/release-change/release-change/commit/a6b66b16b313f009121048dab3198ae385a5ecb9))
- **release:** fix `git push` command condition ([`bad4da7`](https://github.com/release-change/release-change/commit/bad4da78b2af9fcb549821763428eb903c5726fd))
- **release:** rollback commits and remove Git tags when release notes creation fails ([`eb2a507`](https://github.com/release-change/release-change/commit/eb2a50745ddbd0241558a1beef9123cc516f9748))

### Dependencies updates

- @release-change/git@0.2.0
- @release-change/release-notes-generator@0.1.5

---

**Full changelog:** [`@release-change/release@v0.1.5...@release-change/release@v0.2.0`](https://github.com/release-change/release-change/compare/@release-change/release@v0.1.5...@release-change/release@v0.2.0)

## 0.1.5

### Dependencies updates

- @release-change/github@0.1.4
- @release-change/release-notes-generator@0.1.4

---

**Full changelog:** [`@release-change/release@v0.1.4...@release-change/release@v0.1.5`](https://github.com/release-change/release-change/compare/@release-change/release@v0.1.4...@release-change/release@v0.1.5)

## 0.1.4

### Dependencies updates

- @release-change/commit-analyser@0.1.3
- @release-change/git@0.1.4
- @release-change/github@0.1.3
- @release-change/release-notes-generator@0.1.3

---

**Full changelog:** [`@release-change/release@v0.1.3...@release-change/release@v0.1.4`](https://github.com/release-change/release-change/compare/@release-change/release@v0.1.3...@release-change/release@v0.1.4)

## 0.1.3

### Dependencies updates

- @release-change/config@0.1.2
- @release-change/commit-analyser@0.1.2
- @release-change/get-packages@0.1.2
- @release-change/git@0.1.3
- @release-change/github@0.1.2
- @release-change/logger@0.1.2
- @release-change/npm@0.1.2
- @release-change/release-notes-generator@0.1.2
- @release-change/shared@0.1.2

---

**Full changelog:** [`@release-change/release@v0.1.2...@release-change/release@v0.1.3`](https://github.com/release-change/release-change/compare/@release-change/release@v0.1.2...@release-change/release@v0.1.3)

## 0.1.2

### Dependencies updates

- @release-change/git@0.1.2

---

**Full changelog:** [`@release-change/release-notes-generator@v0.1.1...@release-change/release@v0.1.2`](https://github.com/release-change/release-change/compare/@release-change/release-notes-generator@v0.1.1...@release-change/release@v0.1.2)

## 0.1.1

### Dependencies updates

- @release-change/config@0.1.1
- @release-change/commit-analyser@0.1.1
- @release-change/get-packages@0.1.1
- @release-change/git@0.1.1
- @release-change/github@0.1.1
- @release-change/logger@0.1.1
- @release-change/npm@0.1.1
- @release-change/release-notes-generator@0.1.1
- @release-change/shared@0.1.1

---

**Full changelog:** [`@release-change/release-notes-generator@v0.1.0...@release-change/release@v0.1.1`](https://github.com/release-change/release-change/compare/@release-change/release-notes-generator@v0.1.0...@release-change/release@v0.1.1)

## 0.1.0

### Minor changes

- **release:** enable running commands to release next release ([`74c0a6b`](https://github.com/release-change/release-change/commit/74c0a6baaa98ea7989a2f6111a28c3a76cb20f88))
- **github:** enhance the way errors are displayed in fail comments ([`8cfd976`](https://github.com/release-change/release-change/commit/8cfd9767a47588c519492132486008ee8b7cdac8))
- **github:** collect errors thrown and display them in fail comments ([`4fbb306`](https://github.com/release-change/release-change/commit/4fbb30649bbf6427902e319c71f06abe43503eb6))
- **git:** remove Git tags remotely when the release fails ([`25523bd`](https://github.com/release-change/release-change/commit/25523bdfa95ddcae8fe7fea8fa901a9acb5440e9))
- **github:** log response headers for debugging purposes ([`5fc788e`](https://github.com/release-change/release-change/commit/5fc788e6dc76262180999249ed630b491d5ed3a2))
- **github:** prepare success comment posting ([`5e222e5`](https://github.com/release-change/release-change/commit/5e222e5853cd634a9b449c2cdf4fe5d9c50dfa22))
- **shared:** make `releaseInfos` property mandatory in context object ([`a27c22b`](https://github.com/release-change/release-change/commit/a27c22b58ae588ceb02875c01911b92c9cba16aa))
- **git:** prepare Git tag removal ([`0b69ecc`](https://github.com/release-change/release-change/commit/0b69ecc8d4c18a22a21cde095824fcd202e04161))
- **git:** prepare commit cancellation since ref ([`f8a8139`](https://github.com/release-change/release-change/commit/f8a8139419fa6e05aeec699cb563fc85900e2c04))
- **logger:** set scope for logger out of debug mode ([`45760a9`](https://github.com/release-change/release-change/commit/45760a991812e502b55e9c98b3f35ca01b94df30))
- **release:** add changelog file to committed updated files ([`8ff9c75`](https://github.com/release-change/release-change/commit/8ff9c75ae2bccd540ed63a706851a0819132affb))
- **release-notes-generator:** prepare changelog file creation and update ([`521d199`](https://github.com/release-change/release-change/commit/521d199de35957f86730af939ddc0be7917fa89a))
- **release-notes-generator:** add formatting for changelog file ([`f5b8fa5`](https://github.com/release-change/release-change/commit/f5b8fa59eb68bd21e435fd81788ae27d366a329c))
- **release-notes-generator:** add functions to format release notes in Markdown from object ([`eae1509`](https://github.com/release-change/release-change/commit/eae1509ee7714268adfcc7308e7722e1336e8b79))
- **release-notes-generator:** include internal dependencies updates in prepared release notes ([`0e09a7f`](https://github.com/release-change/release-change/commit/0e09a7f9a5d3423fa048d704a662405c66aa013c))
- **release:** update package internal dependencies versions in package manifest ([`cffdc0d`](https://github.com/release-change/release-change/commit/cffdc0deed2781030f6c1d22a6b11373c1b40e8b))
- **git:** pass `cwd` option when running `git` commands ([`efb6069`](https://github.com/release-change/release-change/commit/efb6069fcc9ffb8310d5b40e5dce82be0c24b736))
- **npm:** prepare package publishing and publish only after push step ([`2884d45`](https://github.com/release-change/release-change/commit/2884d45c3a7444d6f9f527c89c446bea4ffc5c55))
- **npm:** prepare publication to NPM registry ([`9b36f14`](https://github.com/release-change/release-change/commit/9b36f142a08c88dc329e9c625e19793dc69d1fad))
- **release-notes-generator:** prepare release notes creation ([`4a341d4`](https://github.com/release-change/release-change/commit/4a341d469b81290386586424c16efbd64cda826e))
- **git:** export `push` ([`d0eb39d`](https://github.com/release-change/release-change/commit/d0eb39daaaaa94cbc34b46f83358912e0e4b3246))
- **release-notes-generator:** prepare release notes for each package ([`dd75434`](https://github.com/release-change/release-change/commit/dd7543472266c7f6db311ae067b8d179f1fb622b))
- **release:** include package path in last and next releases ([`e1efad2`](https://github.com/release-change/release-change/commit/e1efad28960ff38b81c765e7e14f5aefd690ad83))
- **git:** prepare Git tag creation ([`268dbf3`](https://github.com/release-change/release-change/commit/268dbf34d46b9f603f57e661dd3408b4569c7d06))
- **release:** prepare file update commits ([`49a2761`](https://github.com/release-change/release-change/commit/49a2761071aedb342b3c2d28f84ff595eea7eec0))
- **release:** prepare lock file update ([`72482b8`](https://github.com/release-change/release-change/commit/72482b80a0bafec10cc0c0ff7ea497f7757c7a62))

### Patch changes

- **release:** add blank line at the end of the updated file ([`20981e8`](https://github.com/release-change/release-change/commit/20981e897f71dae8f4b9a1cd05c5e82eed0008ed))
- **release:** use Git tag pattern to validate version from Git tag ([`bc72efb`](https://github.com/release-change/release-change/commit/bc72efb76a77f208aa7ca8d30dea909fa9016d73))
- **release:** put root package in last position in next release set ([`8e207ad`](https://github.com/release-change/release-change/commit/8e207ad615741f375013c4b01f2cecd2852ed149))
- **release-notes-generator:** set `make_latest` value as a string ([`38cc26f`](https://github.com/release-change/release-change/commit/38cc26f9c70f3a1060176d5839a51c991049b240))
- **github:** fix response header display in logs ([`4c8ec6b`](https://github.com/release-change/release-change/commit/4c8ec6b15c2f0f48eeedea5aa8520baf0aa6f0e1))
- **github:** fix the way JSON is consumed ([`bea7e6a`](https://github.com/release-change/release-change/commit/bea7e6ab5bccd57c88b3fba8a28349ae794cde53))
- **github:** add MIME type to requests using `POST` and `PATCH` methods ([`406f71d`](https://github.com/release-change/release-change/commit/406f71da8af21c85af926f4c1291566298653a20))
- **github:** enhance GitHub API response log debug ([`0ce542f`](https://github.com/release-change/release-change/commit/0ce542f501c967978692bedaf01eb717e057867a))
- **release:** check if lock file exists before running `(p)npm install` ([`b63229a`](https://github.com/release-change/release-change/commit/b63229a30a8d605073e4b21ca8a30557edae5050))
- **release:** consider package path when setting path to file to restore ([`c459bb2`](https://github.com/release-change/release-change/commit/c459bb2cd707c1cff0625ad798277c4ba30f636c))
- **release:** check if lock file exists before adding it to `git add` command ([`ad67a76`](https://github.com/release-change/release-change/commit/ad67a7688d4203e7e629e796b4f33ef5391bb08e))
- **release:** cancel commits and remove Git tags when `git add` or `git commit` fail ([`02993c8`](https://github.com/release-change/release-change/commit/02993c89e048068de88c6b85e0184be762eebe4e))
- **release:** add error throwing on error with `git add` and/or `git commit` ([`f3e7e04`](https://github.com/release-change/release-change/commit/f3e7e043f94aaa3e084ca3f60b4161c0ec7750c0))
- **release-notes-generator:** prepare root package release notes with all internal packages commits ([`59e1339`](https://github.com/release-change/release-change/commit/59e1339974fedc8802cfe8c5215ee942d0a76668))
- enhance error catching from commands run ([`3a67df5`](https://github.com/release-change/release-change/commit/3a67df58562108cc18baca87fe03b1b6ffac095e))
- **release:** add exit code in case the pathname is not found ([`cfd9eed`](https://github.com/release-change/release-change/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))
- **release:** display root when package name is an empty string ([`f0c9a2a`](https://github.com/release-change/release-change/commit/f0c9a2ae78d036bbe7d329c9c715e5369857ec0b))

### Dependencies updates

- @release-change/config@0.1.0
- @release-change/commit-analyser@0.1.0
- @release-change/get-packages@0.1.0
- @release-change/git@0.1.0
- @release-change/github@0.1.0
- @release-change/logger@0.1.0
- @release-change/npm@0.1.0
- @release-change/release-notes-generator@0.1.0
- @release-change/semver@0.1.0
- @release-change/shared@0.1.0
