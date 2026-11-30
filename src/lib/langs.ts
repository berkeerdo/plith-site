/** The site's languages: the same eight the Plith app speaks, English first and unprefixed. */
export const LANGS = [
  { code: "en", name: "English", ogLocale: "en_US", tag: "en" },
  { code: "tr", name: "Türkçe", ogLocale: "tr_TR", tag: "tr" },
  { code: "de", name: "Deutsch", ogLocale: "de_DE", tag: "de" },
  { code: "fr", name: "Français", ogLocale: "fr_FR", tag: "fr" },
  { code: "es", name: "Español", ogLocale: "es_ES", tag: "es" },
  { code: "it", name: "Italiano", ogLocale: "it_IT", tag: "it" },
  { code: "pt", name: "Português", ogLocale: "pt_BR", tag: "pt-BR" },
  { code: "pl", name: "Polski", ogLocale: "pl_PL", tag: "pl" },
] as const;

export type Lang = (typeof LANGS)[number]["code"];
export const DEFAULT_LANG: Lang = "en";

export const isLang = (v: string | undefined | null): v is Lang => LANGS.some((l) => l.code === v);

/** Astro's current locale, narrowed; anything unknown falls back to English. */
export const langOf = (locale: string | undefined): Lang => (isLang(locale) ? locale : DEFAULT_LANG);

/** The page path for a language: English at "/", the others at "/<code>/". */
export const pathFor = (lang: Lang): string => (lang === DEFAULT_LANG ? "/" : `/${lang}/`);

/** "27.8 MB" with the language's own decimal mark. */
export function formatSize(bytes: number, lang: Lang): string {
  const n = new Intl.NumberFormat(lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(bytes / 1_000_000);
  return `${n} MB`;
}
