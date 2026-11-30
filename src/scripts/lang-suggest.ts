/**
 * Offers the visitor's browser language once. A choice from the language menu or the footer,
 * or a dismissal, is remembered and the offer never returns.
 */
import { LANG_CHOICE_KEY } from "./lang-menu.ts";

interface Offer { text: string; go: string; dismiss: string; href: string }

const remembered = (): string | null => {
  try { return localStorage.getItem(LANG_CHOICE_KEY); } catch { return "unknown"; }
};
const remember = (v: string) => {
  try { localStorage.setItem(LANG_CHOICE_KEY, v); } catch { /* nothing to keep */ }
};

export function mountLangSuggest(): void {
  // Any explicit language pick anywhere on the page counts as a choice.
  document.querySelectorAll<HTMLAnchorElement>("[data-lang-link]").forEach((a) =>
    a.addEventListener("click", () => remember(a.dataset.langLink ?? "")),
  );

  const box = document.querySelector<HTMLElement>("[data-lang-suggest]");
  const data = document.querySelector<HTMLScriptElement>("[data-lang-offers]");
  if (!box || !data || remembered()) return;

  const offers = JSON.parse(data.textContent ?? "{}") as Record<string, Offer>;
  const wanted = (navigator.languages ?? [navigator.language])
    .map((l) => l.toLowerCase().split("-")[0])
    .find((code) => code === "en" || code in offers);
  if (!wanted || wanted === "en") return;
  const offer = offers[wanted];

  box.lang = wanted;
  box.querySelector("[data-s-text]")!.textContent = offer.text;
  const go = box.querySelector<HTMLAnchorElement>("[data-s-go]")!;
  go.textContent = offer.go;
  go.href = offer.href + location.hash;
  go.addEventListener("click", () => remember(wanted));
  const dismiss = box.querySelector<HTMLButtonElement>("[data-s-dismiss]")!;
  dismiss.textContent = offer.dismiss;
  dismiss.addEventListener("click", () => { remember("en"); box.hidden = true; });
  box.hidden = false;
}
