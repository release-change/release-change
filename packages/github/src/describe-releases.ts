import type { Context } from "@release-change/shared";

import { linkifyReleaseInfo } from "./linkify-release-info.js";

export const describeReleases = (
  gitTags: string[],
  context: Context,
  describeDependents = false
): { versions: string[]; releaseInfosAvailabilities: string[] } => {
  const {
    config: { isMonorepo },
    nextRelease,
    releaseInfos
  } = context;
  const versions: string[] = [];
  const releaseInfosAvailabilities: string[] = [];
  for (const gitTag of gitTags) {
    const packageName = nextRelease?.find(release => release.gitTag === gitTag)?.name;
    const version = nextRelease?.find(release => release.gitTag === gitTag)?.version;
    if (typeof packageName === "undefined" || typeof version === "undefined") continue;
    const npmVersion = `/v/${version}`;
    const versionReleaseInfos = releaseInfos.filter(
      releaseInfo =>
        releaseInfo.url.endsWith(`/tag/${gitTag}`) ||
        releaseInfo.url.endsWith(isMonorepo ? `/${packageName}${npmVersion}` : npmVersion)
    );
    const totalReleaseInfos = versionReleaseInfos.length;
    const [firstReleaseInfo] = versionReleaseInfos;
    const releaseInfosAvailability = `\n\nThe release is available on${
      totalReleaseInfos === 1
        ? firstReleaseInfo
          ? ` ${linkifyReleaseInfo(firstReleaseInfo)}`
          : ""
        : `:\n${new Intl.ListFormat("en-GB", { type: "unit" })
            .format(
              versionReleaseInfos.map(
                versionReleaseInfo => `- ${linkifyReleaseInfo(versionReleaseInfo)}`
              )
            )
            .replaceAll(" - ", "\n- ")}`
    }.`;
    if (isMonorepo) {
      if (describeDependents) versions.push(`${packageName} package to ${version}`);
      else versions.push(`${version} of ${packageName || "root"} package`);
      if (totalReleaseInfos) {
        const dependentReleaseHeadingSuffix = describeDependents ? " (dependencies updates)" : "";
        releaseInfosAvailabilities.push(
          `\n\n##### ${packageName ? `${packageName}@` : ""}${version}${dependentReleaseHeadingSuffix}${releaseInfosAvailability}`
        );
      }
    } else {
      versions.push(version);
      if (totalReleaseInfos) releaseInfosAvailabilities.push(releaseInfosAvailability);
    }
  }
  return { versions, releaseInfosAvailabilities };
};
