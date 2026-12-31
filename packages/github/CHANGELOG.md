# @release-change/github

## 0.8.2

### Patch changes

- use exit code 1 instead of HTTP status ([`882c9dc`](https://github.com/release-change/release-change/commit/882c9dcaa7863102557af960b22765d6837f0dad))
- **github:** throw error when request is rejected ([`55941d2`](https://github.com/release-change/release-change/commit/55941d27ab8331c10208168d67a01ebf4f9d34e5))
- **github:** announce warning if both data and errors and sent by GraphQL ([`091bcd1`](https://github.com/release-change/release-change/commit/091bcd1fd1896e83ca1fedb64fbe2968c2c535cc))
- **shared:** expurgate secrets ([`fafce45`](https://github.com/release-change/release-change/commit/fafce45dd542351eb483cb57eb2ef277b8c1508a))

### Dependencies updates

- [@release-change/ci@0.5.5](https://github.com/release-change/release-change/tree/@release-change/ci@0.5.5/packages/ci)
- [@release-change/config@0.5.5](https://github.com/release-change/release-change/tree/@release-change/config@0.5.5/packages/config)
- [@release-change/commit-analyser@0.5.6](https://github.com/release-change/release-change/tree/@release-change/commit-analyser@0.5.6/packages/commit-analyser)
- [@release-change/git@0.7.4](https://github.com/release-change/release-change/tree/@release-change/git@0.7.4/packages/git)
- [@release-change/logger@0.5.4](https://github.com/release-change/release-change/tree/@release-change/logger@0.5.4/packages/logger)
- [@release-change/shared@0.5.4](https://github.com/release-change/release-change/tree/@release-change/shared@0.5.4/packages/shared)

---

**Full changelog:** [`@release-change/github@0.8.1...@release-change/github@0.8.2`](https://github.com/release-change/release-change/compare/@release-change/github@0.8.1...@release-change/github@0.8.2)

## 0.8.1

### Patch changes

- **git:** create Git tags without `v` for scoped packages in monorepo ([`ac553bd`](https://github.com/release-change/release-change/commit/ac553bd208bfb20a7a6f2967c02f07d4c248a6c8))

### Dependencies updates

- [@release-change/ci@0.5.4](https://github.com/release-change/release-change/tree/@release-change/ci@0.5.4/packages/ci)
- [@release-change/config@0.5.4](https://github.com/release-change/release-change/tree/@release-change/config@0.5.4/packages/config)
- [@release-change/commit-analyser@0.5.5](https://github.com/release-change/release-change/tree/@release-change/commit-analyser@0.5.5/packages/commit-analyser)
- [@release-change/git@0.7.3](https://github.com/release-change/release-change/tree/@release-change/git@0.7.3/packages/git)
- [@release-change/logger@0.5.3](https://github.com/release-change/release-change/tree/@release-change/logger@0.5.3/packages/logger)
- [@release-change/shared@0.5.3](https://github.com/release-change/release-change/tree/@release-change/shared@0.5.3/packages/shared)

---

**Full changelog:** [`@release-change/github@v0.8.0...@release-change/github@0.8.1`](https://github.com/release-change/release-change/compare/@release-change/github@v0.8.0...@release-change/github@0.8.1)

## 0.8.0

### Minor changes

- **release-notes-generator:** add release notes to release pull requests (#873) ([`f1e6fcc`](https://github.com/release-change/release-change/commit/f1e6fcc32dcc32c8f44ab5ae1d84eda3393040a3))

---

**Full changelog:** [`@release-change/github@v0.7.2...@release-change/github@v0.8.0`](https://github.com/release-change/release-change/compare/@release-change/github@v0.7.2...@release-change/github@v0.8.0)

## 0.7.2

### Patch changes

- **github:** list all releases in success comment, including those having only dependencies updates ([`6f5c97d`](https://github.com/release-change/release-change/commit/6f5c97dd14d84b53cc0478c11833d21435e289a1))
- **commit-analyser:** get dependent Git tags and add them to `context.references` ([`185bd13`](https://github.com/release-change/release-change/commit/185bd13ee44ae1472f41dea9e4c38b472bdb80c0))

### Dependencies updates

- [@release-change/ci@0.5.3](https://github.com/release-change/release-change/tree/@release-change/ci@v0.5.3/packages/ci)
- [@release-change/config@0.5.3](https://github.com/release-change/release-change/tree/@release-change/config@v0.5.3/packages/config)
- [@release-change/commit-analyser@0.5.4](https://github.com/release-change/release-change/tree/@release-change/commit-analyser@v0.5.4/packages/commit-analyser)
- [@release-change/git@0.7.2](https://github.com/release-change/release-change/tree/@release-change/git@v0.7.2/packages/git)
- [@release-change/logger@0.5.2](https://github.com/release-change/release-change/tree/@release-change/logger@v0.5.2/packages/logger)
- [@release-change/shared@0.5.2](https://github.com/release-change/release-change/tree/@release-change/shared@v0.5.2/packages/shared)

---

**Full changelog:** [`@release-change/github@v0.7.1...@release-change/github@v0.7.2`](https://github.com/release-change/release-change/compare/@release-change/github@v0.7.1...@release-change/github@v0.7.2)

## 0.7.1

### Dependencies updates

- [@release-change/git@0.7.1](https://github.com/release-change/release-change/tree/@release-change/git@v0.7.1/packages/git)

---

**Full changelog:** [`@release-change/github@v0.7.0...@release-change/github@v0.7.1`](https://github.com/release-change/release-change/compare/@release-change/github@v0.7.0...@release-change/github@v0.7.1)

## 0.7.0

### Minor changes

- **github:** use GitHub user as committer ([`23bc997`](https://github.com/release-change/release-change/commit/23bc997fc337db8aacc4e60706ccc42da995ccd2))
- **github:** get user from token provided by `RELEASE_TOKEN` ([`461d33f`](https://github.com/release-change/release-change/commit/461d33f6b2f306fd63ba872e46248a68f843a8b3))

### Patch changes

- **github:** use GraphQL API to get user ([`165818b`](https://github.com/release-change/release-change/commit/165818bb5a70b4f51bfe33d034c54f17bff4bded))

### Dependencies updates

- [@release-change/git@0.7.0](https://github.com/release-change/release-change/tree/@release-change/git@v0.7.0/packages/git)

---

**Full changelog:** [`@release-change/github@v0.6.3...@release-change/github@v0.7.0`](https://github.com/release-change/release-change/compare/@release-change/github@v0.6.3...@release-change/github@v0.7.0)

## 0.6.3

### Dependencies updates

- [@release-change/ci@0.5.2](https://github.com/release-change/release-change/tree/@release-change/ci@v0.5.2/packages/ci)
- [@release-change/config@0.5.2](https://github.com/release-change/release-change/tree/@release-change/config@v0.5.2/packages/config)
- [@release-change/commit-analyser@0.5.3](https://github.com/release-change/release-change/tree/@release-change/commit-analyser@v0.5.3/packages/commit-analyser)
- [@release-change/git@0.6.3](https://github.com/release-change/release-change/tree/@release-change/git@v0.6.3/packages/git)

---

**Full changelog:** [`@release-change/github@v0.6.2...@release-change/github@v0.6.3`](https://github.com/release-change/release-change/compare/@release-change/github@v0.6.2...@release-change/github@v0.6.3)

## 0.6.2

### Dependencies updates

- [@release-change/commit-analyser@0.5.2](https://github.com/release-change/release-change/tree/@release-change/commit-analyser@v0.5.2/packages/commit-analyser)
- [@release-change/git@0.6.2](https://github.com/release-change/release-change/tree/@release-change/git@v0.6.2/packages/git)

---

**Full changelog:** [`@release-change/github@v0.6.1...@release-change/github@v0.6.2`](https://github.com/release-change/release-change/compare/@release-change/github@v0.6.1...@release-change/github@v0.6.2)

## 0.6.1

### Patch changes

- support Yarn from 4.10.3 ([`e3da27a`](https://github.com/release-change/release-change/commit/e3da27ac62f7708dbdea061d971a01c1d5d91716))

### Dependencies updates

- [@release-change/ci@0.5.1](https://github.com/release-change/release-change/tree/@release-change/ci@v0.5.1/packages/ci)
- [@release-change/config@0.5.1](https://github.com/release-change/release-change/tree/@release-change/config@v0.5.1/packages/config)
- [@release-change/commit-analyser@0.5.1](https://github.com/release-change/release-change/tree/@release-change/commit-analyser@v0.5.1/packages/commit-analyser)
- [@release-change/git@0.6.1](https://github.com/release-change/release-change/tree/@release-change/git@v0.6.1/packages/git)
- [@release-change/logger@0.5.1](https://github.com/release-change/release-change/tree/@release-change/logger@v0.5.1/packages/logger)
- [@release-change/shared@0.5.1](https://github.com/release-change/release-change/tree/@release-change/shared@v0.5.1/packages/shared)

---

**Full changelog:** [`@release-change/github@v0.6.0...@release-change/github@v0.6.1`](https://github.com/release-change/release-change/compare/@release-change/github@v0.6.0...@release-change/github@v0.6.1)

## 0.6.0

### Minor changes

- **node:** add support for Node 26 (#818) ([`30f4554`](https://github.com/release-change/release-change/commit/30f45544ee613f4fee866c43ce00a00414bbc99a))

### Dependencies updates

- [@release-change/ci@0.5.0](https://github.com/release-change/release-change/tree/@release-change/ci@v0.5.0/packages/ci)
- [@release-change/config@0.5.0](https://github.com/release-change/release-change/tree/@release-change/config@v0.5.0/packages/config)
- [@release-change/commit-analyser@0.5.0](https://github.com/release-change/release-change/tree/@release-change/commit-analyser@v0.5.0/packages/commit-analyser)
- [@release-change/git@0.6.0](https://github.com/release-change/release-change/tree/@release-change/git@v0.6.0/packages/git)
- [@release-change/logger@0.5.0](https://github.com/release-change/release-change/tree/@release-change/logger@v0.5.0/packages/logger)
- [@release-change/shared@0.5.0](https://github.com/release-change/release-change/tree/@release-change/shared@v0.5.0/packages/shared)

---

**Full changelog:** [`@release-change/github@v0.5.2...@release-change/github@v0.6.0`](https://github.com/release-change/release-change/compare/@release-change/github@v0.5.2...@release-change/github@v0.6.0)

## 0.5.2

### Dependencies updates

- [@release-change/commit-analyser@0.4.1](https://github.com/release-change/release-change/tree/@release-change/commit-analyser@v0.4.1/packages/commit-analyser)
- [@release-change/git@0.5.1](https://github.com/release-change/release-change/tree/@release-change/git@v0.5.1/packages/git)

---

**Full changelog:** [`@release-change/github@v0.5.1...@release-change/github@v0.5.2`](https://github.com/release-change/release-change/compare/@release-change/github@v0.5.1...@release-change/github@v0.5.2)

## 0.5.1

### Patch changes

- **github:** fix regexp ([`2ee0371`](https://github.com/release-change/release-change/commit/2ee03718c8eeec8cfdb1fb04caca63a3ce54bf2a))

---

**Full changelog:** [`@release-change/github@v0.5.0...@release-change/github@v0.5.1`](https://github.com/release-change/release-change/compare/@release-change/github@v0.5.0...@release-change/github@v0.5.1)

## 0.5.0

### Minor changes

- add support for Yarn ([`ecc8232`](https://github.com/release-change/release-change/commit/ecc82324fb0d0d0d737b7031a6cad1540273f363))

### Dependencies updates

- @release-change/ci@0.4.0
- @release-change/config@0.4.0
- @release-change/commit-analyser@0.4.0
- @release-change/git@0.5.0
- @release-change/logger@0.4.0
- @release-change/shared@0.4.0

---

**Full changelog:** [`@release-change/github@v0.4.2...@release-change/github@v0.5.0`](https://github.com/release-change/release-change/compare/@release-change/github@v0.4.2...@release-change/github@v0.5.0)

## 0.4.2

### Dependencies updates

- @release-change/commit-analyser@0.3.2
- @release-change/git@0.4.2

---

**Full changelog:** [`@release-change/github@v0.4.1...@release-change/github@v0.4.2`](https://github.com/release-change/release-change/compare/@release-change/github@v0.4.1...@release-change/github@v0.4.2)

## 0.4.1

### Dependencies updates

- @release-change/commit-analyser@0.3.1
- @release-change/git@0.4.1

---

**Full changelog:** [`@release-change/github@v0.4.0...@release-change/github@v0.4.1`](https://github.com/release-change/release-change/compare/@release-change/github@v0.4.0...@release-change/github@v0.4.1)

## 0.4.0

### Minor changes

- **ci:** use the right committer name and e-mail ([`1e2ce2d`](https://github.com/release-change/release-change/commit/1e2ce2db23158008530a3b3b45e27744ba77fffb))
- **ci:** add app tool detection to context ([`0031188`](https://github.com/release-change/release-change/commit/0031188d9947b33fa224a2b87739f5ca02f4b35f))

### Dependencies updates

- @release-change/ci@0.3.0
- @release-change/config@0.3.0
- @release-change/commit-analyser@0.3.0
- @release-change/git@0.4.0
- @release-change/logger@0.3.0
- @release-change/shared@0.3.0

---

**Full changelog:** [`@release-change/github@v0.3.4...@release-change/github@v0.4.0`](https://github.com/release-change/release-change/compare/@release-change/github@v0.3.4...@release-change/github@v0.4.0)

## 0.3.4

### Dependencies updates

- @release-change/ci@0.2.1
- @release-change/config@0.2.1
- @release-change/commit-analyser@0.2.2
- @release-change/git@0.3.2

---

**Full changelog:** [`@release-change/github@v0.3.3...@release-change/github@v0.3.4`](https://github.com/release-change/release-change/compare/@release-change/github@v0.3.3...@release-change/github@v0.3.4)

## 0.3.3

### Patch changes

- **github:** use token provided by `RELEASE_TOKEN` env variable to create pull request ([`28b18ca`](https://github.com/release-change/release-change/commit/28b18ca094d224be2f10d2fba8845118c8372210))

---

**Full changelog:** [`@release-change/github@v0.3.2...@release-change/github@v0.3.3`](https://github.com/release-change/release-change/compare/@release-change/github@v0.3.2...@release-change/github@v0.3.3)

## 0.3.2

### Patch changes

- **github:** only send pull request number in response data ([`21cb0b2`](https://github.com/release-change/release-change/commit/21cb0b228321f7c2683caab5a37543f2fb91be32))
- **github:** only check if `data` property is provided ([`4d5587d`](https://github.com/release-change/release-change/commit/4d5587d174171e301d43367262aac30aff0fc272))

---

**Full changelog:** [`@release-change/github@v0.3.1...@release-change/github@v0.3.2`](https://github.com/release-change/release-change/compare/@release-change/github@v0.3.1...@release-change/github@v0.3.2)

## 0.3.1

### Patch changes

- **github:** do not skip CI on release pull requests ([`eea0cb4`](https://github.com/release-change/release-change/commit/eea0cb4a915c8dc0b1c598111c42e918c9c8655f))

---

**Full changelog:** [`@release-change/github@v0.3.0...@release-change/github@v0.3.1`](https://github.com/release-change/release-change/compare/@release-change/github@v0.3.0...@release-change/github@v0.3.1)

## 0.3.0

### Minor changes

- **github:** enable auto-merge for release pull requests ([`273b6d8`](https://github.com/release-change/release-change/commit/273b6d88591bd4078cddc7639759aa863bc7abd0))
- **github:** implement request for repository merge options ([`dc9528e`](https://github.com/release-change/release-change/commit/dc9528ea20bb8870ca5796a46ce89188f50ea638))

### Patch changes

- **github:** parse repo URL before parsing pathname (#681) ([`3c3c034`](https://github.com/release-change/release-change/commit/3c3c034ae4b1cd3507471a2fabb2bf5ef5a0013c))
- **github:** fix property name for variables sent to GitHub GraphQL API ([`94445d8`](https://github.com/release-change/release-change/commit/94445d882be1f6675f8ee0544e26082fd9b28b12))
- **github:** define commit explicitly when enabling auto-merge with merge or squash method ([`9e7f573`](https://github.com/release-change/release-change/commit/9e7f573aa55db23c919d83ed5ed8d7f542a9c462))

---

**Full changelog:** [`@release-change/github@v0.2.1...@release-change/github@v0.3.0`](https://github.com/release-change/release-change/compare/@release-change/github@v0.2.1...@release-change/github@v0.3.0)

## 0.2.1

### Dependencies updates

- @release-change/commit-analyser@0.2.1

---

**Full changelog:** [`@release-change/github@v0.2.0...@release-change/github@v0.2.1`](https://github.com/release-change/release-change/compare/@release-change/github@v0.2.0...@release-change/github@v0.2.1)

## 0.2.0

### Minor changes

- use new GitHub API version ([`183fa7c`](https://github.com/release-change/release-change/commit/183fa7c5c9f79d8f412ddacd8a9d62c45db74123))

### Dependencies updates

- @release-change/ci@0.2.0
- @release-change/config@0.2.0
- @release-change/commit-analyser@0.2.0
- @release-change/logger@0.2.0
- @release-change/shared@0.2.0

---

**Full changelog:** [`@release-change/github@v0.1.5...@release-change/github@v0.2.0`](https://github.com/release-change/release-change/compare/@release-change/github@v0.1.5...@release-change/github@v0.2.0)

## 0.1.5

### Dependencies updates

- @release-change/ci@0.1.3
- @release-change/config@0.1.3
- @release-change/commit-analyser@0.1.4
- @release-change/logger@0.1.3
- @release-change/shared@0.1.3

---

**Full changelog:** [`@release-change/github@v0.1.4...@release-change/github@v0.1.5`](https://github.com/release-change/release-change/compare/@release-change/github@v0.1.4...@release-change/github@v0.1.5)

## 0.1.4

### Patch changes

- **github:** use POST method and issue entrypoint for labels ([`cfba964`](https://github.com/release-change/release-change/commit/cfba9643e55241d222e2ddb9aacf7d0685fb126c))

---

**Full changelog:** [`@release-change/github@v0.1.3...@release-change/github@v0.1.4`](https://github.com/release-change/release-change/compare/@release-change/github@v0.1.3...@release-change/github@v0.1.4)

## 0.1.3

### Patch changes

- **github:** remove end assertion ([`e134614`](https://github.com/release-change/release-change/commit/e1346143514bb0a21b4d240ebe5af47739717a85))

### Dependencies updates

- @release-change/commit-analyser@0.1.3

---

**Full changelog:** [`@release-change/github@v0.1.2...@release-change/github@v0.1.3`](https://github.com/release-change/release-change/compare/@release-change/github@v0.1.2...@release-change/github@v0.1.3)

## 0.1.2

### Dependencies updates

- @release-change/ci@0.1.2
- @release-change/config@0.1.2
- @release-change/commit-analyser@0.1.2
- @release-change/logger@0.1.2
- @release-change/shared@0.1.2

---

**Full changelog:** [`@release-change/github@v0.1.1...@release-change/github@v0.1.2`](https://github.com/release-change/release-change/compare/@release-change/github@v0.1.1...@release-change/github@v0.1.2)

## 0.1.1

### Dependencies updates

- @release-change/ci@0.1.1
- @release-change/config@0.1.1
- @release-change/commit-analyser@0.1.1
- @release-change/logger@0.1.1
- @release-change/shared@0.1.1

---

**Full changelog:** [`@release-change/github@v0.1.0...@release-change/github@v0.1.1`](https://github.com/release-change/release-change/compare/@release-change/github@v0.1.0...@release-change/github@v0.1.1)

## 0.1.0

### Minor changes

- **release:** enable running commands to release next release ([`74c0a6b`](https://github.com/release-change/release-change/commit/74c0a6baaa98ea7989a2f6111a28c3a76cb20f88))
- **github:** enhance the way errors are displayed in fail comments ([`8cfd976`](https://github.com/release-change/release-change/commit/8cfd9767a47588c519492132486008ee8b7cdac8))
- **github:** collect errors thrown and display them in fail comments ([`4fbb306`](https://github.com/release-change/release-change/commit/4fbb30649bbf6427902e319c71f06abe43503eb6))
- **github:** log response headers for debugging purposes ([`5fc788e`](https://github.com/release-change/release-change/commit/5fc788e6dc76262180999249ed630b491d5ed3a2))
- **github:** prepare tagging pull requests and issues with labels telling the release ([`4dc2d26`](https://github.com/release-change/release-change/commit/4dc2d267181d1eeaedb14575c8e6ca185b2b9e15))
- **github:** close issues related to commit ([`bf22cfd`](https://github.com/release-change/release-change/commit/bf22cfda8ce494b2ebb7b80f7ae7844486cccd9a))
- **github:** prepare fail comment posting ([`3357c50`](https://github.com/release-change/release-change/commit/3357c50a1901f57eafe70bc46b52b6beb2bf691c))
- **github:** prepare success comment posting ([`5e222e5`](https://github.com/release-change/release-change/commit/5e222e5853cd634a9b449c2cdf4fe5d9c50dfa22))
- **shared:** make `releaseInfos` property mandatory in context object ([`a27c22b`](https://github.com/release-change/release-change/commit/a27c22b58ae588ceb02875c01911b92c9cba16aa))
- **github:** populate `context.references` with Git tags associated to found PRs and issues ([`7cf1cdd`](https://github.com/release-change/release-change/commit/7cf1cdded6985c96f1f403a4048bbcfd847249ed))
- **logger:** set scope for logger out of debug mode ([`45760a9`](https://github.com/release-change/release-change/commit/45760a991812e502b55e9c98b3f35ca01b94df30))
- **release-notes-generator:** prepare release notes creation ([`4a341d4`](https://github.com/release-change/release-change/commit/4a341d469b81290386586424c16efbd64cda826e))
- **commit-analyser:** tell whether the parsed commit is a merge commit ([`40ad044`](https://github.com/release-change/release-change/commit/40ad044bc0b4919c87d244ac7089ca1bee3f46cf))
- **github:** get PRs and issues related to commits ([`2bc6bf5`](https://github.com/release-change/release-change/commit/2bc6bf5a98611cbd0e98138de0d8383704500f84))

### Patch changes

- **github:** exclude version release commits from filtered commits ([`6e4d821`](https://github.com/release-change/release-change/commit/6e4d821d6c2410ae2e5da2f140d6145489e68baf))
- **github:** remove URI component encoding ([`4d2441e`](https://github.com/release-change/release-change/commit/4d2441ebb27de87f3499f08513d9a0d7f78ef254))
- **github:** display the same error on a fail comment once ([`7ab1db9`](https://github.com/release-change/release-change/commit/7ab1db9772f51ded75b50c95923619be5f36ec6f))
- **github:** fix response header display in logs ([`4c8ec6b`](https://github.com/release-change/release-change/commit/4c8ec6b15c2f0f48eeedea5aa8520baf0aa6f0e1))
- **github:** fix the way JSON is consumed ([`bea7e6a`](https://github.com/release-change/release-change/commit/bea7e6ab5bccd57c88b3fba8a28349ae794cde53))
- **github:** add MIME type to requests using `POST` and `PATCH` methods ([`406f71d`](https://github.com/release-change/release-change/commit/406f71da8af21c85af926f4c1291566298653a20))
- **github:** enhance GitHub API response log debug ([`0ce542f`](https://github.com/release-change/release-change/commit/0ce542f501c967978692bedaf01eb717e057867a))
- **github:** isolate log messages displaying no pull requests and issues found ([`6f73fb6`](https://github.com/release-change/release-change/commit/6f73fb6fce143ef95cb4ba4257361a5b37da29fd))
- **github:** merge pull request and issue references sharing the same number together ([`0ce0b85`](https://github.com/release-change/release-change/commit/0ce0b8553e247d8d14a3cdea75953fd38fcfddfc))
- **github:** fix regular expression looking for issue IDs ([`0fe0781`](https://github.com/release-change/release-change/commit/0fe0781522a7708ff3bcb423fa0f0b85c5ccc484))
- **github:** access `sha` property ([`c400be5`](https://github.com/release-change/release-change/commit/c400be580b396c81372b554e740be08e666f404a))
- **github:** iterate on commit shas seuqentially ([`16c4eb0`](https://github.com/release-change/release-change/commit/16c4eb05430d7006852651691544f4e121fc8f24))
- **github:** add exit codes when errors are thrown ([`5d7bc7a`](https://github.com/release-change/release-change/commit/5d7bc7ad4ef74da37a6ed6b6b38708e9eaa0d67c))
- **github:** do not throw any errors when `stderr` is filled in a zero-status context ([`46a0c44`](https://github.com/release-change/release-change/commit/46a0c4436399ca32a13b586fe5ae36c763a4f57a))

### Dependencies updates

- @release-change/ci@0.1.0
- @release-change/config@0.1.0
- @release-change/commit-analyser@0.1.0
- @release-change/logger@0.1.0
- @release-change/shared@0.1.0
