/**
 * Languages: Finnish at /, English at /en. Every visible text of the layout and the form is
 * here in both; longer text is in src/content/<collection>/<lang>.md.
 * A new text: add it to both languages.
 */
export const LANGS = ["fi", "en"] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = "fi";

/** Each language's own name for its pages. */
export const paths: Record<Lang, { home: string; privacy: string }> = {
  fi: { home: "/", privacy: "/tietosuoja" },
  en: { home: "/en", privacy: "/en/privacy" },
};

const fi = {
  langName: "Suomi",
  skipToContent: "Siirry sisältöön",
  frontPage: "etusivu",
  languageMenu: "Kieli",
  businessId: "Y-tunnus",
  privacy: "Tietosuoja",
  contactUs: "Ota yhteyttä",
  phone: "Puhelin",
  email: "Sähköposti",
  notFoundTitle: "Sivua ei löytynyt",
  notFoundText: "Etsimääsi sivua ei ole.",
  form: {
    title: "Lähetä viesti",
    name: "Nimi",
    email: "Sähköposti",
    emailHint: "Vastaamme tähän osoitteeseen.",
    message: "Viesti",
    send: "Lähetä viesti",
    privacyBefore: "Tietojasi käytetään vain viestiisi vastaamiseen. Lue ",
    privacyLink: "tietosuojaseloste",
    privacyAfter: ".",
    nameError: "Kirjoita nimesi.",
    emailError: "Tarkista sähköpostiosoite.",
    messageError: "Kirjoita viesti.",
    tooLong: "Viesti on liian pitkä.",
    tooMany: "Viestejä on lähetetty liian monta lyhyessä ajassa. Yritä hetken kuluttua uudelleen tai lähetä sähköpostia osoitteeseen",
    failed: "Viestin lähetys epäonnistui. Lähetä sähköpostia osoitteeseen",
    sentTitle: "Kiitos viestistäsi!",
    sentText: "Viesti on perillä. Vastaamme mahdollisimman pian.",
    back: "Takaisin etusivulle",
  },
};
export type Strings = typeof fi;

const en: Strings = {
  langName: "English",
  skipToContent: "Skip to content",
  frontPage: "home",
  languageMenu: "Language",
  businessId: "Business ID",
  privacy: "Privacy",
  contactUs: "Contact us",
  phone: "Phone",
  email: "Email",
  notFoundTitle: "Page not found",
  notFoundText: "The page you are looking for does not exist.",
  form: {
    title: "Send a message",
    name: "Name",
    email: "Email",
    emailHint: "We will reply to this address.",
    message: "Message",
    send: "Send message",
    privacyBefore: "Your details are used only to reply to your message. Read the ",
    privacyLink: "privacy notice",
    privacyAfter: ".",
    nameError: "Please enter your name.",
    emailError: "Please check the email address.",
    messageError: "Please write a message.",
    tooLong: "The message is too long.",
    tooMany: "Too many messages have been sent in a short time. Please try again in a moment or email",
    failed: "Sending the message failed. Please email",
    sentTitle: "Thank you for your message!",
    sentText: "Your message has arrived. We will reply as soon as we can.",
    back: "Back to the front page",
  },
};

export const STRINGS: Record<Lang, Strings> = { fi, en };
export const t = (lang: Lang): Strings => STRINGS[lang];
export const isLang = (value: unknown): value is Lang => (LANGS as readonly unknown[]).includes(value);
