/**
 * The island section as something to use:
 * - the tab list on the left, and the tab row printed on the render itself, both switch pages;
 * - a new page opens downward from its top edge, like the island;
 * - dragging a file over the island opens the shelf (as in the app), and dropping it puts its
 *   name on the shelf. Files stay in the browser; nothing is read or uploaded beyond the name.
 */
const MAX_CHIPS = 4;

export function mountIslandViewer(): void {
  const root = document.getElementById("island");
  if (!root) return;
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>("[role=tab]"));
  const desk = root.querySelector<HTMLElement>("[data-island-desk]");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const index = (id: string) => tabs.findIndex((t) => t.dataset.tab === id);
  let current = 0;

  const select = (i: number) => {
    if (i < 0 || i === current) return;
    tabs.forEach((t, j) => {
      const on = i === j;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute("aria-controls") ?? "");
      if (!panel) return;
      panel.hidden = !on;
      if (on && !reduced.matches) {
        panel.animate([{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: 320, easing: "cubic-bezier(0.2, 0, 0, 1)" });
      }
    });
    current = i;
  };

  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(i));
    t.addEventListener("keydown", (e) => {
      const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      const n = (i + d + tabs.length) % tabs.length;
      tabs[n].focus();
      select(n);
    });
  });

  // The tab row on the picture: AUDIO keeps the current audio flavour (with or without Voicemeeter).
  root.querySelectorAll<HTMLButtonElement>("[data-hot]").forEach((h) =>
    h.addEventListener("click", () => {
      const want = h.dataset.hot ?? "audio";
      const onPlain = tabs[current]?.dataset.tab === "plain";
      select(index(want === "audio" && onPlain ? "plain" : want));
    }),
  );

  if (!desk) return;
  const chips = root.querySelector<HTMLElement>("[data-shelf-chips]");
  const hasFiles = (e: DragEvent) => Array.from(e.dataTransfer?.types ?? []).includes("Files");
  desk.addEventListener("dragenter", (e) => { if (hasFiles(e)) { select(index("shelf")); desk.classList.add("dragging"); } });
  desk.addEventListener("dragover", (e) => { if (hasFiles(e)) e.preventDefault(); });
  desk.addEventListener("dragleave", (e) => { if (e.target === desk) desk.classList.remove("dragging"); });
  desk.addEventListener("drop", (e) => {
    if (!hasFiles(e) || !chips) return;
    e.preventDefault();
    desk.classList.remove("dragging");
    select(index("shelf"));
    const names = Array.from(e.dataTransfer?.files ?? []).map((f) => f.name);
    for (const name of names) {
      const chip = document.createElement("span");
      chip.className = "chip";
      chip.textContent = name;
      chips.prepend(chip);
    }
    while (chips.children.length > MAX_CHIPS) chips.lastElementChild?.remove();
    chips.closest("[data-shelf]")?.classList.toggle("filled", chips.children.length > 0);
  });
}
