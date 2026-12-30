export const pnpmWorkspaceManifestFiles = [
  {
    content: `packages:
  - 'packages/*'

catalog:
  chalk: ^4.1.2

catalogs:
  react16:
    react: ^16.7.0
    react-dom: ^16.7.0
  react17:
    react: ^17.10.0
    react-dom: ^17.10.0`,
    patterns: { include: ["packages/*"], exclude: ["**/node_modules/**"] }
  },
  {
    content: `packages:
  - "packages/*"

catalog:
  chalk: ^4.1.2

catalogs:
  react16:
    react: ^16.7.0
    react-dom: ^16.7.0
  react17:
    react: ^17.10.0
    react-dom: ^17.10.0`,
    patterns: { include: ["packages/*"], exclude: ["**/node_modules/**"] }
  },
  {
    content: `packages:
  - packages/*

catalog:
  chalk: ^4.1.2

catalogs:
  react16:
    react: ^16.7.0
    react-dom: ^16.7.0
  react17:
    react: ^17.10.0
    react-dom: ^17.10.0`,
    patterns: { include: ["packages/*"], exclude: ["**/node_modules/**"] }
  },
  {
    content: `packages:
  # specify a package in a direct subdirectory of the root
  - 'my-app'
  # all packages in direct subdirectories of packages/
  - 'packages/*'
  # all packages in subdirectories of components/
  - 'components/**'
  # exclude packages that are inside test directories
  - '!**/test/**'`,
    patterns: {
      include: ["my-app", "packages/*", "components/**"],
      exclude: ["**/node_modules/**", "**/test/**"]
    }
  },
  {
    content: `packages:
  # specify a package in a direct subdirectory of the root
  - "my-app"
  # all packages in direct subdirectories of packages/
  - "packages/*"
  # all packages in subdirectories of components/
  - "components/**"
  # exclude packages that are inside test directories
  - "!**/test/**"`,
    patterns: {
      include: ["my-app", "packages/*", "components/**"],
      exclude: ["**/node_modules/**", "**/test/**"]
    }
  },
  {
    content: `packages:
  # specify a package in a direct subdirectory of the root
  - my-app
  # all packages in direct subdirectories of packages/
  - packages/*
  # all packages in subdirectories of components/
  - components/**
  # exclude packages that are inside test directories
  - "!**/test/**"`,
    patterns: {
      include: ["my-app", "packages/*", "components/**"],
      exclude: ["**/node_modules/**", "**/test/**"]
    }
  },
  {
    content: `packages:
  - "packages/*"

catalog:
  chalk: "^4.1.2"
  react: "^17.10.0"`,
    patterns: { include: ["packages/*"], exclude: ["**/node_modules/**"] }
  },
  {
    content: `packages:
  - 'my-app' # main app
  - "packages/*" # libraries
  - components/** # components
  - "!**/test/**" # tests`,
    patterns: {
      include: ["my-app", "packages/*", "components/**"],
      exclude: ["**/node_modules/**", "**/test/**"]
    }
  },
  {
    content: `packages:
- 'packages/*'
- "apps/*"
- tools/*`,
    patterns: { include: ["packages/*", "apps/*", "tools/*"], exclude: ["**/node_modules/**"] }
  },
  {
    content: "packages:\r\n  - packages/*\r\n  - \"apps/*\"\r\n  - 'tools/*'\r\n",
    patterns: { include: ["packages/*", "apps/*", "tools/*"], exclude: ["**/node_modules/**"] }
  },
  {
    content: `packages:
  - 'packages/*'

onlyBuiltDependencies:
  - esbuild
  - "sharp"`,
    patterns: { include: ["packages/*"], exclude: ["**/node_modules/**"] }
  },
  {
    content: `onlyBuiltDependencies:
  - esbuild
ignoredBuiltDependencies:
  - "core-js"

packages:
  - packages/*
  - "apps/*"`,
    patterns: { include: ["packages/*", "apps/*"], exclude: ["**/node_modules/**"] }
  },
  {
    content: `packages: ['packages/*', "apps/*"]`,
    patterns: { include: ["packages/*", "apps/*"], exclude: ["**/node_modules/**"] }
  },
  {
    content: `packages: [
  'packages/*', # libraries
  "apps/*",
  tools/*,
  "!**/test/**",
]

onlyBuiltDependencies: [esbuild]`,
    patterns: {
      include: ["packages/*", "apps/*", "tools/*"],
      exclude: ["**/node_modules/**", "**/test/**"]
    }
  }
];
