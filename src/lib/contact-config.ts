export function contactConfig() {
  const {
    RESEND_API_KEY: apiKey,
    CONTACT_FROM: from,
    CONTACT_TO: to,
    TURNSTILE_SITE_KEY: siteKey,
    TURNSTILE_SECRET_KEY: secret,
  } = process.env;

  if (!apiKey || !from || !to || !siteKey || !secret) return null;
  return { apiKey, from, to, siteKey, secret };
}
