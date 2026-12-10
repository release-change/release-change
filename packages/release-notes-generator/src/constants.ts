export const MIN_HEADING_LEVEL = 1;
export const MAX_HEADING_LEVEL = 6;
export const RECIPIENT_FORMAT_OPTIONS = {
  "github-release": {
    headingLevel: 2,
    includeFullChangelog: true
  },
  changelog: {
    headingLevel: 3,
    includeFullChangelog: true
  },
  "pull-request": {
    headingLevel: 6,
    includeFullChangelog: false
  }
} as const;
