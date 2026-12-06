import { createInstance } from "i18next";
import { initReactI18next } from "react-i18next";

/**
 * The i18next instance the Luca components translate with.
 *
 * Both Luca packages call `useTranslation()` (a peer dependency on
 * react-i18next), but whereq.ca is an English-only app with no i18n of
 * its own. Every Luca string is written as `t(key, "English fallback")`,
 * so an instance with almost no resources renders the English text.
 *
 * It is a private instance, handed to the page through `<I18nextProvider>`
 * — the rest of the app never sees it.
 */
export const lucaI18n = createInstance();

void lucaI18n.use(initReactI18next).init({
    lng: "en",
    fallbackLng: "en",
    // The one string the demo adds: the stat label of its own game, which
    // the engine looks up as a key (games/twentyOne.tsx).
    resources: { en: { translation: { whereq: { race: { total: "Total" } } } } },
    interpolation: { escapeValue: false },
    // Resources are inline, so there is nothing to wait for: the first
    // render already has a ready instance.
    initAsync: false,
});
