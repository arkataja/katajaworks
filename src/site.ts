/**
 * The company's details, in one place. Visible text per language is in src/i18n.ts and
 * src/content/.
 * TODO before deploying: the real domain and contact email. The business ID is optional.
 */
export const site = {
  name: "KatajaWorks",
  url: "https://katajaworks.fi", 
  /** Contact form messages are sent here; also shown on the page. */
  email: "info@katajaworks.fi",
  phone: undefined as string | undefined, // e.g. "040 123 4567"
  businessId: undefined as string | undefined, // Y-tunnus once registered, e.g. "1234567-8"; optional
};
