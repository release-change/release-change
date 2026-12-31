import type { Commit } from "@release-change/shared";

import {
  breakingChangeFooter,
  commitBreakingChangeFooter,
  commitIndent,
  commitKeyValueFooter,
  commitKeyValueFooterWithoutColon,
  commitSplitBody,
  keyValueFooter,
  keyValueFooterWithoutColon,
  majorMessage,
  message,
  minorMessage,
  mockedCommitSample,
  mockedCommitSampleWithBody,
  mockedMajorCommitSample,
  mockedMajorCommitSampleWithBody,
  mockedMajorMergeCommitSample,
  mockedMajorMergeCommitSampleWithBody,
  mockedMergeCommitSample,
  mockedMergeCommitSampleWithBody,
  mockedMinorCommitSample,
  mockedMinorCommitSampleWithBody,
  mockedMinorMergeCommitSample,
  mockedMinorMergeCommitSampleWithBody,
  mockedPatchCommitSample,
  mockedPatchCommitSampleWithBody,
  mockedPatchMergeCommitSample,
  mockedPatchMergeCommitSampleWithBody,
  patchMessage,
  sha
} from "./mocked-commits.js";

export const modifiedFiles = [
  "packages/a/src/some-file.ts",
  "packages/app/[id]/+page.tsx",
  "packages/b/ÉLISEZ-MOI.md",
  "packages/c/my file.md"
];
export const mockedCommitsInMonorepo: { type: string; commit: string; expected: Commit }[] = [
  {
    type: "commit with just a message",
    commit: `${mockedCommitSample}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message,
      body: [],
      footer: [],
      releaseType: null,
      modifiedFiles
    }
  },
  {
    type: "commit with a message and a key/value footer",
    commit: `${mockedCommitSample}\n${commitIndent}\n${commitKeyValueFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message,
      body: [],
      footer: [keyValueFooter],
      releaseType: null,
      modifiedFiles
    }
  },
  {
    type: "commit with a message and a key/value footer without colon",
    commit: `${mockedCommitSample}\n${commitIndent}\n${commitKeyValueFooterWithoutColon}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message,
      body: [],
      footer: [keyValueFooterWithoutColon],
      releaseType: null,
      modifiedFiles
    }
  },
  {
    type: "commit with a message and a breaking change footer",
    commit: `${mockedCommitSample}\n${commitIndent}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message,
      body: [],
      footer: [breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "commit with a message and both footers with colon",
    commit: `${mockedCommitSample}\n${commitIndent}\n${commitKeyValueFooter}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message,
      body: [],
      footer: [keyValueFooter, breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "commit with a message and all the footers",
    commit: `${mockedCommitSample}\n${commitIndent}\n${commitKeyValueFooter}\n${commitKeyValueFooterWithoutColon}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message,
      body: [],
      footer: [keyValueFooter, keyValueFooterWithoutColon, breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "commit with just a message and a body",
    commit: `${mockedCommitSampleWithBody}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message,
      body: commitSplitBody,
      footer: [],
      releaseType: null,
      modifiedFiles
    }
  },
  {
    type: "commit with a message, a body and a key/value footer",
    commit: `${mockedCommitSampleWithBody}\n${commitIndent}\n${commitKeyValueFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message,
      body: commitSplitBody,
      footer: [keyValueFooter],
      releaseType: null,
      modifiedFiles
    }
  },
  {
    type: "commit with a message, a body and a key/value footer without colon",
    commit: `${mockedCommitSampleWithBody}\n${commitIndent}\n${commitKeyValueFooterWithoutColon}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message,
      body: commitSplitBody,
      footer: [keyValueFooterWithoutColon],
      releaseType: null,
      modifiedFiles
    }
  },
  {
    type: "commit with a message, a body and a breaking change footer",
    commit: `${mockedCommitSampleWithBody}\n${commitIndent}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message,
      body: commitSplitBody,
      footer: [breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "commit with a message, a body and both footers with colon",
    commit: `${mockedCommitSampleWithBody}\n${commitIndent}\n${commitKeyValueFooter}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message,
      body: commitSplitBody,
      footer: [keyValueFooter, breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "commit with a message, a body and all the footers",
    commit: `${mockedCommitSampleWithBody}\n${commitIndent}\n${commitKeyValueFooter}\n${commitKeyValueFooterWithoutColon}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message,
      body: commitSplitBody,
      footer: [keyValueFooter, keyValueFooterWithoutColon, breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "merge commit with just a message",
    commit: `${mockedMergeCommitSample}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message,
      body: [],
      footer: [],
      releaseType: null,
      modifiedFiles
    }
  },
  {
    type: "merge commit with a message and a key/value footer",
    commit: `${mockedMergeCommitSample}\n${commitIndent}\n${commitKeyValueFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message,
      body: [],
      footer: [keyValueFooter],
      releaseType: null,
      modifiedFiles
    }
  },
  {
    type: "merge commit with a message and a key/value footer without colon",
    commit: `${mockedMergeCommitSample}\n${commitIndent}\n${commitKeyValueFooterWithoutColon}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message,
      body: [],
      footer: [keyValueFooterWithoutColon],
      releaseType: null,
      modifiedFiles
    }
  },
  {
    type: "merge commit with a message and a breaking change footer",
    commit: `${mockedMergeCommitSample}\n${commitIndent}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message,
      body: [],
      footer: [breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a message and both footers with colon",
    commit: `${mockedMergeCommitSample}\n${commitIndent}\n${commitKeyValueFooter}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message,
      body: [],
      footer: [keyValueFooter, breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a message and all the footers",
    commit: `${mockedMergeCommitSample}\n${commitIndent}\n${commitKeyValueFooter}\n${commitKeyValueFooterWithoutColon}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message,
      body: [],
      footer: [keyValueFooter, keyValueFooterWithoutColon, breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "merge commit with just a message and a body",
    commit: `${mockedMergeCommitSampleWithBody}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message,
      body: commitSplitBody,
      footer: [],
      releaseType: null,
      modifiedFiles
    }
  },
  {
    type: "merge commit with a message, a body and a key/value footer",
    commit: `${mockedMergeCommitSampleWithBody}\n${commitIndent}\n${commitKeyValueFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message,
      body: commitSplitBody,
      footer: [keyValueFooter],
      releaseType: null,
      modifiedFiles
    }
  },
  {
    type: "merge commit with a message, a body and a key/value footer without colon",
    commit: `${mockedMergeCommitSampleWithBody}\n${commitIndent}\n${commitKeyValueFooterWithoutColon}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message,
      body: commitSplitBody,
      footer: [keyValueFooterWithoutColon],
      releaseType: null,
      modifiedFiles
    }
  },
  {
    type: "merge commit with a message, a body and a breaking change footer",
    commit: `${mockedMergeCommitSampleWithBody}\n${commitIndent}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message,
      body: commitSplitBody,
      footer: [breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a message, a body and both footers with colon",
    commit: `${mockedMergeCommitSampleWithBody}\n${commitIndent}\n${commitKeyValueFooter}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message,
      body: commitSplitBody,
      footer: [keyValueFooter, breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a message, a body and all the footers",
    commit: `${mockedMergeCommitSampleWithBody}\n${commitIndent}\n${commitKeyValueFooter}\n${commitKeyValueFooterWithoutColon}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message,
      body: commitSplitBody,
      footer: [keyValueFooter, keyValueFooterWithoutColon, breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "commit with just a major message",
    commit: `${mockedMajorCommitSample}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: majorMessage,
      body: [],
      footer: [],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "commit with a major message and a key/value footer",
    commit: `${mockedMajorCommitSample}\n${commitIndent}\n${commitKeyValueFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: majorMessage,
      body: [],
      footer: [keyValueFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "commit with a major message and a key/value footer without colon",
    commit: `${mockedMajorCommitSample}\n${commitIndent}\n${commitKeyValueFooterWithoutColon}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: majorMessage,
      body: [],
      footer: [keyValueFooterWithoutColon],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "commit with a major message and a breaking change footer",
    commit: `${mockedMajorCommitSample}\n${commitIndent}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: majorMessage,
      body: [],
      footer: [breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "commit with a major message and both footers with colon",
    commit: `${mockedMajorCommitSample}\n${commitIndent}\n${commitKeyValueFooter}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: majorMessage,
      body: [],
      footer: [keyValueFooter, breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "commit with a major message and all the footers",
    commit: `${mockedMajorCommitSample}\n${commitIndent}\n${commitKeyValueFooter}\n${commitKeyValueFooterWithoutColon}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: majorMessage,
      body: [],
      footer: [keyValueFooter, keyValueFooterWithoutColon, breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "commit with just a major message and a body",
    commit: `${mockedMajorCommitSampleWithBody}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: majorMessage,
      body: commitSplitBody,
      footer: [],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "commit with a major message, a body and a key/value footer",
    commit: `${mockedMajorCommitSampleWithBody}\n${commitIndent}\n${commitKeyValueFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: majorMessage,
      body: commitSplitBody,
      footer: [keyValueFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "commit with a major message, a body and a key/value footer without colon",
    commit: `${mockedMajorCommitSampleWithBody}\n${commitIndent}\n${commitKeyValueFooterWithoutColon}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: majorMessage,
      body: commitSplitBody,
      footer: [keyValueFooterWithoutColon],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "commit with a major message, a body and a breaking change footer",
    commit: `${mockedMajorCommitSampleWithBody}\n${commitIndent}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: majorMessage,
      body: commitSplitBody,
      footer: [breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "commit with a major message, a body and both footers with colon",
    commit: `${mockedMajorCommitSampleWithBody}\n${commitIndent}\n${commitKeyValueFooter}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: majorMessage,
      body: commitSplitBody,
      footer: [keyValueFooter, breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "commit with a major message, a body and all the footers",
    commit: `${mockedMajorCommitSampleWithBody}\n${commitIndent}\n${commitKeyValueFooter}\n${commitKeyValueFooterWithoutColon}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: majorMessage,
      body: commitSplitBody,
      footer: [keyValueFooter, keyValueFooterWithoutColon, breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "merge commit with just a major message",
    commit: `${mockedMajorMergeCommitSample}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: majorMessage,
      body: [],
      footer: [],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a major message and a key/value footer",
    commit: `${mockedMajorMergeCommitSample}\n${commitIndent}\n${commitKeyValueFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: majorMessage,
      body: [],
      footer: [keyValueFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a major message and a key/value footer without colon",
    commit: `${mockedMajorMergeCommitSample}\n${commitIndent}\n${commitKeyValueFooterWithoutColon}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: majorMessage,
      body: [],
      footer: [keyValueFooterWithoutColon],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a major message and a breaking change footer",
    commit: `${mockedMajorMergeCommitSample}\n${commitIndent}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: majorMessage,
      body: [],
      footer: [breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a major message and both footers with colon",
    commit: `${mockedMajorMergeCommitSample}\n${commitIndent}\n${commitKeyValueFooter}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: majorMessage,
      body: [],
      footer: [keyValueFooter, breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a major message and all the footers",
    commit: `${mockedMajorMergeCommitSample}\n${commitIndent}\n${commitKeyValueFooter}\n${commitKeyValueFooterWithoutColon}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: majorMessage,
      body: [],
      footer: [keyValueFooter, keyValueFooterWithoutColon, breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "merge commit with just a major message and a body",
    commit: `${mockedMajorMergeCommitSampleWithBody}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: majorMessage,
      body: commitSplitBody,
      footer: [],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a major message, a body and a key/value footer",
    commit: `${mockedMajorMergeCommitSampleWithBody}\n${commitIndent}\n${commitKeyValueFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: majorMessage,
      body: commitSplitBody,
      footer: [keyValueFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a major message, a body and a key/value footer without colon",
    commit: `${mockedMajorMergeCommitSampleWithBody}\n${commitIndent}\n${commitKeyValueFooterWithoutColon}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: majorMessage,
      body: commitSplitBody,
      footer: [keyValueFooterWithoutColon],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a major message, a body and a breaking change footer",
    commit: `${mockedMajorMergeCommitSampleWithBody}\n${commitIndent}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: majorMessage,
      body: commitSplitBody,
      footer: [breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a major message, a body and both footers with colon",
    commit: `${mockedMajorMergeCommitSampleWithBody}\n${commitIndent}\n${commitKeyValueFooter}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: majorMessage,
      body: commitSplitBody,
      footer: [keyValueFooter, breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a major message, a body and all the footers",
    commit: `${mockedMajorMergeCommitSampleWithBody}\n${commitIndent}\n${commitKeyValueFooter}\n${commitKeyValueFooterWithoutColon}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: majorMessage,
      body: commitSplitBody,
      footer: [keyValueFooter, keyValueFooterWithoutColon, breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "commit with just a minor message",
    commit: `${mockedMinorCommitSample}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: minorMessage,
      body: [],
      footer: [],
      releaseType: "minor",
      modifiedFiles
    }
  },
  {
    type: "commit with a minor message and a key/value footer",
    commit: `${mockedMinorCommitSample}\n${commitIndent}\n${commitKeyValueFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: minorMessage,
      body: [],
      footer: [keyValueFooter],
      releaseType: "minor",
      modifiedFiles
    }
  },
  {
    type: "commit with a minor message and a key/value footer without colon",
    commit: `${mockedMinorCommitSample}\n${commitIndent}\n${commitKeyValueFooterWithoutColon}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: minorMessage,
      body: [],
      footer: [keyValueFooterWithoutColon],
      releaseType: "minor",
      modifiedFiles
    }
  },
  {
    type: "commit with a minor message and a breaking change footer",
    commit: `${mockedMinorCommitSample}\n${commitIndent}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: minorMessage,
      body: [],
      footer: [breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "commit with a minor message and both footers with colon",
    commit: `${mockedMinorCommitSample}\n${commitIndent}\n${commitKeyValueFooter}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: minorMessage,
      body: [],
      footer: [keyValueFooter, breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "commit with a minor message and all the footers",
    commit: `${mockedMinorCommitSample}\n${commitIndent}\n${commitKeyValueFooter}\n${commitKeyValueFooterWithoutColon}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: minorMessage,
      body: [],
      footer: [keyValueFooter, keyValueFooterWithoutColon, breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "commit with just a minor message and a body",
    commit: `${mockedMinorCommitSampleWithBody}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: minorMessage,
      body: commitSplitBody,
      footer: [],
      releaseType: "minor",
      modifiedFiles
    }
  },
  {
    type: "commit with a minor message, a body and a key/value footer",
    commit: `${mockedMinorCommitSampleWithBody}\n${commitIndent}\n${commitKeyValueFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: minorMessage,
      body: commitSplitBody,
      footer: [keyValueFooter],
      releaseType: "minor",
      modifiedFiles
    }
  },
  {
    type: "commit with a minor message, a body and a key/value footer without colon",
    commit: `${mockedMinorCommitSampleWithBody}\n${commitIndent}\n${commitKeyValueFooterWithoutColon}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: minorMessage,
      body: commitSplitBody,
      footer: [keyValueFooterWithoutColon],
      releaseType: "minor",
      modifiedFiles
    }
  },
  {
    type: "commit with a minor message, a body and a breaking change footer",
    commit: `${mockedMinorCommitSampleWithBody}\n${commitIndent}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: minorMessage,
      body: commitSplitBody,
      footer: [breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "commit with a minor message, a body and both footers with colon",
    commit: `${mockedMinorCommitSampleWithBody}\n${commitIndent}\n${commitKeyValueFooter}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: minorMessage,
      body: commitSplitBody,
      footer: [keyValueFooter, breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "commit with a minor message, a body and all the footers",
    commit: `${mockedMinorCommitSampleWithBody}\n${commitIndent}\n${commitKeyValueFooter}\n${commitKeyValueFooterWithoutColon}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: minorMessage,
      body: commitSplitBody,
      footer: [keyValueFooter, keyValueFooterWithoutColon, breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "merge commit with just a minor message",
    commit: `${mockedMinorMergeCommitSample}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: minorMessage,
      body: [],
      footer: [],
      releaseType: "minor",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a minor message and a key/value footer",
    commit: `${mockedMinorMergeCommitSample}\n${commitIndent}\n${commitKeyValueFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: minorMessage,
      body: [],
      footer: [keyValueFooter],
      releaseType: "minor",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a minor message and a key/value footer without colon",
    commit: `${mockedMinorMergeCommitSample}\n${commitIndent}\n${commitKeyValueFooterWithoutColon}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: minorMessage,
      body: [],
      footer: [keyValueFooterWithoutColon],
      releaseType: "minor",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a minor message and a breaking change footer",
    commit: `${mockedMinorMergeCommitSample}\n${commitIndent}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: minorMessage,
      body: [],
      footer: [breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a minor message and both footers with colon",
    commit: `${mockedMinorMergeCommitSample}\n${commitIndent}\n${commitKeyValueFooter}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: minorMessage,
      body: [],
      footer: [keyValueFooter, breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a minor message and all the footers",
    commit: `${mockedMinorMergeCommitSample}\n${commitIndent}\n${commitKeyValueFooter}\n${commitKeyValueFooterWithoutColon}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: minorMessage,
      body: [],
      footer: [keyValueFooter, keyValueFooterWithoutColon, breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "merge commit with just a minor message and a body",
    commit: `${mockedMinorMergeCommitSampleWithBody}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: minorMessage,
      body: commitSplitBody,
      footer: [],
      releaseType: "minor",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a minor message, a body and a key/value footer",
    commit: `${mockedMinorMergeCommitSampleWithBody}\n${commitIndent}\n${commitKeyValueFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: minorMessage,
      body: commitSplitBody,
      footer: [keyValueFooter],
      releaseType: "minor",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a minor message, a body and a key/value footer without colon",
    commit: `${mockedMinorMergeCommitSampleWithBody}\n${commitIndent}\n${commitKeyValueFooterWithoutColon}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: minorMessage,
      body: commitSplitBody,
      footer: [keyValueFooterWithoutColon],
      releaseType: "minor",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a minor message, a body and a breaking change footer",
    commit: `${mockedMinorMergeCommitSampleWithBody}\n${commitIndent}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: minorMessage,
      body: commitSplitBody,
      footer: [breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a minor message, a body and both footers with colon",
    commit: `${mockedMinorMergeCommitSampleWithBody}\n${commitIndent}\n${commitKeyValueFooter}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: minorMessage,
      body: commitSplitBody,
      footer: [keyValueFooter, breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a minor message, a body and both footers with colon",
    commit: `${mockedMinorMergeCommitSampleWithBody}\n${commitIndent}\n${commitKeyValueFooter}\n${commitKeyValueFooterWithoutColon}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: minorMessage,
      body: commitSplitBody,
      footer: [keyValueFooter, keyValueFooterWithoutColon, breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "commit with just a patch message",
    commit: `${mockedPatchCommitSample}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: patchMessage,
      body: [],
      footer: [],
      releaseType: "patch",
      modifiedFiles
    }
  },
  {
    type: "commit with a patch message and a key/value footer",
    commit: `${mockedPatchCommitSample}\n${commitIndent}\n${commitKeyValueFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: patchMessage,
      body: [],
      footer: [keyValueFooter],
      releaseType: "patch",
      modifiedFiles
    }
  },
  {
    type: "commit with a patch message and a key/value footer without colon",
    commit: `${mockedPatchCommitSample}\n${commitIndent}\n${commitKeyValueFooterWithoutColon}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: patchMessage,
      body: [],
      footer: [keyValueFooterWithoutColon],
      releaseType: "patch",
      modifiedFiles
    }
  },
  {
    type: "commit with a patch message and a breaking change footer",
    commit: `${mockedPatchCommitSample}\n${commitIndent}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: patchMessage,
      body: [],
      footer: [breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "commit with a patch message and both footers with colon",
    commit: `${mockedPatchCommitSample}\n${commitIndent}\n${commitKeyValueFooter}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: patchMessage,
      body: [],
      footer: [keyValueFooter, breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "commit with a patch message and all the footers",
    commit: `${mockedPatchCommitSample}\n${commitIndent}\n${commitKeyValueFooter}\n${commitKeyValueFooterWithoutColon}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: patchMessage,
      body: [],
      footer: [keyValueFooter, keyValueFooterWithoutColon, breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "commit with just a patch message and a body",
    commit: `${mockedPatchCommitSampleWithBody}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: patchMessage,
      body: commitSplitBody,
      footer: [],
      releaseType: "patch",
      modifiedFiles
    }
  },
  {
    type: "commit with a patch message, a body and a key/value footer",
    commit: `${mockedPatchCommitSampleWithBody}\n${commitIndent}\n${commitKeyValueFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: patchMessage,
      body: commitSplitBody,
      footer: [keyValueFooter],
      releaseType: "patch",
      modifiedFiles
    }
  },
  {
    type: "commit with a patch message, a body and a key/value footer without colon",
    commit: `${mockedPatchCommitSampleWithBody}\n${commitIndent}\n${commitKeyValueFooterWithoutColon}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: patchMessage,
      body: commitSplitBody,
      footer: [keyValueFooterWithoutColon],
      releaseType: "patch",
      modifiedFiles
    }
  },
  {
    type: "commit with a patch message, a body and a breaking change footer",
    commit: `${mockedPatchCommitSampleWithBody}\n${commitIndent}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: patchMessage,
      body: commitSplitBody,
      footer: [breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "commit with a patch message, a body and both footers with colon",
    commit: `${mockedPatchCommitSampleWithBody}\n${commitIndent}\n${commitKeyValueFooter}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: patchMessage,
      body: commitSplitBody,
      footer: [keyValueFooter, breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "commit with a patch message, a body and all the footers",
    commit: `${mockedPatchCommitSampleWithBody}\n${commitIndent}\n${commitKeyValueFooter}\n${commitKeyValueFooterWithoutColon}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: false,
      sha,
      message: patchMessage,
      body: commitSplitBody,
      footer: [keyValueFooter, keyValueFooterWithoutColon, breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "merge commit with just a patch message",
    commit: `${mockedPatchMergeCommitSample}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: patchMessage,
      body: [],
      footer: [],
      releaseType: "patch",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a patch message and a key/value footer",
    commit: `${mockedPatchMergeCommitSample}\n${commitIndent}\n${commitKeyValueFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: patchMessage,
      body: [],
      footer: [keyValueFooter],
      releaseType: "patch",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a patch message and a key/value footer without colon",
    commit: `${mockedPatchMergeCommitSample}\n${commitIndent}\n${commitKeyValueFooterWithoutColon}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: patchMessage,
      body: [],
      footer: [keyValueFooterWithoutColon],
      releaseType: "patch",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a patch message and a breaking change footer",
    commit: `${mockedPatchMergeCommitSample}\n${commitIndent}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: patchMessage,
      body: [],
      footer: [breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a patch message and both footers with colon",
    commit: `${mockedPatchMergeCommitSample}\n${commitIndent}\n${commitKeyValueFooter}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: patchMessage,
      body: [],
      footer: [keyValueFooter, breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a patch message and all the footers",
    commit: `${mockedPatchMergeCommitSample}\n${commitIndent}\n${commitKeyValueFooter}\n${commitKeyValueFooterWithoutColon}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: patchMessage,
      body: [],
      footer: [keyValueFooter, keyValueFooterWithoutColon, breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "merge commit with just a patch message and a body",
    commit: `${mockedPatchMergeCommitSampleWithBody}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: patchMessage,
      body: commitSplitBody,
      footer: [],
      releaseType: "patch",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a patch message, a body and a key/value footer",
    commit: `${mockedPatchMergeCommitSampleWithBody}\n${commitIndent}\n${commitKeyValueFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: patchMessage,
      body: commitSplitBody,
      footer: [keyValueFooter],
      releaseType: "patch",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a patch message, a body and a key/value footer without colon",
    commit: `${mockedPatchMergeCommitSampleWithBody}\n${commitIndent}\n${commitKeyValueFooterWithoutColon}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: patchMessage,
      body: commitSplitBody,
      footer: [keyValueFooterWithoutColon],
      releaseType: "patch",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a patch message, a body and a breaking change footer",
    commit: `${mockedPatchMergeCommitSampleWithBody}\n${commitIndent}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: patchMessage,
      body: commitSplitBody,
      footer: [breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a patch message, a body and both footers with colon",
    commit: `${mockedPatchMergeCommitSampleWithBody}\n${commitIndent}\n${commitKeyValueFooter}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: patchMessage,
      body: commitSplitBody,
      footer: [keyValueFooter, breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  },
  {
    type: "merge commit with a patch message, a body and all the footers",
    commit: `${mockedPatchMergeCommitSampleWithBody}\n${commitIndent}\n${commitKeyValueFooter}\n${commitKeyValueFooterWithoutColon}\n${commitBreakingChangeFooter}\n\n${modifiedFiles.join("\n")}`,
    expected: {
      isMergeCommit: true,
      sha,
      message: patchMessage,
      body: commitSplitBody,
      footer: [keyValueFooter, keyValueFooterWithoutColon, breakingChangeFooter],
      releaseType: "major",
      modifiedFiles
    }
  }
];
