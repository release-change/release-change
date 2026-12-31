# @release-change/shared

## 0.5.4

### Patch changes

- **shared:** replace secrets if at least 8 characters long ([`d52f958`](https://github.com/release-change/release-change/commit/d52f9585f23e94c2a9ecb6caa4303d1a14076b2b))
- **shared:** expurgate secrets ([`fafce45`](https://github.com/release-change/release-change/commit/fafce45dd542351eb483cb57eb2ef277b8c1508a))

---

**Full changelog:** [`@release-change/shared@0.5.3...@release-change/shared@0.5.4`](https://github.com/release-change/release-change/compare/@release-change/shared@0.5.3...@release-change/shared@0.5.4)

## 0.5.3

### Patch changes

- **shared:** better handle spawn failure ([`9491a0e`](https://github.com/release-change/release-change/commit/9491a0ece907632c5c4f8de9f0e9d49faa7465da))

---

**Full changelog:** [`@release-change/shared@v0.5.2...@release-change/shared@0.5.3`](https://github.com/release-change/release-change/compare/@release-change/shared@v0.5.2...@release-change/shared@0.5.3)

## 0.5.2

### Patch changes

- **commit-analyser:** get dependent Git tags and add them to `context.references` ([`185bd13`](https://github.com/release-change/release-change/commit/185bd13ee44ae1472f41dea9e4c38b472bdb80c0))

---

**Full changelog:** [`@release-change/shared@v0.5.1...@release-change/shared@v0.5.2`](https://github.com/release-change/release-change/compare/@release-change/shared@v0.5.1...@release-change/shared@v0.5.2)

## 0.5.1

### Patch changes

- support Yarn from 4.10.3 ([`e3da27a`](https://github.com/release-change/release-change/commit/e3da27ac62f7708dbdea061d971a01c1d5d91716))

---

**Full changelog:** [`@release-change/shared@v0.5.0...@release-change/shared@v0.5.1`](https://github.com/release-change/release-change/compare/@release-change/shared@v0.5.0...@release-change/shared@v0.5.1)

## 0.5.0

### Minor changes

- **node:** add support for Node 26 (#818) ([`30f4554`](https://github.com/release-change/release-change/commit/30f45544ee613f4fee866c43ce00a00414bbc99a))

---

**Full changelog:** [`@release-change/shared@v0.4.0...@release-change/shared@v0.5.0`](https://github.com/release-change/release-change/compare/@release-change/shared@v0.4.0...@release-change/shared@v0.5.0)

## 0.4.0

### Minor changes

- add support for Yarn ([`ecc8232`](https://github.com/release-change/release-change/commit/ecc82324fb0d0d0d737b7031a6cad1540273f363))

---

**Full changelog:** [`@release-change/shared@v0.3.0...@release-change/shared@v0.4.0`](https://github.com/release-change/release-change/compare/@release-change/shared@v0.3.0...@release-change/shared@v0.4.0)

## 0.3.0

### Minor changes

- **ci:** add app tool detection to context ([`0031188`](https://github.com/release-change/release-change/commit/0031188d9947b33fa224a2b87739f5ca02f4b35f))

---

**Full changelog:** [`@release-change/shared@v0.2.0...@release-change/shared@v0.3.0`](https://github.com/release-change/release-change/compare/@release-change/shared@v0.2.0...@release-change/shared@v0.3.0)

## 0.2.0

### Minor changes

- use new GitHub API version ([`183fa7c`](https://github.com/release-change/release-change/commit/183fa7c5c9f79d8f412ddacd8a9d62c45db74123))

---

**Full changelog:** [`@release-change/shared@v0.1.3...@release-change/shared@v0.2.0`](https://github.com/release-change/release-change/compare/@release-change/shared@v0.1.3...@release-change/shared@v0.2.0)

## 0.1.3

### Patch changes

- **shared:** return both stdout and stderr when a command results in a non-zero status ([`943fcee`](https://github.com/release-change/release-change/commit/943fcee4a17cdbf2e59736a32328967b742d9362))

---

**Full changelog:** [`@release-change/shared@v0.1.2...@release-change/shared@v0.1.3`](https://github.com/release-change/release-change/compare/@release-change/shared@v0.1.2...@release-change/shared@v0.1.3)

## 0.1.2

### Patch changes

- **shared:** force patch to benefit all packages from refactoring ([`7dcaf69`](https://github.com/release-change/release-change/commit/7dcaf696d5afed1f2e76da9615de6de01ee1afbc))

---

**Full changelog:** [`@release-change/shared@v0.1.1...@release-change/shared@v0.1.2`](https://github.com/release-change/release-change/compare/@release-change/shared@v0.1.1...@release-change/shared@v0.1.2)

## 0.1.1

### Patch changes

- **cli:** use `cli` package manifest for workspace version and required Node versions ([`09ee7a5`](https://github.com/release-change/release-change/commit/09ee7a51b66ee3497be5c614a63ef79122ac1bea))
- **shared:** fix value of workspace name ([`cb757e8`](https://github.com/release-change/release-change/commit/cb757e88474f68d19167de7bcb6a7027c5f72020))

---

**Full changelog:** [`@release-change/shared@v0.1.0...@release-change/shared@v0.1.1`](https://github.com/release-change/release-change/compare/@release-change/shared@v0.1.0...@release-change/shared@v0.1.1)

## 0.1.0

### Minor changes

- **github:** enhance the way errors are displayed in fail comments ([`8cfd976`](https://github.com/release-change/release-change/commit/8cfd9767a47588c519492132486008ee8b7cdac8))
- **github:** collect errors thrown and display them in fail comments ([`4fbb306`](https://github.com/release-change/release-change/commit/4fbb30649bbf6427902e319c71f06abe43503eb6))
- **shared:** fill `cause` property in `Error` object when an error is thrown ([`32e6352`](https://github.com/release-change/release-change/commit/32e63520bcf2524e4b76599930337c83b0ce6013))
- **github:** prepare success comment posting ([`5e222e5`](https://github.com/release-change/release-change/commit/5e222e5853cd634a9b449c2cdf4fe5d9c50dfa22))
- **shared:** make `releaseInfos` property mandatory in context object ([`a27c22b`](https://github.com/release-change/release-change/commit/a27c22b58ae588ceb02875c01911b92c9cba16aa))
- **github:** populate `context.references` with Git tags associated to found PRs and issues ([`7cf1cdd`](https://github.com/release-change/release-change/commit/7cf1cdded6985c96f1f403a4048bbcfd847249ed))
- **shared:** make `runCommand()` able to pass options ([`525482c`](https://github.com/release-change/release-change/commit/525482c46d65e16b5a227e69a4539527f2327917))
- **npm:** prepare publication to NPM registry ([`9b36f14`](https://github.com/release-change/release-change/commit/9b36f142a08c88dc329e9c625e19793dc69d1fad))
- **release-notes-generator:** prepare release notes creation ([`4a341d4`](https://github.com/release-change/release-change/commit/4a341d469b81290386586424c16efbd64cda826e))
- **shared:** add the run command as the error cause ([`d3c3f33`](https://github.com/release-change/release-change/commit/d3c3f33244d26f7d18a91efd93e0d5a935a71cf5))
- **release:** include package path in last and next releases ([`e1efad2`](https://github.com/release-change/release-change/commit/e1efad28960ff38b81c765e7e14f5aefd690ad83))
- **commit-analyser:** tell whether the parsed commit is a merge commit ([`40ad044`](https://github.com/release-change/release-change/commit/40ad044bc0b4919c87d244ac7089ca1bee3f46cf))
- **github:** get PRs and issues related to commits ([`2bc6bf5`](https://github.com/release-change/release-change/commit/2bc6bf5a98611cbd0e98138de0d8383704500f84))
- **cli:** manage remote Git repo name with CLI flag or config file ([`9e7f21f`](https://github.com/release-change/release-change/commit/9e7f21fbd400bcf80358748b28a115f08d530221))
- **cli:** set next release considering each package to release in a monorepo context ([`3f88b05`](https://github.com/release-change/release-change/commit/3f88b05fc623051c11f6b4128842697fe938d607))
- **cli:** set last release for each package ([`c275869`](https://github.com/release-change/release-change/commit/c275869598ce3637d538823924d07b0d2e8dce63))
- **get-packages:** get the package name for each package found ([`390d3a2`](https://github.com/release-change/release-change/commit/390d3a2cb1fa9bebad5adb743efc49f0dde91d21))
- **get-packages:** add multi-package detection for monorepos ([`f928dd0`](https://github.com/release-change/release-change/commit/f928dd07283522cb8f0d2e35f498b8210a19c229))

### Patch changes

- enhance error catching from commands run ([`3a67df5`](https://github.com/release-change/release-change/commit/3a67df58562108cc18baca87fe03b1b6ffac095e))
