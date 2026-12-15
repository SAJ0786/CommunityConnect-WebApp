// Public site keys only. Never place a reCAPTCHA secret in the client.
export function appCheckConfig(env = {}) {
  const enterprise = env.VITE_APP_CHECK_RECAPTCHA_ENTERPRISE_SITE_KEY;
  const key = enterprise || env.VITE_APP_CHECK_RECAPTCHA_V3_SITE_KEY;
  const siteKey = typeof key === 'string' && /^[A-Za-z0-9_-]{20,100}$/.test(key.trim()) ? key.trim() : '';
  return {siteKey, provider: enterprise ? 'enterprise' : 'v3', configured: siteKey !== ''};
}
const config = appCheckConfig(import.meta.env);
export const APP_CHECK_SITE_KEY = config.siteKey;
export const APP_CHECK_PROVIDER = config.provider;
export const APP_CHECK_CONFIGURED = config.configured;
