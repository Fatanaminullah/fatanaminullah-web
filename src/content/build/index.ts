import { defaultLocale, type Locale } from "./types";
import * as en from "./en";

export * from "./types";

const dictionaries = { en } satisfies Record<Locale, { ui: unknown; capabilities: unknown }>;

/** Copy for one language. To add Indonesian: write id.ts with the same
 *  exports, add "id" to `locales` in types.ts and to `dictionaries` here,
 *  then add an /id route that passes the locale through. */
export function getBuild(locale: Locale = defaultLocale) {
  return dictionaries[locale];
}

/** Path of a service page. English lives at /build/<slug>. */
export function buildPath(slug: string, locale: Locale = defaultLocale) {
  return locale === defaultLocale ? `/build/${slug}` : `/${locale}/build/${slug}`;
}
