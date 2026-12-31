# @release-change/config

## 0.5.5

### Patch changes

- **config:** expurgate secrets when logging environment variables for debugging purposes ([`1c850f3`](https://github.com/release-change/release-change/commit/1c850f3cd7d4f726e1a8ef7dc8ace9e6020acb6f))
- **shared:** expurgate secrets ([`fafce45`](https://github.com/release-change/release-change/commit/fafce45dd542351eb483cb57eb2ef277b8c1508a))

### Dependencies updates

- [@release-change/logger@0.5.4](https://github.com/release-change/release-change/tree/@release-change/logger@0.5.4/packages/logger)
- [@release-change/shared@0.5.4](https://github.com/release-change/release-change/tree/@release-change/shared@0.5.4/packages/shared)

---

**Full changelog:** [`@release-change/config@0.5.4...@release-change/config@0.5.5`](https://github.com/release-change/release-change/compare/@release-change/config@0.5.4...@release-change/config@0.5.5)

## 0.5.4

### Patch changes

- **config:** check the repository URL points to supported Git host ([`c065ed3`](https://github.com/release-change/release-change/commit/c065ed3c1ca0d01a3e3c1eb7aff380f8b1d17a4e))
- **config:** keep original Git host if not GitHub ([`d97c65d`](https://github.com/release-change/release-change/commit/d97c65d683c08008151a05b2304ec2d82ae4320f))

### Dependencies updates

- [@release-change/logger@0.5.3](https://github.com/release-change/release-change/tree/@release-change/logger@0.5.3/packages/logger)
- [@release-change/shared@0.5.3](https://github.com/release-change/release-change/tree/@release-change/shared@0.5.3/packages/shared)

---

**Full changelog:** [`@release-change/config@v0.5.3...@release-change/config@0.5.4`](https://github.com/release-change/release-change/compare/@release-change/config@v0.5.3...@release-change/config@0.5.4)

## 0.5.3

### Dependencies updates

- [@release-change/logger@0.5.2](https://github.com/release-change/release-change/tree/@release-change/logger@v0.5.2/packages/logger)
- [@release-change/shared@0.5.2](https://github.com/release-change/release-change/tree/@release-change/shared@v0.5.2/packages/shared)

---

**Full changelog:** [`@release-change/config@v0.5.2...@release-change/config@v0.5.3`](https://github.com/release-change/release-change/compare/@release-change/config@v0.5.2...@release-change/config@v0.5.3)

## 0.5.2

### Patch changes

- **npm:** use `--provenance` flag ([`356ac1d`](https://github.com/release-change/release-change/commit/356ac1d3951188fa778714ee76d79806bdc374ca))

---

**Full changelog:** [`@release-change/config@v0.5.1...@release-change/config@v0.5.2`](https://github.com/release-change/release-change/compare/@release-change/config@v0.5.1...@release-change/config@v0.5.2)

## 0.5.1

### Patch changes

- support Yarn from 4.10.3 ([`e3da27a`](https://github.com/release-change/release-change/commit/e3da27ac62f7708dbdea061d971a01c1d5d91716))

### Dependencies updates

- [@release-change/logger@0.5.1](https://github.com/release-change/release-change/tree/@release-change/logger@v0.5.1/packages/logger)
- [@release-change/shared@0.5.1](https://github.com/release-change/release-change/tree/@release-change/shared@v0.5.1/packages/shared)

---

**Full changelog:** [`@release-change/config@v0.5.0...@release-change/config@v0.5.1`](https://github.com/release-change/release-change/compare/@release-change/config@v0.5.0...@release-change/config@v0.5.1)

## 0.5.0

### Minor changes

- **node:** add support for Node 26 (#818) ([`30f4554`](https://github.com/release-change/release-change/commit/30f45544ee613f4fee866c43ce00a00414bbc99a))

### Dependencies updates

- [@release-change/logger@0.5.0](https://github.com/release-change/release-change/tree/@release-change/logger@v0.5.0/packages/logger)
- [@release-change/shared@0.5.0](https://github.com/release-change/release-change/tree/@release-change/shared@v0.5.0/packages/shared)

---

**Full changelog:** [`@release-change/config@v0.4.0...@release-change/config@v0.5.0`](https://github.com/release-change/release-change/compare/@release-change/config@v0.4.0...@release-change/config@v0.5.0)

## 0.4.0

### Minor changes

- **get-packages:** enable package manager detection through `packageManager` property ([`5471002`](https://github.com/release-change/release-change/commit/5471002fd4756a5ed49f34f16d77e06c0e2bc14e))
- add support for Yarn ([`ecc8232`](https://github.com/release-change/release-change/commit/ecc82324fb0d0d0d737b7031a6cad1540273f363))

### Dependencies updates

- @release-change/logger@0.4.0
- @release-change/shared@0.4.0

---

**Full changelog:** [`@release-change/config@v0.3.0...@release-change/config@v0.4.0`](https://github.com/release-change/release-change/compare/@release-change/config@v0.3.0...@release-change/config@v0.4.0)

## 0.3.0

### Minor changes

- **ci:** add app tool detection to context ([`0031188`](https://github.com/release-change/release-change/commit/0031188d9947b33fa224a2b87739f5ca02f4b35f))

### Dependencies updates

- @release-change/logger@0.3.0
- @release-change/shared@0.3.0

---

**Full changelog:** [`@release-change/config@v0.2.1...@release-change/config@v0.3.0`](https://github.com/release-change/release-change/compare/@release-change/config@v0.2.1...@release-change/config@v0.3.0)

## 0.2.1

### Patch changes

- **config:** get config before getting packages and set config once packages are resolved (#746) ([`55088cc`](https://github.com/release-change/release-change/commit/55088cc3706ba18cb262e73cf5a3fe366df52317))

---

**Full changelog:** [`@release-change/config@v0.2.0...@release-change/config@v0.2.1`](https://github.com/release-change/release-change/compare/@release-change/config@v0.2.0...@release-change/config@v0.2.1)

## 0.2.0

### Dependencies updates

- @release-change/logger@0.2.0
- @release-change/shared@0.2.0

---

**Full changelog:** [`@release-change/config@v0.1.3...@release-change/config@v0.2.0`](https://github.com/release-change/release-change/compare/@release-change/config@v0.1.3...@release-change/config@v0.2.0)

## 0.1.3

### Dependencies updates

- @release-change/logger@0.1.3
- @release-change/shared@0.1.3

---

**Full changelog:** [`@release-change/config@v0.1.2...@release-change/config@v0.1.3`](https://github.com/release-change/release-change/compare/@release-change/config@v0.1.2...@release-change/config@v0.1.3)

## 0.1.2

### Dependencies updates

- @release-change/logger@0.1.2
- @release-change/shared@0.1.2

---

**Full changelog:** [`@release-change/config@v0.1.1...@release-change/config@v0.1.2`](https://github.com/release-change/release-change/compare/@release-change/config@v0.1.1...@release-change/config@v0.1.2)

## 0.1.1

### Dependencies updates

- @release-change/logger@0.1.1
- @release-change/shared@0.1.1

---

**Full changelog:** [`@release-change/config@v0.1.0...@release-change/config@v0.1.1`](https://github.com/release-change/release-change/compare/@release-change/config@v0.1.0...@release-change/config@v0.1.1)

## 0.1.0

### Minor changes

- **github:** collect errors thrown and display them in fail comments ([`4fbb306`](https://github.com/release-change/release-change/commit/4fbb30649bbf6427902e319c71f06abe43503eb6))
- **shared:** make `releaseInfos` property mandatory in context object ([`a27c22b`](https://github.com/release-change/release-change/commit/a27c22b58ae588ceb02875c01911b92c9cba16aa))
- **logger:** set scope for logger out of debug mode ([`45760a9`](https://github.com/release-change/release-change/commit/45760a991812e502b55e9c98b3f35ca01b94df30))
- **npm:** prepare publication to NPM registry ([`9b36f14`](https://github.com/release-change/release-change/commit/9b36f142a08c88dc329e9c625e19793dc69d1fad))
- **config:** do not check remote repository URL any longer ([`33b096b`](https://github.com/release-change/release-change/commit/33b096b79b6613987206833870101dcf70e34ce9))
- **cli:** manage remote Git repo name with CLI flag or config file ([`9e7f21f`](https://github.com/release-change/release-change/commit/9e7f21fbd400bcf80358748b28a115f08d530221))
- **logger:** enable message logging without any formatting ([`cef13b2`](https://github.com/release-change/release-change/commit/cef13b2d2f6d102252e2ccad4788bb342c21fdc8))
- **commit-analyser:** get release type for each package, considering internal dependencies ([`c67054c`](https://github.com/release-change/release-change/commit/c67054cbfa33c752d18181383bed7f1d34bc1e46))
- **get-packages:** get the package name for each package found ([`390d3a2`](https://github.com/release-change/release-change/commit/390d3a2cb1fa9bebad5adb743efc49f0dde91d21))
- **get-packages:** add multi-package detection for monorepos ([`f928dd0`](https://github.com/release-change/release-change/commit/f928dd07283522cb8f0d2e35f498b8210a19c229))

### Dependencies updates

- @release-change/logger@0.1.0
- @release-change/shared@0.1.0
