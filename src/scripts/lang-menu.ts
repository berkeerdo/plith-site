/**
 * The language menu: opens on click, closes on Escape or an outside click, arrow keys move
 * through the list. A chosen language is remembered so the browser-language note stops asking,
 * and the link keeps the section the visitor is reading (#hash).
 */
export const LANG_CHOICE_KEY = "plith-lang";

export function mountLangMenu(): void {
  const root = document.querySelector<HTMLElement>("[data-lang-menu]");
  const toggle = root?.querySelector<HTMLButtonElement>("[data-lang-toggle]");
  const list = root?.querySelector<HTMLElement>("[data-lang-list]");
  if (!root || !toggle || !list) return;
  const links = Array.from(list.querySelectorAll<HTMLAnchorElement>("[data-lang-link]"));

  const setOpen = (open: boolean, focusFirst = false) => {
    list.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    if (open && focusFirst) (links.find((a) => a.getAttribute("aria-current")) ?? links[0])?.focus();
  };

  toggle.addEventListener("click", () => setOpen(list.hidden === true, false));
  toggle.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true, true); }
  });
  list.addEventListener("keydown", (e) => {
    const i = links.indexOf(document.activeElement as HTMLAnchorElement);
    if (e.key === "Escape") { setOpen(false); toggle.focus(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); links[(i + 1) % links.length]?.focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); links[(i - 1 + links.length) % links.length]?.focus(); }
  });
  document.addEventListener("click", (e) => { if (!root.contains(e.target as Node)) setOpen(false); });

  links.forEach((a) => a.addEventListener("click", () => {
    try { localStorage.setItem(LANG_CHOICE_KEY, a.dataset.langLink ?? ""); } catch { /* no memory, still navigates */ }
    if (location.hash) a.href = a.pathname + location.hash;
  }));
}
