/**
 * The company's details, in one place. Visible text per language is in src/i18n.ts and
 * src/content/.
 * TODO before deploying: the real domain, contact email and business ID (Y-tunnus).
 */
export const site = {
  name: "KatajaWorks",
  url: "https://katajaworks.example.com", // TODO: the real domain, without a trailing slash
  /** Contact form messages are sent here; also shown on the page. */
  email: "info@katajaworks.example.com", // TODO
  phone: undefined as string | undefined, // e.g. "040 123 4567"
  businessId: undefined as string | undefined, // TODO: Y-tunnus, e.g. "1234567-8"
};
