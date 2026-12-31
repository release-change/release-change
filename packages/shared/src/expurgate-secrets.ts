import { SECRET_NAME } from "./constants.js";

/**
 * Expurgates the secrets from the text.
 *
 * The secrets are provided by environment variables with names such as `NPM_TOKEN`, `RELEASE_TOKEN` or `APP_PRIVATE_KEY`.
 *
 * They are replaced with `***` if they are at least 8 characters long (to bypass the effect of `TOKENIZERS_PARALLELISM=true`).
 * @param text - The text to expurgate.
 * @param env - The environment variables.
 * @return The expurgated text.
 */
export const expurgateSecrets = (text: string, env: NodeJS.ProcessEnv): string => {
  return Object.entries(env).reduce((result, [key, value]) => {
    const secret = value?.trim();
    return secret && secret.length >= 8 && SECRET_NAME.test(key)
      ? result.replaceAll(secret, "***")
      : result;
  }, text);
};
