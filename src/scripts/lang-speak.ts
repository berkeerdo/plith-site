/** Language radios: the pill speaks the picked language; its new line drops in from the top edge. */
export function mountLangSpeak(): void {
  const root = document.querySelector<HTMLElement>("[data-lang-speak]");
  const pill = root?.querySelector<HTMLElement>("[data-say-pill]");
  const text = pill?.querySelector("span");
  const data = root?.querySelector<HTMLScriptElement>("[data-say-lines]");
  if (!root || !pill || !text || !data) return;
  const lines = JSON.parse(data.textContent ?? "{}") as Record<string, { text: string; tag: string }>;
  const radios = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-say]"));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");

  const say = (i: number) => {
    const code = radios[i].dataset.say ?? "en";
    radios.forEach((r, j) => { r.setAttribute("aria-checked", String(i === j)); r.tabIndex = i === j ? 0 : -1; });
    pill.lang = lines[code]?.tag ?? code;
    text.textContent = lines[code]?.text ?? "";
    if (!reduced.matches) text.animate([{ opacity: 0, transform: "translateY(-10px)" }, { opacity: 1, transform: "none" }], { duration: 220, easing: "cubic-bezier(0.2, 0, 0, 1)" });
  };

  radios.forEach((r, i) => {
    r.addEventListener("click", () => say(i));
    r.addEventListener("keydown", (e) => {
      const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      const n = (i + d + radios.length) % radios.length;
      radios[n].focus();
      say(n);
    });
  });
}
