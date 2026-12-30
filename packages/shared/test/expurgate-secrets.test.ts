import { expect, it } from "vitest";

import { expurgateSecrets } from "../src/index.js";

const mockedEnv = {
  NPM_TOKEN: "visible-token"
};

const mockedTextWithSecret = `#### The release failed

The release from the \`main\` branch failed.

Below are the errors thrown when running the CLI.

---

##### Failed to run the \`pnpm config\` command

The command failed with exit code 128.

Concerned command: \`pnpm config set "//registry.npmjs.org/:_authToken" "visible-token"\`

\`\`\`
status: 128

stdout: 

stderr: Error output
\`\`\`

---`;

it("should expurgate the secrets", () => {
  expect(expurgateSecrets(mockedTextWithSecret, mockedEnv)).toStrictEqual(
    expect.not.stringContaining("visible-token")
  );
});
it("should replace the secrets by ***", () => {
  expect(expurgateSecrets(mockedTextWithSecret, mockedEnv)).toStrictEqual(
    expect.stringContaining("***")
  );
});
