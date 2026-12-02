import { assert, describe, it } from "vitest";

import { describeReleases } from "../src/describe-releases.js";
import {
  mockedContextWithNextRelease,
  mockedContextWithNextReleaseInMonorepo
} from "./fixtures/mocked-context.js";
import { mockedSuccessComments } from "./fixtures/mocked-success-comments.js";

describe.each(mockedSuccessComments)(
  "for $type and reference $reference",
  ({
    isMonorepo,
    nextRelease,
    reference,
    releaseInfos,
    expectedDirectDescription,
    expectedDependentDescription
  }) => {
    const { gitTags, dependentGitTags } = reference;
    const context = isMonorepo
      ? mockedContextWithNextReleaseInMonorepo
      : mockedContextWithNextRelease;
    it("should return the description of the direct releases", () => {
      assert.deepEqual(
        describeReleases(gitTags, { ...context, releaseInfos }),
        expectedDirectDescription
      );
    });
    if (isMonorepo) {
      it("should return the description of the dependent releases", () => {
        assert.deepEqual(
          describeReleases(
            dependentGitTags ?? [],
            { ...mockedContextWithNextReleaseInMonorepo, nextRelease, releaseInfos },
            true
          ),
          expectedDependentDescription
        );
      });
    }
  }
);
