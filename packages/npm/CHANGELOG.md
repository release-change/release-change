# @release-change/npm

## 0.5.6

### Patch changes

- **npm:** check availability of `ACTIONS_ID_TOKEN_REQUEST_URL` environment variable to add `--provenance` ([`45dd9b6`](https://github.com/release-change/release-change/commit/45dd9b6d894544abaefae0085060c50f00568442))

### Dependencies updates

- [@release-change/config@0.5.5](https://github.com/release-change/release-change/tree/@release-change/config@0.5.5/packages/config)
- [@release-change/get-packages@0.5.6](https://github.com/release-change/release-change/tree/@release-change/get-packages@0.5.6/packages/get-packages)
- [@release-change/logger@0.5.4](https://github.com/release-change/release-change/tree/@release-change/logger@0.5.4/packages/logger)
- [@release-change/shared@0.5.4](https://github.com/release-change/release-change/tree/@release-change/shared@0.5.4/packages/shared)

---

**Full changelog:** [`@release-change/npm@0.5.5...@release-change/npm@0.5.6`](https://github.com/release-change/release-change/compare/@release-change/npm@0.5.5...@release-change/npm@0.5.6)

## 0.5.5

### Patch changes

- **npm:** disable publishing to NPM in app tool context ([`fffb04f`](https://github.com/release-change/release-change/commit/fffb04fafc477ab63bac8fa7dfe7f2f5fbbb72ad))
- **npm:** enable provenance in CI context only ([`a699cde`](https://github.com/release-change/release-change/commit/a699cde72dcbb6beea04bc8da1d5918fe42fcef6))
- **git:** create Git tags without `v` for scoped packages in monorepo ([`ac553bd`](https://github.com/release-change/release-change/commit/ac553bd208bfb20a7a6f2967c02f07d4c248a6c8))
- **npm:** remove injected NPM auth token even if the publishing failed ([`2debd02`](https://github.com/release-change/release-change/commit/2debd02cb52380c2a7ad0b2be36a0d8a576fb76a))
- **npm:** remove NPM auth token from pnpm config after publishing ([`e2cb1c3`](https://github.com/release-change/release-change/commit/e2cb1c3cd803610f33800550ac8dc2e682b94c01))

### Dependencies updates

- [@release-change/config@0.5.4](https://github.com/release-change/release-change/tree/@release-change/config@0.5.4/packages/config)
- [@release-change/get-packages@0.5.5](https://github.com/release-change/release-change/tree/@release-change/get-packages@0.5.5/packages/get-packages)
- [@release-change/logger@0.5.3](https://github.com/release-change/release-change/tree/@release-change/logger@0.5.3/packages/logger)
- [@release-change/shared@0.5.3](https://github.com/release-change/release-change/tree/@release-change/shared@0.5.3/packages/shared)

---

**Full changelog:** [`@release-change/npm@v0.5.4...@release-change/npm@0.5.5`](https://github.com/release-change/release-change/compare/@release-change/npm@v0.5.4...@release-change/npm@0.5.5)

## 0.5.4

### Dependencies updates

- [@release-change/config@0.5.3](https://github.com/release-change/release-change/tree/@release-change/config@v0.5.3/packages/config)
- [@release-change/get-packages@0.5.4](https://github.com/release-change/release-change/tree/@release-change/get-packages@v0.5.4/packages/get-packages)
- [@release-change/logger@0.5.2](https://github.com/release-change/release-change/tree/@release-change/logger@v0.5.2/packages/logger)
- [@release-change/shared@0.5.2](https://github.com/release-change/release-change/tree/@release-change/shared@v0.5.2/packages/shared)

---

**Full changelog:** [`@release-change/npm@v0.5.3...@release-change/npm@v0.5.4`](https://github.com/release-change/release-change/compare/@release-change/npm@v0.5.3...@release-change/npm@v0.5.4)

## 0.5.3

### Patch changes

- **npm:** use `--provenance` flag ([`356ac1d`](https://github.com/release-change/release-change/commit/356ac1d3951188fa778714ee76d79806bdc374ca))

### Dependencies updates

- [@release-change/config@0.5.2](https://github.com/release-change/release-change/tree/@release-change/config@v0.5.2/packages/config)
- [@release-change/get-packages@0.5.3](https://github.com/release-change/release-change/tree/@release-change/get-packages@v0.5.3/packages/get-packages)

---

**Full changelog:** [`@release-change/npm@v0.5.2...@release-change/npm@v0.5.3`](https://github.com/release-change/release-change/compare/@release-change/npm@v0.5.2...@release-change/npm@v0.5.3)

## 0.5.2

### Dependencies updates

- [@release-change/get-packages@0.5.2](https://github.com/release-change/release-change/tree/@release-change/get-packages@v0.5.2/packages/get-packages)

---

**Full changelog:** [`@release-change/npm@v0.5.1...@release-change/npm@v0.5.2`](https://github.com/release-change/release-change/compare/@release-change/npm@v0.5.1...@release-change/npm@v0.5.2)

## 0.5.1

### Patch changes

- **npm:** check if `NPM_TOKEN` is provided ([`3c9e111`](https://github.com/release-change/release-change/commit/3c9e11165874098000c380efbd0adf324826ae71))
- **npm:** use the value of `NPM_TOKEN` directly in `pnpm config set` command ([`9357326`](https://github.com/release-change/release-change/commit/9357326536921b6c3ab78ecc656aafaf923ccd9f))
- support Yarn from 4.10.3 ([`e3da27a`](https://github.com/release-change/release-change/commit/e3da27ac62f7708dbdea061d971a01c1d5d91716))
- **npm:** write token to user config when package manager is pnpm ([`f64df7f`](https://github.com/release-change/release-change/commit/f64df7f46b4f80a71fb474b4b6b7df80707239d9))

### Dependencies updates

- [@release-change/config@0.5.1](https://github.com/release-change/release-change/tree/@release-change/config@v0.5.1/packages/config)
- [@release-change/get-packages@0.5.1](https://github.com/release-change/release-change/tree/@release-change/get-packages@v0.5.1/packages/get-packages)
- [@release-change/logger@0.5.1](https://github.com/release-change/release-change/tree/@release-change/logger@v0.5.1/packages/logger)
- [@release-change/shared@0.5.1](https://github.com/release-change/release-change/tree/@release-change/shared@v0.5.1/packages/shared)

---

**Full changelog:** [`@release-change/npm@v0.5.0...@release-change/npm@v0.5.1`](https://github.com/release-change/release-change/compare/@release-change/npm@v0.5.0...@release-change/npm@v0.5.1)

## 0.5.0

### Minor changes

- **node:** add support for Node 26 (#818) ([`30f4554`](https://github.com/release-change/release-change/commit/30f45544ee613f4fee866c43ce00a00414bbc99a))

### Dependencies updates

- [@release-change/config@0.5.0](https://github.com/release-change/release-change/tree/@release-change/config@v0.5.0/packages/config)
- [@release-change/get-packages@0.5.0](https://github.com/release-change/release-change/tree/@release-change/get-packages@v0.5.0/packages/get-packages)
- [@release-change/logger@0.5.0](https://github.com/release-change/release-change/tree/@release-change/logger@v0.5.0/packages/logger)
- [@release-change/shared@0.5.0](https://github.com/release-change/release-change/tree/@release-change/shared@v0.5.0/packages/shared)

---

**Full changelog:** [`@release-change/npm@v0.4.0...@release-change/npm@v0.5.0`](https://github.com/release-change/release-change/compare/@release-change/npm@v0.4.0...@release-change/npm@v0.5.0)

## 0.4.0

### Minor changes

- add support for Yarn ([`ecc8232`](https://github.com/release-change/release-change/commit/ecc82324fb0d0d0d737b7031a6cad1540273f363))

### Dependencies updates

- @release-change/config@0.4.0
- @release-change/get-packages@0.4.0
- @release-change/logger@0.4.0
- @release-change/shared@0.4.0

---

**Full changelog:** [`@release-change/npm@v0.3.2...@release-change/npm@v0.4.0`](https://github.com/release-change/release-change/compare/@release-change/npm@v0.3.2...@release-change/npm@v0.4.0)

## 0.3.2

### Dependencies updates

- @release-change/get-packages@0.3.2

---

**Full changelog:** [`@release-change/npm@v0.3.1...@release-change/npm@v0.3.2`](https://github.com/release-change/release-change/compare/@release-change/npm@v0.3.1...@release-change/npm@v0.3.2)

## 0.3.1

### Dependencies updates

- @release-change/get-packages@0.3.1

---

**Full changelog:** [`@release-change/npm@v0.3.0...@release-change/npm@v0.3.1`](https://github.com/release-change/release-change/compare/@release-change/npm@v0.3.0...@release-change/npm@v0.3.1)

## 0.3.0

### Minor changes

- **ci:** add app tool detection to context ([`0031188`](https://github.com/release-change/release-change/commit/0031188d9947b33fa224a2b87739f5ca02f4b35f))

### Dependencies updates

- @release-change/config@0.3.0
- @release-change/get-packages@0.3.0
- @release-change/logger@0.3.0
- @release-change/shared@0.3.0

---

**Full changelog:** [`@release-change/npm@v0.2.2...@release-change/npm@v0.3.0`](https://github.com/release-change/release-change/compare/@release-change/npm@v0.2.2...@release-change/npm@v0.3.0)

## 0.2.2

### Dependencies updates

- @release-change/config@0.2.1
- @release-change/get-packages@0.2.2

---

**Full changelog:** [`@release-change/npm@v0.2.1...@release-change/npm@v0.2.2`](https://github.com/release-change/release-change/compare/@release-change/npm@v0.2.1...@release-change/npm@v0.2.2)

## 0.2.1

### Dependencies updates

- @release-change/get-packages@0.2.1

---

**Full changelog:** [`@release-change/npm@v0.2.0...@release-change/npm@v0.2.1`](https://github.com/release-change/release-change/compare/@release-change/npm@v0.2.0...@release-change/npm@v0.2.1)

## 0.2.0

### Dependencies updates

- @release-change/config@0.2.0
- @release-change/get-packages@0.2.0
- @release-change/logger@0.2.0
- @release-change/shared@0.2.0

---

**Full changelog:** [`@release-change/npm@v0.1.3...@release-change/npm@v0.2.0`](https://github.com/release-change/release-change/compare/@release-change/npm@v0.1.3...@release-change/npm@v0.2.0)

## 0.1.3

### Patch changes

- **shared:** return both stdout and stderr when a command results in a non-zero status ([`943fcee`](https://github.com/release-change/release-change/commit/943fcee4a17cdbf2e59736a32328967b742d9362))

### Dependencies updates

- @release-change/config@0.1.3
- @release-change/get-packages@0.1.3
- @release-change/logger@0.1.3
- @release-change/shared@0.1.3

---

**Full changelog:** [`@release-change/npm@v0.1.2...@release-change/npm@v0.1.3`](https://github.com/release-change/release-change/compare/@release-change/npm@v0.1.2...@release-change/npm@v0.1.3)

## 0.1.2

### Dependencies updates

- @release-change/config@0.1.2
- @release-change/get-packages@0.1.2
- @release-change/logger@0.1.2
- @release-change/shared@0.1.2

---

**Full changelog:** [`@release-change/npm@v0.1.1...@release-change/npm@v0.1.2`](https://github.com/release-change/release-change/compare/@release-change/npm@v0.1.1...@release-change/npm@v0.1.2)

## 0.1.1

### Dependencies updates

- @release-change/config@0.1.1
- @release-change/get-packages@0.1.1
- @release-change/logger@0.1.1
- @release-change/shared@0.1.1

---

**Full changelog:** [`@release-change/npm@v0.1.0...@release-change/npm@v0.1.1`](https://github.com/release-change/release-change/compare/@release-change/npm@v0.1.0...@release-change/npm@v0.1.1)

## 0.1.0

### Minor changes

- **npm:** enable publishing package to NPM ([`d48ff11`](https://github.com/release-change/release-change/commit/d48ff11a708df6a7050593106235e35fd472f21b))
- **github:** enhance the way errors are displayed in fail comments ([`8cfd976`](https://github.com/release-change/release-change/commit/8cfd9767a47588c519492132486008ee8b7cdac8))
- **github:** collect errors thrown and display them in fail comments ([`4fbb306`](https://github.com/release-change/release-change/commit/4fbb30649bbf6427902e319c71f06abe43503eb6))
- **shared:** make `releaseInfos` property mandatory in context object ([`a27c22b`](https://github.com/release-change/release-change/commit/a27c22b58ae588ceb02875c01911b92c9cba16aa))
- **logger:** set scope for logger out of debug mode ([`45760a9`](https://github.com/release-change/release-change/commit/45760a991812e502b55e9c98b3f35ca01b94df30))
- **npm:** prepare package publishing and publish only after push step ([`2884d45`](https://github.com/release-change/release-change/commit/2884d45c3a7444d6f9f527c89c446bea4ffc5c55))
- **npm:** prepare publication to NPM registry ([`9b36f14`](https://github.com/release-change/release-change/commit/9b36f142a08c88dc329e9c625e19793dc69d1fad))

### Patch changes

- **npm:** pass the path of the current package as current working directory ([`7663622`](https://github.com/release-change/release-change/commit/7663622a43f0aa25997354c8dbd15ecdb1ec8104))
- **npm:** add `--no-git-checks` when pnpm is used ([`7418f98`](https://github.com/release-change/release-change/commit/7418f985dedc5244ac2efdedb91b11d4c317acb9))
- enhance error catching from commands run ([`3a67df5`](https://github.com/release-change/release-change/commit/3a67df58562108cc18baca87fe03b1b6ffac095e))

### Dependencies updates

- @release-change/config@0.1.0
- @release-change/get-packages@0.1.0
- @release-change/logger@0.1.0
- @release-change/shared@0.1.0
