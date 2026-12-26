import { VALID_GIT_HOSTS } from "./constants.js";

/**
 * Checks whether the host name provided by the given URL is a valid Git host.
 * @param url - The URL to check.
 * @return `true` if the host name is a valid Git host, `false` otherwise.
 */
export const isValidGitHost = (url: string): boolean => {
  return VALID_GIT_HOSTS.includes(new URL(url).hostname);
};
