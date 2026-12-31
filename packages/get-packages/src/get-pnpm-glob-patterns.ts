import type { GlobPatterns } from "./get-packages.types.js";

/**
 * Gets glob patterns from the root `pnpm-workspace.yaml` file.
 * @param content - The content of root `pnpm-workspace.yaml`.
 * @return An object containing arrays of including and excluding glob patterns if there is a `packages` field, `null` otherwise.
 */
export const getPnpmGlobPatterns = (content: string): GlobPatterns | null => {
  const patterns: GlobPatterns = {
    include: [],
    exclude: ["**/node_modules/**"]
  };
  const groups =
    /^packages:([ \t]*)(?:(?<flow>\[[^\]]*])|(?:#.*)?\r?\n(?<block>(?:(?:[ \t]*-.*|[ \t]*#.*|[ \t]*)(?:\r?\n|$))*))/m.exec(
      content
    )?.groups;
  const matches = groups?.flow
    ? groups.flow
        .slice(1, -1)
        .replace(/(^|\s)#.*$/gm, "$1")
        .split(",")
        .map(
          item =>
            /^(?<quote>['"]?)(?<pattern>[^'"]+?)\k<quote>$/.exec(item.trim())?.groups?.pattern ?? ""
        )
    : [
        ...(groups?.block ?? "").matchAll(
          /^[ \t]*-[ \t]*(?<quote>['"]?)(?<pattern>[^'"#\s](?:[^'"#\r\n]*[^'"#\s])?)\k<quote>[ \t]*(?:#.*)?\r?$/gm
        )
      ].map(match => match.groups?.pattern ?? "");
  for (const match of matches) {
    if (match) {
      if (match.startsWith("!")) patterns.exclude.push(match.replace(/^!/, ""));
      else patterns.include.push(match);
    }
  }
  if (patterns.include.length) return patterns;
  return null;
};
