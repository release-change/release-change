export type ReleaseNotes = {
  tagName: string;
  target: string;
  isPrerelease: boolean;
  body: {
    major?: string[];
    minor?: string[];
    patch?: string[];
    dependencies?: string[];
    changelog?: string;
  };
};
export type FormatRecipient = "github-release" | "changelog" | "pull-request";
export type ReleaseNotesFormatOptions = {
  headingLevel: 1 | 2 | 3 | 4 | 5 | 6;
  includeFullChangelog: boolean;
};
