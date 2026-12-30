export const regexPatterns = [
  {
    pattern: "my-app",
    matching: ["my-app"],
    notMatching: ["my-app-2", "examples/my-app", "my-app/sub"]
  },
  {
    pattern: "packages/*",
    matching: ["packages/demo", "packages/my-package"],
    notMatching: ["examples/packages/demo", "packages/demo/sub", "packages-old/demo"]
  },
  {
    pattern: "components/**",
    matching: ["components/button", "components/forms/input"],
    notMatching: ["src/components/button", "components-old/button"]
  },
  {
    pattern: "**/test/**",
    matching: ["test/fixtures", "packages/demo/test/fixtures"],
    notMatching: ["packages/demo/tests/fixtures", "packages/latest/fixtures"]
  },
  {
    pattern: "packages/*.js",
    matching: ["packages/index.js"],
    notMatching: ["packages/indexXjs", "packages/sub/index.js"]
  }
];
