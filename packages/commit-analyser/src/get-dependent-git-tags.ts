import type { Context } from "@release-change/shared";

import path from "node:path";

import { getPackageDependencies } from "@release-change/get-packages";

/**
 * Gets the Git tags of the packages which are directly or transitively dependent on released packages.
 * @param gitTags - The Git tags already associated with the pull request or the issue.
 * @param context - The context where the CLI is running.
 * @return An array of the Git tags if in a monorepo context, an empty array otherwise.
 */
export const getDependentGitTags = (gitTags: string[], context: Context): string[] => {
  const {
    cwd,
    config: { isMonorepo },
    nextRelease
  } = context;
  if (nextRelease && isMonorepo) {
    const internalPackages = nextRelease.filter(packageNextRelease => packageNextRelease.name);
    const dependencies = new Map<string, string[]>();
    for (const { name, pathname } of internalPackages) {
      dependencies.set(
        name,
        getPackageDependencies(path.join(cwd, pathname, "package.json")) ?? []
      );
    }
    const concernedDependencies = new Set(
      internalPackages.filter(({ gitTag }) => gitTags.includes(gitTag)).map(({ name }) => name)
    );
    const dependents = new Set<string>();
    let hasChanged = true;
    while (hasChanged) {
      hasChanged = false;
      for (const { name } of internalPackages) {
        if (concernedDependencies.has(name)) continue;
        if (dependencies.get(name)?.some(dependency => concernedDependencies.has(dependency))) {
          concernedDependencies.add(name);
          dependents.add(name);
          hasChanged = true;
        }
      }
    }
    return internalPackages.filter(({ name }) => dependents.has(name)).map(({ gitTag }) => gitTag);
  }
  return [];
};
