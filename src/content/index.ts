/** Picks the copy for a language. Every file is typed as `SiteCopy`, so a missing key fails the build. */
import { en } from "./en.ts";
import { tr } from "./tr.ts";
import { de } from "./de.ts";
import { fr } from "./fr.ts";
import { es } from "./es.ts";
import { it } from "./it.ts";
import { pt } from "./pt.ts";
import { pl } from "./pl.ts";
import type { SiteCopy } from "./types.ts";
import type { Lang } from "../lib/langs.ts";

const COPY: Record<Lang, SiteCopy> = { en, tr, de, fr, es, it, pt, pl };

export const copyFor = (lang: Lang): SiteCopy => COPY[lang];

/** Fills `{name}` placeholders in a copy string. */
export const fill = (s: string, values: Record<string, string>): string =>
  s.replace(/\{(\w+)\}/g, (_, k: string) => values[k] ?? `{${k}}`);

export type { SiteCopy };
