import { SECRET_NAME } from "./constants.js";

/**
 * Expurgates the secrets from the text.
 *
 * The secrets are provided by environment variables with names such as `NPM_TOKEN`, `RELEASE_TOKEN` or `APP_PRIVATE_KEY`. They are replaced with `***`.
 * @param text - The text to expurgate.
 * @param env - The environment variables.
 * @return The expurgated text.
 */
export const expurgateSecrets = (text: string, env: NodeJS.ProcessEnv): string => {
  return Object.entries(env).reduce((result, [key, value]) => {
    const secret = value?.trim();
    return secret?.length && SECRET_NAME.test(key) ? result.replaceAll(secret, "***") : result;
  }, text);
};
