# release-change

## 0.10.2

### Patch changes

- **commit-analyser:** better parse footer keys ([`5ae5d62`](https://github.com/release-change/release-change/commit/5ae5d623d9677ad9179139025edc97a2bb6f0229))
- **shared:** replace secrets if at least 8 characters long ([`d52f958`](https://github.com/release-change/release-change/commit/d52f9585f23e94c2a9ecb6caa4303d1a14076b2b))
- **config:** expurgate secrets when logging environment variables for debugging purposes ([`1c850f3`](https://github.com/release-change/release-change/commit/1c850f3cd7d4f726e1a8ef7dc8ace9e6020acb6f))
- **git:** trim result ([`9e8200e`](https://github.com/release-change/release-change/commit/9e8200e0523859fb982be3d3730ad72d60b52e50))
- **cli:** get committer identity outside dry-run mode ([`2dc42f5`](https://github.com/release-change/release-change/commit/2dc42f59c9a72e41c18838e3b06ab0423514ef46))
- use exit code 1 instead of HTTP status ([`882c9dc`](https://github.com/release-change/release-change/commit/882c9dcaa7863102557af960b22765d6837f0dad))
- **github:** throw error when request is rejected ([`55941d2`](https://github.com/release-change/release-change/commit/55941d27ab8331c10208168d67a01ebf4f9d34e5))
- **release-notes-generator:** fix pattern to replace ([`dc83ec3`](https://github.com/release-change/release-change/commit/dc83ec3eeac8ba19ea1a31aa9dea90cff83aadeb))
- **npm:** check availability of `ACTIONS_ID_TOKEN_REQUEST_URL` environment variable to add `--provenance` ([`45dd9b6`](https://github.com/release-change/release-change/commit/45dd9b6d894544abaefae0085060c50f00568442))
- **github:** announce warning if both data and errors and sent by GraphQL ([`091bcd1`](https://github.com/release-change/release-change/commit/091bcd1fd1896e83ca1fedb64fbe2968c2c535cc))
- **git:** check branch update before checking authorisation ([`fb2f95f`](https://github.com/release-change/release-change/commit/fb2f95f4ff5968371316069ebfc1477931e10f98))
- **git:** count commits between HEAD and remote branch ([`8e9b4ba`](https://github.com/release-change/release-change/commit/8e9b4ba6b7f81ce4020acd6439a5b788eac82ae6))
- **commit-analyser:** better parse commits leading to release ([`8a7d9e2`](https://github.com/release-change/release-change/commit/8a7d9e29a1261dba8b8967ecca0191ce878a0d16))
- **git:** exit with non-zero code when catching errors ([`119db4f`](https://github.com/release-change/release-change/commit/119db4f5b3fda0122d8e432bcfbd135a21c21e5a))
- **git:** deactivate Git escaping ([`e038ff5`](https://github.com/release-change/release-change/commit/e038ff531365068a2425f678c9c7254db3f60dd2))
- **commit-analyser:** better parse file names in commit messages ([`9310d8f`](https://github.com/release-change/release-change/commit/9310d8f3ee4bc1dc03e592312762f3dbfd2dfd31))
- **get-packages:** anchor glob pattern regular expressions ([`8606179`](https://github.com/release-change/release-change/commit/86061799fe754df2b37f0efd103460ce38340bd2))
- **get-packages:** better parse `pnpm-workspace.yaml` files ([`a77653e`](https://github.com/release-change/release-change/commit/a77653ec8a6e3a73f99a2b950fd36e8e0ac4a40d))
- **shared:** expurgate secrets ([`fafce45`](https://github.com/release-change/release-change/commit/fafce45dd542351eb483cb57eb2ef277b8c1508a))

---

**Full changelog:** [`v0.10.1...v0.10.2`](https://github.com/release-change/release-change/compare/v0.10.1...v0.10.2)

## 0.10.1

### Patch changes

- **npm:** disable publishing to NPM in app tool context ([`fffb04f`](https://github.com/release-change/release-change/commit/fffb04fafc477ab63bac8fa7dfe7f2f5fbbb72ad))
- **npm:** enable provenance in CI context only ([`a699cde`](https://github.com/release-change/release-change/commit/a699cde72dcbb6beea04bc8da1d5918fe42fcef6))
- **cli:** avoid posting fail comments if publishing succeeded ([`4be26ee`](https://github.com/release-change/release-change/commit/4be26eebaf035ad07a20f98cbab32cc61adf3b1b))
- **git:** force dry-run mode if branch is not up to date ([`227cf27`](https://github.com/release-change/release-change/commit/227cf27ba838b422b9d36992aea245a3f72e0d29))
- **git:** sort Git tags in lexicographical order and sort their versions using `@release-change/semver` ([`2b0f305`](https://github.com/release-change/release-change/commit/2b0f3058940d4587ba06420457859799b4e2c89b))
- **git:** create Git tags without `v` for scoped packages in monorepo ([`ac553bd`](https://github.com/release-change/release-change/commit/ac553bd208bfb20a7a6f2967c02f07d4c248a6c8))
- **npm:** remove injected NPM auth token even if the publishing failed ([`2debd02`](https://github.com/release-change/release-change/commit/2debd02cb52380c2a7ad0b2be36a0d8a576fb76a))
- **npm:** remove NPM auth token from pnpm config after publishing ([`e2cb1c3`](https://github.com/release-change/release-change/commit/e2cb1c3cd803610f33800550ac8dc2e682b94c01))
- **cli:** better parse CLI options ([`61a5f84`](https://github.com/release-change/release-change/commit/61a5f84e1b31261f384bd35a1e344d1d6e4fe629))
- **shared:** better handle spawn failure ([`9491a0e`](https://github.com/release-change/release-change/commit/9491a0ece907632c5c4f8de9f0e9d49faa7465da))
- **release:** rollback when lock file updates fail ([`81c06d6`](https://github.com/release-change/release-change/commit/81c06d6fc161b60daef2e53b5f2f10b22c583474))
- **release:** check command result when updating lock file ([`6b27163`](https://github.com/release-change/release-change/commit/6b2716397a0f010f7f8fcda98f5358fe895b9c04))
- **config:** check the repository URL points to supported Git host ([`c065ed3`](https://github.com/release-change/release-change/commit/c065ed3c1ca0d01a3e3c1eb7aff380f8b1d17a4e))
- **config:** keep original Git host if not GitHub ([`d97c65d`](https://github.com/release-change/release-change/commit/d97c65d683c08008151a05b2304ec2d82ae4320f))
- **cli:** fix JSON schema syntax and `prerelease` type in `patternProperties` and add `minProperties` to `releaseType` ([`a7ef371`](https://github.com/release-change/release-change/commit/a7ef371c264c5ec9aeab705a2d094c7c9b2b6594))

---

**Full changelog:** [`v0.10.0...v0.10.1`](https://github.com/release-change/release-change/compare/v0.10.0...v0.10.1)

## 0.10.0

### Minor changes

- **release-notes-generator:** add release notes to release pull requests (#873) ([`f1e6fcc`](https://github.com/release-change/release-change/commit/f1e6fcc32dcc32c8f44ab5ae1d84eda3393040a3))

---

**Full changelog:** [`v0.9.2...v0.10.0`](https://github.com/release-change/release-change/compare/v0.9.2...v0.10.0)

## 0.9.2

### Patch changes

- add `/` after pathname ([`cc2e4f3`](https://github.com/release-change/release-change/commit/cc2e4f3090625c939db4688c9fb546daead1df9d))
- **github:** list all releases in success comment, including those having only dependencies updates ([`6f5c97d`](https://github.com/release-change/release-change/commit/6f5c97dd14d84b53cc0478c11833d21435e289a1))
- **commit-analyser:** get dependent Git tags and add them to `context.references` ([`185bd13`](https://github.com/release-change/release-change/commit/185bd13ee44ae1472f41dea9e4c38b472bdb80c0))

---

**Full changelog:** [`v0.9.1...v0.9.2`](https://github.com/release-change/release-change/compare/v0.9.1...v0.9.2)

## 0.9.1

### Patch changes

- **git:** check that branch and Git tag exist before removing on remote repository (#863) ([`4b8ee9b`](https://github.com/release-change/release-change/commit/4b8ee9b5d0e219cb988c955d42c5afba827183bb))

---

**Full changelog:** [`v0.9.0...v0.9.1`](https://github.com/release-change/release-change/compare/v0.9.0...v0.9.1)

## 0.9.0

### Minor changes

- **cli:** add `RELEASE_CHANGE_USER` to environment variables ([`0e3caa1`](https://github.com/release-change/release-change/commit/0e3caa1002db86b6a4bd4b38138bcb11b0178bb2))
- **cli:** remove `GIT_AUTHOR_*` and `GIT_COMMITTER_*` reassignments ([`de45847`](https://github.com/release-change/release-change/commit/de4584751575377064f6ebaa703bc8cf58b4acda))
- **github:** use GitHub user as committer ([`23bc997`](https://github.com/release-change/release-change/commit/23bc997fc337db8aacc4e60706ccc42da995ccd2))
- **github:** get user from token provided by `RELEASE_TOKEN` ([`461d33f`](https://github.com/release-change/release-change/commit/461d33f6b2f306fd63ba872e46248a68f843a8b3))

### Patch changes

- **github:** use GraphQL API to get user ([`165818b`](https://github.com/release-change/release-change/commit/165818bb5a70b4f51bfe33d034c54f17bff4bded))

---

**Full changelog:** [`v0.8.3...v0.9.0`](https://github.com/release-change/release-change/compare/v0.8.3...v0.9.0)

## 0.8.3

### Patch changes

- **npm:** use `--provenance` flag ([`356ac1d`](https://github.com/release-change/release-change/commit/356ac1d3951188fa778714ee76d79806bdc374ca))

---

**Full changelog:** [`v0.8.2...v0.8.3`](https://github.com/release-change/release-change/compare/v0.8.2...v0.8.3)

## 0.8.2

### Patch changes

- **semver:** handle wildcards and omitted parts in ranges and reject leading zeros in prerelease IDs (#839) ([`6bafc98`](https://github.com/release-change/release-change/commit/6bafc9809f6e14699fa2eabbc28a4dbf5ceb4fa7))

---

**Full changelog:** [`v0.8.1...v0.8.2`](https://github.com/release-change/release-change/compare/v0.8.1...v0.8.2)

## 0.8.1

### Patch changes

- **git:** remove any dot or slash at end of set branch name (#830) ([`b7641f5`](https://github.com/release-change/release-change/commit/b7641f53f56beee2869c7f73c15caa18b11f47a1))
- **npm:** check if `NPM_TOKEN` is provided ([`3c9e111`](https://github.com/release-change/release-change/commit/3c9e11165874098000c380efbd0adf324826ae71))
- **npm:** use the value of `NPM_TOKEN` directly in `pnpm config set` command ([`9357326`](https://github.com/release-change/release-change/commit/9357326536921b6c3ab78ecc656aafaf923ccd9f))
- support Yarn from 4.10.3 ([`e3da27a`](https://github.com/release-change/release-change/commit/e3da27ac62f7708dbdea061d971a01c1d5d91716))
- **npm:** write token to user config when package manager is pnpm ([`f64df7f`](https://github.com/release-change/release-change/commit/f64df7f46b4f80a71fb474b4b6b7df80707239d9))

---

**Full changelog:** [`v0.8.0...v0.8.1`](https://github.com/release-change/release-change/compare/v0.8.0...v0.8.1)

## 0.8.0

### Minor changes

- **node:** add support for Node 26 (#818) ([`30f4554`](https://github.com/release-change/release-change/commit/30f45544ee613f4fee866c43ce00a00414bbc99a))

---

**Full changelog:** [`v0.7.5...v0.8.0`](https://github.com/release-change/release-change/compare/v0.7.5...v0.8.0)

## 0.7.5

### Patch changes

- **release:** use `*` instead of `workspace:*` when package manager is npm ([`34bc34e`](https://github.com/release-change/release-change/commit/34bc34eb52cce99cc92e8fa524a8ba61aa26053a))

---

**Full changelog:** [`v0.7.4...v0.7.5`](https://github.com/release-change/release-change/compare/v0.7.4...v0.7.5)

## 0.7.4

### Patch changes

- **release:** use `--ignore-scripts` option when updating lock file with npm (#808) ([`271a165`](https://github.com/release-change/release-change/commit/271a16590ffbef3fa99411e6647a157e856fb75a))

---

**Full changelog:** [`v0.7.3...v0.7.4`](https://github.com/release-change/release-change/compare/v0.7.3...v0.7.4)

## 0.7.3

### Patch changes

- **commit-analyser:** propagate release types deeper between packages and their internal dependents ([`ef7bbdf`](https://github.com/release-change/release-change/commit/ef7bbdf692a56d1f985b2a7e59d824459117ec34))

---

**Full changelog:** [`v0.7.2...v0.7.3`](https://github.com/release-change/release-change/compare/v0.7.2...v0.7.3)

## 0.7.2

### Patch changes

- **github:** fix regexp ([`2ee0371`](https://github.com/release-change/release-change/commit/2ee03718c8eeec8cfdb1fb04caca63a3ce54bf2a))

---

**Full changelog:** [`v0.7.1...v0.7.2`](https://github.com/release-change/release-change/compare/v0.7.1...v0.7.2)

## 0.7.1

### Patch changes

- **release-notes-generator:** set links to dependencies versions listed in dependencies updates (#788) ([`dffa8e1`](https://github.com/release-change/release-change/commit/dffa8e1ac68a3449c6c500b2cd1768c7a8774319))

---

**Full changelog:** [`v0.7.0...v0.7.1`](https://github.com/release-change/release-change/compare/v0.7.0...v0.7.1)

## 0.7.0

### Minor changes

- **get-packages:** enable package manager detection through `packageManager` property ([`5471002`](https://github.com/release-change/release-change/commit/5471002fd4756a5ed49f34f16d77e06c0e2bc14e))
- add support for Yarn ([`ecc8232`](https://github.com/release-change/release-change/commit/ecc82324fb0d0d0d737b7031a6cad1540273f363))

### Patch changes

- **get-packages:** do not throw error if `package.json` not found ([`45f7961`](https://github.com/release-change/release-change/commit/45f7961e52f0c03fa919b33174bda5d010e3ab0a))
- **get-packages:** detect package manager through user agent before detecting `PNPM_HOME` ([`c2cd2fa`](https://github.com/release-change/release-change/commit/c2cd2fa609331b2762ed55c762ab518815ec9090))
- use current working directory to run package managers commands ([`c4dbac2`](https://github.com/release-change/release-change/commit/c4dbac2902e24f1adb59b2fcf66afb38a70f12c8))

---

**Full changelog:** [`v0.6.2...v0.7.0`](https://github.com/release-change/release-change/compare/v0.6.2...v0.7.0)

## 0.6.2

### Patch changes

- **get-packages:** check the package manager version is compatible with the minimum version required ([`dbc892b`](https://github.com/release-change/release-change/commit/dbc892b819df02868cbe100c19003fc3de0d81d7))

---

**Full changelog:** [`v0.6.1...v0.6.2`](https://github.com/release-change/release-change/compare/v0.6.1...v0.6.2)

## 0.6.1

### Patch changes

- **get-packages:** return `null` if `npm_config_user_agent` does not set a version of npm ([`f6ae104`](https://github.com/release-change/release-change/commit/f6ae104cd1f344178eca71c5a937a66feca18413))

---

**Full changelog:** [`v0.6.0...v0.6.1`](https://github.com/release-change/release-change/compare/v0.6.0...v0.6.1)

## 0.6.0

### Minor changes

- **ci:** use the right committer name and e-mail ([`1e2ce2d`](https://github.com/release-change/release-change/commit/1e2ce2db23158008530a3b3b45e27744ba77fffb))
- **git:** set committer name and e-mail based on whether a known app environment is enabled or not ([`c9199dd`](https://github.com/release-change/release-change/commit/c9199dd0dadde9750195a8dbc05f838ed27a7713))
- **ci:** make a known app environment a usable environment ([`7761358`](https://github.com/release-change/release-change/commit/77613589786af4a4841df867aef76dd38430a0f7))
- **ci:** add app tool detection to context ([`0031188`](https://github.com/release-change/release-change/commit/0031188d9947b33fa224a2b87739f5ca02f4b35f))
- **ci:** implement app tool detection ([`0cd7bd8`](https://github.com/release-change/release-change/commit/0cd7bd8fe9619951f7cfea40847bb4a5c80ec052))

---

**Full changelog:** [`v0.5.4...v0.6.0`](https://github.com/release-change/release-change/compare/v0.5.4...v0.6.0)

## 0.5.4

### Patch changes

- **config:** get config before getting packages and set config once packages are resolved (#746) ([`55088cc`](https://github.com/release-change/release-change/commit/55088cc3706ba18cb262e73cf5a3fe366df52317))

---

**Full changelog:** [`v0.5.3...v0.5.4`](https://github.com/release-change/release-change/compare/v0.5.3...v0.5.4)

## 0.5.3

### Patch changes

- **github:** use token provided by `RELEASE_TOKEN` env variable to create pull request ([`28b18ca`](https://github.com/release-change/release-change/commit/28b18ca094d224be2f10d2fba8845118c8372210))

---

**Full changelog:** [`v0.5.2...v0.5.3`](https://github.com/release-change/release-change/compare/v0.5.2...v0.5.3)

## 0.5.2

### Patch changes

- **github:** only send pull request number in response data ([`21cb0b2`](https://github.com/release-change/release-change/commit/21cb0b228321f7c2683caab5a37543f2fb91be32))
- **github:** only check if `data` property is provided ([`4d5587d`](https://github.com/release-change/release-change/commit/4d5587d174171e301d43367262aac30aff0fc272))

---

**Full changelog:** [`v0.5.1...v0.5.2`](https://github.com/release-change/release-change/compare/v0.5.1...v0.5.2)

## 0.5.1

### Patch changes

- **github:** do not skip CI on release pull requests ([`eea0cb4`](https://github.com/release-change/release-change/commit/eea0cb4a915c8dc0b1c598111c42e918c9c8655f))

---

**Full changelog:** [`v0.5.0...v0.5.1`](https://github.com/release-change/release-change/compare/v0.5.0...v0.5.1)

## 0.5.0

### Minor changes

- **github:** enable auto-merge for release pull requests ([`273b6d8`](https://github.com/release-change/release-change/commit/273b6d88591bd4078cddc7639759aa863bc7abd0))
- **github:** implement request for repository merge options ([`dc9528e`](https://github.com/release-change/release-change/commit/dc9528ea20bb8870ca5796a46ce89188f50ea638))

### Patch changes

- **github:** parse repo URL before parsing pathname (#681) ([`3c3c034`](https://github.com/release-change/release-change/commit/3c3c034ae4b1cd3507471a2fabb2bf5ef5a0013c))
- **github:** fix property name for variables sent to GitHub GraphQL API ([`94445d8`](https://github.com/release-change/release-change/commit/94445d882be1f6675f8ee0544e26082fd9b28b12))
- **github:** define commit explicitly when enabling auto-merge with merge or squash method ([`9e7f573`](https://github.com/release-change/release-change/commit/9e7f573aa55db23c919d83ed5ed8d7f542a9c462))

---

**Full changelog:** [`v0.4.1...v0.5.0`](https://github.com/release-change/release-change/compare/v0.4.1...v0.5.0)

## 0.4.1

### Patch changes

- **get-packages:** stop throwing an error when no `packages` field is found in `pnpm-workspace.yaml` (#655) ([`79f5bad`](https://github.com/release-change/release-change/commit/79f5badfc33dd5dfe8850fa36f45410475654503))

---

**Full changelog:** [`v0.4.0...v0.4.1`](https://github.com/release-change/release-change/compare/v0.4.0...v0.4.1)

## 0.4.0

### Minor changes

- use new GitHub API version ([`183fa7c`](https://github.com/release-change/release-change/commit/183fa7c5c9f79d8f412ddacd8a9d62c45db74123))

---

**Full changelog:** [`v0.3.1...v0.4.0`](https://github.com/release-change/release-change/compare/v0.3.1...v0.4.0)

## 0.3.1

### Patch changes

- **shared:** return both stdout and stderr when a command results in a non-zero status ([`943fcee`](https://github.com/release-change/release-change/commit/943fcee4a17cdbf2e59736a32328967b742d9362))

---

**Full changelog:** [`v0.3.0...v0.3.1`](https://github.com/release-change/release-change/compare/v0.3.0...v0.3.1)

## 0.3.0

### Minor changes

- **release:** delete release branch when release fails and needs rollback ([`40820d5`](https://github.com/release-change/release-change/commit/40820d56aeb7359e2e32c98f5754381e14fe8f72))

### Patch changes

- **release:** create the pull request after release notes ([`a6b66b1`](https://github.com/release-change/release-change/commit/a6b66b16b313f009121048dab3198ae385a5ecb9))
- **release:** fix `git push` command condition ([`bad4da7`](https://github.com/release-change/release-change/commit/bad4da78b2af9fcb549821763428eb903c5726fd))
- **release:** rollback commits and remove Git tags when release notes creation fails ([`eb2a507`](https://github.com/release-change/release-change/commit/eb2a50745ddbd0241558a1beef9123cc516f9748))

---

**Full changelog:** [`v0.2.0...v0.3.0`](https://github.com/release-change/release-change/compare/v0.2.0...v0.3.0)

## 0.2.0

### Minor changes

- **cli:** require Git version from 2.23.0 instead of 2.48.1 ([`b610cca`](https://github.com/release-change/release-change/commit/b610cca53035c9ff378e606ec6c2e8096daabd05))

---

**Full changelog:** [`v0.1.6...v0.2.0`](https://github.com/release-change/release-change/compare/v0.1.6...v0.2.0)

## 0.1.6

### Patch changes

- **github:** use POST method and issue entrypoint for labels ([`cfba964`](https://github.com/release-change/release-change/commit/cfba9643e55241d222e2ddb9aacf7d0685fb126c))

---

**Full changelog:** [`v0.1.5...v0.1.6`](https://github.com/release-change/release-change/compare/v0.1.5...v0.1.6)

## 0.1.5

### Patch changes

- **git:** add `@v` delimiter to get latest valid tag for package ([`9ad4de8`](https://github.com/release-change/release-change/commit/9ad4de8ab6ebc326807a86feb25ba26c02854dd9))
- **commit-analyser:** add `/` to package path string to match against modified file ([`b39d822`](https://github.com/release-change/release-change/commit/b39d822d21d0e11a4169783e0f8288cc00e8ebc3))
- **github:** remove end assertion ([`e134614`](https://github.com/release-change/release-change/commit/e1346143514bb0a21b4d240ebe5af47739717a85))

---

**Full changelog:** [`v0.1.4...v0.1.5`](https://github.com/release-change/release-change/compare/v0.1.4...v0.1.5)

## 0.1.4

### Patch changes

- **shared:** force patch to benefit all packages from refactoring ([`7dcaf69`](https://github.com/release-change/release-change/commit/7dcaf696d5afed1f2e76da9615de6de01ee1afbc))

---

**Full changelog:** [`v0.1.3...v0.1.4`](https://github.com/release-change/release-change/compare/v0.1.3...v0.1.4)

## 0.1.3


## 0.1.2

### Patch changes

- **git:** remove `--merged` and remote branch when getting all tags ([`5a16cea`](https://github.com/release-change/release-change/commit/5a16cea83f7acce7226efa646851d54b83b5a669))

---

**Full changelog:** [`v0.1.1...v0.1.2`](https://github.com/release-change/release-change/compare/v0.1.1...v0.1.2)

## 0.1.1

### Patch changes

- **cli:** use `cli` package manifest for workspace version and required Node versions ([`09ee7a5`](https://github.com/release-change/release-change/commit/09ee7a51b66ee3497be5c614a63ef79122ac1bea))
- **shared:** fix value of workspace name ([`cb757e8`](https://github.com/release-change/release-change/commit/cb757e88474f68d19167de7bcb6a7027c5f72020))

---

**Full changelog:** [`v0.1.0...v0.1.1`](https://github.com/release-change/release-change/compare/v0.1.0...v0.1.1)

## 0.1.0

### Minor changes

- **npm:** enable publishing package to NPM ([`d48ff11`](https://github.com/release-change/release-change/commit/d48ff11a708df6a7050593106235e35fd472f21b))
- **release:** enable running commands to release next release ([`74c0a6b`](https://github.com/release-change/release-change/commit/74c0a6baaa98ea7989a2f6111a28c3a76cb20f88))
- **semver:** add function to check range comparator intersection ([`68f20df`](https://github.com/release-change/release-change/commit/68f20dfc5f767c6044d4c4ed5230811780ef8a16))
- **semver:** add functions to simplify a range ([`891dc91`](https://github.com/release-change/release-change/commit/891dc91429669d1b9934946f55b0b5bdeda9d5d9))
- **semver:** add functions to check if a subrange is a subset of a range ([`6886d1b`](https://github.com/release-change/release-change/commit/6886d1b1faf950e4ca55e75f452f3af762763e73))
- **semver:** add functions to check if a version is outside the bounds of the range ([`910d8d9`](https://github.com/release-change/release-change/commit/910d8d94bd65d5d43140ee4df3874cf150bf4c2f))
- **semver:** add function to get the lowest version which can match a range ([`8788d71`](https://github.com/release-change/release-change/commit/8788d719dbb1ddadb42289bddf523f10e72ff68e))
- **semver:** add functions to get min and max versions satisfying range ([`061eba3`](https://github.com/release-change/release-change/commit/061eba342a657368d6ced81428b01a0f27140bbc))
- **semver:** add functions to validate a range ([`9f14663`](https://github.com/release-change/release-change/commit/9f14663d9cfe29cb348813bfbbd8fdf5935ed360))
- **semver:** accept `null` and `undefined` in `Range` constructor and throw an error ([`8c79617`](https://github.com/release-change/release-change/commit/8c79617346c61634d7a4e68c32ef8c4b52b4733b))
- **semver:** add functions to show the difference between two versions ([`a8d41fc`](https://github.com/release-change/release-change/commit/a8d41fc280af4aa9ea4fecd76ac85768194604d4))
- **semver:** add functions to sort versions lists ([`62485d9`](https://github.com/release-change/release-change/commit/62485d99031b94433cb6af28148c72b2b5c37765))
- **semver:** add functions to compare two versions including builds ([`19e9511`](https://github.com/release-change/release-change/commit/19e9511466f77d9b51e7f12e5de4c191ead330b8))
- **semver:** add function to clean a version string ([`b513444`](https://github.com/release-change/release-change/commit/b51344436d7756d9d032f3bc115a183d31908b50))
- **semver:** remove build from `version` property of `Semver` object ([`5524917`](https://github.com/release-change/release-change/commit/5524917e793ac5db8f04ed7e54dedde370b81614))
- **semver:** add functions to compare two versions in loose mode ([`b089db6`](https://github.com/release-change/release-change/commit/b089db6b7c78bbbc3d796b67ee0efcdb957dd37b))
- **semver:** add functions to reverse compare two versions ([`204b240`](https://github.com/release-change/release-change/commit/204b240b42aacb21db1ee8d4ee3713e646acca2e))
- **semver:** add functions to get patch from version ([`bf825d4`](https://github.com/release-change/release-change/commit/bf825d439fe1434e877c9a79891cb2345c5e1d3d))
- **semver:** add functions to get minor from version ([`ffb9a31`](https://github.com/release-change/release-change/commit/ffb9a313a1ba9382e0bce178445634548c06f8e6))
- **semver:** add functions to get major from version ([`f25b537`](https://github.com/release-change/release-change/commit/f25b537db44b70181679ebaad125a48e32c2f6c9))
- **github:** enhance the way errors are displayed in fail comments ([`8cfd976`](https://github.com/release-change/release-change/commit/8cfd9767a47588c519492132486008ee8b7cdac8))
- **github:** collect errors thrown and display them in fail comments ([`4fbb306`](https://github.com/release-change/release-change/commit/4fbb30649bbf6427902e319c71f06abe43503eb6))
- **git:** remove Git tags remotely when the release fails ([`25523bd`](https://github.com/release-change/release-change/commit/25523bdfa95ddcae8fe7fea8fa901a9acb5440e9))
- **github:** log response headers for debugging purposes ([`5fc788e`](https://github.com/release-change/release-change/commit/5fc788e6dc76262180999249ed630b491d5ed3a2))
- **shared:** fill `cause` property in `Error` object when an error is thrown ([`32e6352`](https://github.com/release-change/release-change/commit/32e63520bcf2524e4b76599930337c83b0ce6013))
- **github:** prepare tagging pull requests and issues with labels telling the release ([`4dc2d26`](https://github.com/release-change/release-change/commit/4dc2d267181d1eeaedb14575c8e6ca185b2b9e15))
- **github:** close issues related to commit ([`bf22cfd`](https://github.com/release-change/release-change/commit/bf22cfda8ce494b2ebb7b80f7ae7844486cccd9a))
- **github:** prepare fail comment posting ([`3357c50`](https://github.com/release-change/release-change/commit/3357c50a1901f57eafe70bc46b52b6beb2bf691c))
- **github:** prepare success comment posting ([`5e222e5`](https://github.com/release-change/release-change/commit/5e222e5853cd634a9b449c2cdf4fe5d9c50dfa22))
- **shared:** make `releaseInfos` property mandatory in context object ([`a27c22b`](https://github.com/release-change/release-change/commit/a27c22b58ae588ceb02875c01911b92c9cba16aa))
- **github:** populate `context.references` with Git tags associated to found PRs and issues ([`7cf1cdd`](https://github.com/release-change/release-change/commit/7cf1cdded6985c96f1f403a4048bbcfd847249ed))
- **commit-analyser:** get Git tags associated to a commit ([`689bd7a`](https://github.com/release-change/release-change/commit/689bd7acf1359ab542619e7ebacd62646cd8ff5f))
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
- **shared:** make `runCommand()` able to pass options ([`525482c`](https://github.com/release-change/release-change/commit/525482c46d65e16b5a227e69a4539527f2327917))
- **npm:** prepare package publishing and publish only after push step ([`2884d45`](https://github.com/release-change/release-change/commit/2884d45c3a7444d6f9f527c89c446bea4ffc5c55))
- **npm:** prepare publication to NPM registry ([`9b36f14`](https://github.com/release-change/release-change/commit/9b36f142a08c88dc329e9c625e19793dc69d1fad))
- **release-notes-generator:** prepare release notes creation ([`4a341d4`](https://github.com/release-change/release-change/commit/4a341d469b81290386586424c16efbd64cda826e))
- **git:** export `push` ([`d0eb39d`](https://github.com/release-change/release-change/commit/d0eb39daaaaa94cbc34b46f83358912e0e4b3246))
- **git:** prepare push ([`dae72e2`](https://github.com/release-change/release-change/commit/dae72e2cebf74c4988b76a3d90ecea4bb8fd4652))
- **shared:** add the run command as the error cause ([`d3c3f33`](https://github.com/release-change/release-change/commit/d3c3f33244d26f7d18a91efd93e0d5a935a71cf5))
- **release-notes-generator:** prepare release notes for each package ([`dd75434`](https://github.com/release-change/release-change/commit/dd7543472266c7f6db311ae067b8d179f1fb622b))
- **release:** include package path in last and next releases ([`e1efad2`](https://github.com/release-change/release-change/commit/e1efad28960ff38b81c765e7e14f5aefd690ad83))
- **commit-analyser:** tell whether the parsed commit is a merge commit ([`40ad044`](https://github.com/release-change/release-change/commit/40ad044bc0b4919c87d244ac7089ca1bee3f46cf))
- **git:** prepare Git tag creation ([`268dbf3`](https://github.com/release-change/release-change/commit/268dbf34d46b9f603f57e661dd3408b4569c7d06))
- **release:** prepare file update commits ([`49a2761`](https://github.com/release-change/release-change/commit/49a2761071aedb342b3c2d28f84ff595eea7eec0))
- **release:** prepare lock file update ([`72482b8`](https://github.com/release-change/release-change/commit/72482b80a0bafec10cc0c0ff7ea497f7757c7a62))
- **github:** get PRs and issues related to commits ([`2bc6bf5`](https://github.com/release-change/release-change/commit/2bc6bf5a98611cbd0e98138de0d8383704500f84))
- **commit-analyser:** include commit sha and commit body when parsing ([`c7f35db`](https://github.com/release-change/release-change/commit/c7f35db5213ff520801c9e626006670b7c1ae8f0))
- **config:** do not check remote repository URL any longer ([`33b096b`](https://github.com/release-change/release-change/commit/33b096b79b6613987206833870101dcf70e34ce9))
- **cli:** manage remote Git repo name with CLI flag or config file ([`9e7f21f`](https://github.com/release-change/release-change/commit/9e7f21fbd400bcf80358748b28a115f08d530221))
- **logger:** enable message logging without any formatting ([`cef13b2`](https://github.com/release-change/release-change/commit/cef13b2d2f6d102252e2ccad4788bb342c21fdc8))
- **cli:** set next release considering each package to release in a monorepo context ([`3f88b05`](https://github.com/release-change/release-change/commit/3f88b05fc623051c11f6b4128842697fe938d607))
- **commit-analyser:** get release type for each package, considering internal dependencies ([`c67054c`](https://github.com/release-change/release-change/commit/c67054cbfa33c752d18181383bed7f1d34bc1e46))
- **commit-analyser:** parse commits taking monorepo contexts into account ([`041d0bf`](https://github.com/release-change/release-change/commit/041d0bf253a1586c21e570db384ca0c9bd01f2a6))
- **cli:** set last release for each package ([`c275869`](https://github.com/release-change/release-change/commit/c275869598ce3637d538823924d07b0d2e8dce63))
- **git:** take monorepos into account in regex ([`ee4486a`](https://github.com/release-change/release-change/commit/ee4486abbbe8aa18f29e3995a54b9490745c0e2d))
- **git:** sort all tags based on creation date ([`7b9e51d`](https://github.com/release-change/release-change/commit/7b9e51da08fd17e4482d05d4b9736a7a91f37aed))
- **get-packages:** get the package name for each package found ([`390d3a2`](https://github.com/release-change/release-change/commit/390d3a2cb1fa9bebad5adb743efc49f0dde91d21))
- **git:** include the list of changed files in a monorepo context ([`b59f717`](https://github.com/release-change/release-change/commit/b59f7171050757a1e5c80c93eb93f309820e55c8))
- **get-packages:** add multi-package detection for monorepos ([`f928dd0`](https://github.com/release-change/release-change/commit/f928dd07283522cb8f0d2e35f498b8210a19c229))
- **semver:** add `semver` package ([`ec8d180`](https://github.com/release-change/release-change/commit/ec8d1802451de45d884d65d4fcad992c9e5caafb))
- **ci:** check CI environment ([`16082b0`](https://github.com/release-change/release-change/commit/16082b08c29d4aedd7caa666d397de30a61ba1c7))
- **release:** set next release ([`96c4b27`](https://github.com/release-change/release-change/commit/96c4b274a1e4dd2d32226236d3670d728e8762dc))
- **commit-analyser:** get release type from commits ([`88b11c0`](https://github.com/release-change/release-change/commit/88b11c09d9e2ed263eb9908aedcf5f391f31b5b9))
- **commit-analyser:** parse commit and set release type ([`620b39c`](https://github.com/release-change/release-change/commit/620b39c91928fe3199375e273a88003bf9600863))
- **git:** get commits since last release or the beginning ([`1cdef4e`](https://github.com/release-change/release-change/commit/1cdef4edf727e6c682f782bc46d6f7f4b204bfce))
- **git:** get commits since last release or the beginning ([`5ff1d0c`](https://github.com/release-change/release-change/commit/5ff1d0c3f972270a001939746a54de42fc8225ce))
- **release:** set last release ([`08a2eba`](https://github.com/release-change/release-change/commit/08a2ebaf8d959c900657f78fb8bf16a2f2ef9d67))
- **git:** get all tags ([`2735962`](https://github.com/release-change/release-change/commit/27359628c0860299999d97b61079b1b42f08b94f))
- **config:** add remote repo name ([`9d9d9de`](https://github.com/release-change/release-change/commit/9d9d9de475287781c9119be8b6435ed74a26c1d3))
- **config:** add remote repo name ([`a4ce04b`](https://github.com/release-change/release-change/commit/a4ce04b7b0433b3032ed0574b93dbf2d06c0917e))
- **git:** always fill `context.branch` ([`5ff1a8b`](https://github.com/release-change/release-change/commit/5ff1a8bfcdb8cdf70c988cc2d91eb8ff89c0e049))
- **config:** log environment variables in debug mode ([`6611094`](https://github.com/release-change/release-change/commit/6611094a148b0cf0968a255d1e04e7f3494d7988))
- **cli:** add step checking push permissions ([`a29dc30`](https://github.com/release-change/release-change/commit/a29dc308296c31f36563ba2631d0a3a4ee4aa346))
- **git:** check push permissions ([`63cecaf`](https://github.com/release-change/release-change/commit/63cecafcc0b598139e54f455d2e2624383fad1f0))
- **git:** check if the branch is up to date ([`d58e8b4`](https://github.com/release-change/release-change/commit/d58e8b4737ea8d1a99d254664deb95546a0f8b33))
- **git:** get remote name defined for remote repository ([`f819de2`](https://github.com/release-change/release-change/commit/f819de22f8824e6a5b88a7dcdcebd260a8db715f))
- **git:** check authorisation to push commits ([`6b34ae3`](https://github.com/release-change/release-change/commit/6b34ae36cb04802da4660da97d36846fd63f2e8e))
- **config:** use SSH or HTTPS protocol for repository URL ([`0d7c625`](https://github.com/release-change/release-change/commit/0d7c62553a8685671169dc0c81e506d17a2e762a))
- **config:** get the repository URL from the project root package or the remote repo ([`80cd705`](https://github.com/release-change/release-change/commit/80cd7051704146a9581e8964884f81e665f36417))
- **git:** check current branch ([`15614e0`](https://github.com/release-change/release-change/commit/15614e00748c6bd2fd151acf26f44e3079291e2d))
- **git:** check whether it is a git repository or not ([`326e098`](https://github.com/release-change/release-change/commit/326e098686c4cc3adfe7f1a5932e3516c901df05))
- **logger:** add logging for debug mode ([`7a70d20`](https://github.com/release-change/release-change/commit/7a70d20911aeca6d43726183662e5b8356161e15))
- **cli:** set initial steps for CLI running ([`6e10af2`](https://github.com/release-change/release-change/commit/6e10af27049150b4782c6ac77c720cfdb36d0fab))
- **config:** get config ([`8da65ae`](https://github.com/release-change/release-change/commit/8da65ae4bfb83512a221b3f0fea443488d41744a))
- **logger:** implement custom logs to the console ([`de9de53`](https://github.com/release-change/release-change/commit/de9de53c0081d7cf7dc846345e951c97ad65ca09))

### Patch changes

- **github:** exclude version release commits from filtered commits ([`6e4d821`](https://github.com/release-change/release-change/commit/6e4d821d6c2410ae2e5da2f140d6145489e68baf))
- **github:** remove URI component encoding ([`4d2441e`](https://github.com/release-change/release-change/commit/4d2441ebb27de87f3499f08513d9a0d7f78ef254))
- **commit-analyser:** keep existing release types for each package ([`6a05aa6`](https://github.com/release-change/release-change/commit/6a05aa63725457f3842aa9a0cf4fb56319154f39))
- **release:** add blank line at the end of the updated file ([`20981e8`](https://github.com/release-change/release-change/commit/20981e897f71dae8f4b9a1cd05c5e82eed0008ed))
- **release:** use Git tag pattern to validate version from Git tag ([`bc72efb`](https://github.com/release-change/release-change/commit/bc72efb76a77f208aa7ca8d30dea909fa9016d73))
- **release:** put root package in last position in next release set ([`8e207ad`](https://github.com/release-change/release-change/commit/8e207ad615741f375013c4b01f2cecd2852ed149))
- **release-notes-generator:** set `make_latest` value as a string ([`38cc26f`](https://github.com/release-change/release-change/commit/38cc26f9c70f3a1060176d5839a51c991049b240))
- **semver:** use an empty string if the operator is undefined in loose mode ([`4b6a81f`](https://github.com/release-change/release-change/commit/4b6a81f9a279e5491903b3277d49afe8be05b2f3))
- **semver:** fix range parsing with build and X-ranges ([`f99b995`](https://github.com/release-change/release-change/commit/f99b9954f8669c5caf985b0663bf218324375a48))
- **semver:** add exports for version and reverse comparison functions ([`1497e6d`](https://github.com/release-change/release-change/commit/1497e6dc0534de8be850fe7ff8f8fb408d4335bb))
- **semver:** fix regex to consider the `v=` pattern in loose mode ([`9809a90`](https://github.com/release-change/release-change/commit/9809a9065d513fafe586cdb6f69a2e5a085dcac0))
- **github:** display the same error on a fail comment once ([`7ab1db9`](https://github.com/release-change/release-change/commit/7ab1db9772f51ded75b50c95923619be5f36ec6f))
- **github:** fix response header display in logs ([`4c8ec6b`](https://github.com/release-change/release-change/commit/4c8ec6b15c2f0f48eeedea5aa8520baf0aa6f0e1))
- **github:** fix the way JSON is consumed ([`bea7e6a`](https://github.com/release-change/release-change/commit/bea7e6ab5bccd57c88b3fba8a28349ae794cde53))
- **git:** fix returned exit code ([`3058a5d`](https://github.com/release-change/release-change/commit/3058a5d9306eeef7dc34144ed7ad12a10fcd29c3))
- **github:** add MIME type to requests using `POST` and `PATCH` methods ([`406f71d`](https://github.com/release-change/release-change/commit/406f71da8af21c85af926f4c1291566298653a20))
- **github:** enhance GitHub API response log debug ([`0ce542f`](https://github.com/release-change/release-change/commit/0ce542f501c967978692bedaf01eb717e057867a))
- **git:** fill `cause` property in `Error` object when an error is thrown ([`4a22bee`](https://github.com/release-change/release-change/commit/4a22bee12ca50f191946b7905f3aa46a503e283f))
- **release:** check if lock file exists before running `(p)npm install` ([`b63229a`](https://github.com/release-change/release-change/commit/b63229a30a8d605073e4b21ca8a30557edae5050))
- **git:** throw error when the `git push` command fails ([`91ddf7c`](https://github.com/release-change/release-change/commit/91ddf7cef91589cad7408cf02e635f367df02fd3))
- **release:** consider package path when setting path to file to restore ([`c459bb2`](https://github.com/release-change/release-change/commit/c459bb2cd707c1cff0625ad798277c4ba30f636c))
- **release:** check if lock file exists before adding it to `git add` command ([`ad67a76`](https://github.com/release-change/release-change/commit/ad67a7688d4203e7e629e796b4f33ef5391bb08e))
- **release:** cancel commits and remove Git tags when `git add` or `git commit` fail ([`02993c8`](https://github.com/release-change/release-change/commit/02993c89e048068de88c6b85e0184be762eebe4e))
- **release:** add error throwing on error with `git add` and/or `git commit` ([`f3e7e04`](https://github.com/release-change/release-change/commit/f3e7e043f94aaa3e084ca3f60b4161c0ec7750c0))
- **github:** isolate log messages displaying no pull requests and issues found ([`6f73fb6`](https://github.com/release-change/release-change/commit/6f73fb6fce143ef95cb4ba4257361a5b37da29fd))
- **github:** merge pull request and issue references sharing the same number together ([`0ce0b85`](https://github.com/release-change/release-change/commit/0ce0b8553e247d8d14a3cdea75953fd38fcfddfc))
- **github:** fix regular expression looking for issue IDs ([`0fe0781`](https://github.com/release-change/release-change/commit/0fe0781522a7708ff3bcb423fa0f0b85c5ccc484))
- **github:** access `sha` property ([`c400be5`](https://github.com/release-change/release-change/commit/c400be580b396c81372b554e740be08e666f404a))
- **logger:** separate normal scope from debug scope ([`01a6b81`](https://github.com/release-change/release-change/commit/01a6b81ce1b53ba4f054786214802bc8c4037820))
- **release-notes-generator:** prepare root package release notes with all internal packages commits ([`59e1339`](https://github.com/release-change/release-change/commit/59e1339974fedc8802cfe8c5215ee942d0a76668))
- **cli:** display Git incompatible version found using `version` property or `null` ([`f932593`](https://github.com/release-change/release-change/commit/f932593409606190edf1945d4e7331d7dc2033a0))
- **npm:** pass the path of the current package as current working directory ([`7663622`](https://github.com/release-change/release-change/commit/7663622a43f0aa25997354c8dbd15ecdb1ec8104))
- **npm:** add `--no-git-checks` when pnpm is used ([`7418f98`](https://github.com/release-change/release-change/commit/7418f985dedc5244ac2efdedb91b11d4c317acb9))
- enhance error catching from commands run ([`3a67df5`](https://github.com/release-change/release-change/commit/3a67df58562108cc18baca87fe03b1b6ffac095e))
- **release:** add exit code in case the pathname is not found ([`cfd9eed`](https://github.com/release-change/release-change/commit/cfd9eed163fb42c64ffcd9c163e4462553cec335))
- **release:** display root when package name is an empty string ([`f0c9a2a`](https://github.com/release-change/release-change/commit/f0c9a2ae78d036bbe7d329c9c715e5369857ec0b))
- **github:** iterate on commit shas seuqentially ([`16c4eb0`](https://github.com/release-change/release-change/commit/16c4eb05430d7006852651691544f4e121fc8f24))
- **github:** add exit codes when errors are thrown ([`5d7bc7a`](https://github.com/release-change/release-change/commit/5d7bc7ad4ef74da37a6ed6b6b38708e9eaa0d67c))
- **github:** do not throw any errors when `stderr` is filled in a zero-status context ([`46a0c44`](https://github.com/release-change/release-change/commit/46a0c4436399ca32a13b586fe5ae36c763a4f57a))
- **cli:** fix separator for Git tag packages other than root ([`c64e130`](https://github.com/release-change/release-change/commit/c64e130711f9d3308897c051663c9fe6b12fdf53))
- **cli:** fix path to `package.json` file ([`27f2e11`](https://github.com/release-change/release-change/commit/27f2e117721bcf71b50a1c232bb5c1d886e6b667))
- **git:** fix the `--sort` option ([`0d856de`](https://github.com/release-change/release-change/commit/0d856de6a0a3336635186e3f7f2abcacc81b9744))
- **get-packages:** make regular expression accept patterns in double quotes ([`5a50c1f`](https://github.com/release-change/release-change/commit/5a50c1fb61b2e54f4b53d1b8a8ad257e8542a99a))
- **get-packages:** add more ways of checking the package manager used ([`fd2513e`](https://github.com/release-change/release-change/commit/fd2513ec2bd63a8230f31bcfd0efd253833a3a7e))
- **deps:** update dependency semver to v7.7.2 (#172) ([`acc261c`](https://github.com/release-change/release-change/commit/acc261c96616dc0a78a7a8456844139bdceba530))
- **git:** throw error if `git push --dry-run --no-verify` command returns a non-zero status ([`45f95a2`](https://github.com/release-change/release-change/commit/45f95a24e0e1dd2361638591bff3a63ff2d6a424))
- **ci:** replace immediate exit by a return `false` ([`d231305`](https://github.com/release-change/release-change/commit/d23130596b996019065d367a4064d82a46407b1c))
- **ci:** exit process immediately when the run is triggered by a pull request ([`e80ca40`](https://github.com/release-change/release-change/commit/e80ca405aa12d733977765b7bc2c3df2ed478f1e))
- **git:** exit process immediately when Git returns an error or a non-zero status ([`544d371`](https://github.com/release-change/release-change/commit/544d3714833a1997fbe0b205ddd0d8cf610dbc06))
- fix logger mocked variable ([`951db32`](https://github.com/release-change/release-change/commit/951db3284ea558789e56376c6474b44d39c383d3))
- **git:** wrap `runCommand` with a `Promise` object ([`8d6c661`](https://github.com/release-change/release-change/commit/8d6c661293e5db713c3897fa2ecc944a56e40882))
- **git:** fix regex separator ([`2ded19f`](https://github.com/release-change/release-change/commit/2ded19f94ecb932a0d990c9bbb4aae68fa26e4a0))
- **deps:** update dependency semver to v7.7.1 (#14) ([`4859e06`](https://github.com/release-change/release-change/commit/4859e068e9397528d54905990f9a5e6b9ab2ae11))
