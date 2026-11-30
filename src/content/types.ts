import type { en } from "./en.ts";

/** Widens the English copy's literal strings so every language must match its shape, not its words. */
type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly Widen<U>[]
    : { readonly [K in keyof T]: Widen<T[K]> };

export type SiteCopy = Widen<typeof en>;
