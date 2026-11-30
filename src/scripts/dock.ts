/**
 * Drives the pinned island: shown once the hero's own island has scrolled away, it takes the
 * state of the section the reader is in (the last section whose top passed 45% of the screen).
 * Games and Setup fill a bar with the reader's progress through the section, so the island
 * moves only as far as the page moves. States enter from the top edge, like everything here.
 */
import { WORLDS } from "../lib/worlds.ts";

const READ_LINE = 0.45;
const GAMES_LEVEL = 62;

export function mountDock(): void {
  const dock = document.querySelector<HTMLElement>("[data-dock]");
  const pill = dock?.querySelector<HTMLElement>("[data-dock-pill]");
  const hero = document.querySelector<HTMLElement>(".hero");
  if (!dock || !pill || !hero) return;

  const states = new Map(Array.from(pill.querySelectorAll<HTMLElement>("[data-state]")).map((s) => [s.dataset.state!, s]));
  const sections = Array.from(states.keys())
    .map((id) => document.getElementById(id))
    .filter((s): s is HTMLElement => s !== null);
  let current = "";
  let frame = 0;

  const widthOf = (state: HTMLElement) => {
    const kids = Array.from(state.children) as HTMLElement[];
    const gap = parseFloat(getComputedStyle(state).columnGap) || 10;
    return kids.reduce((w, k) => w + k.getBoundingClientRect().width, 0) + gap * (kids.length - 1) + 42;
  };

  const show = (id: string) => {
    if (id === current) return;
    states.get(current)?.classList.replace("on", "out");
    const next = states.get(id);
    if (!next) return;
    next.classList.remove("out");
    next.classList.add("on");
    pill.style.width = `${Math.ceil(widthOf(next))}px`;
    current = id;
  };

  const fillDetails = (id: string, progress: number) => {
    const state = states.get(id);
    if (!state) return;
    if (id === "island") {
      const tab = document.querySelector("#island [role=tab][aria-selected=true] .tab-name")?.textContent;
      const label = state.querySelector<HTMLElement>("[data-dock-tab]");
      if (label && tab && label.textContent !== tab) { label.textContent = tab; pill.style.width = `${Math.ceil(widthOf(state))}px`; }
    }
    if (id === "worlds") {
      const world = document.querySelector<HTMLElement>("[data-world-host]")?.dataset.world ?? "halka";
      const swatch = state.querySelector<HTMLElement>("[data-dock-swatch]");
      const name = state.querySelector<HTMLElement>("[data-dock-world]");
      if (swatch) swatch.dataset.world = world;
      if (name) name.textContent = WORLDS.find((w) => w.id === world)?.name ?? "";
    }
    const bar = state.querySelector<HTMLElement>("[data-dock-progress]");
    if (bar) bar.style.width = `${(id === "games" ? GAMES_LEVEL : 100) * progress}%`;
    const value = state.querySelector<HTMLElement>("[data-dock-value]");
    if (value) value.textContent = String(Math.round(GAMES_LEVEL * progress));
  };

  const update = () => {
    frame = 0;
    const line = innerHeight * READ_LINE;
    // Off while the hero's own island is on screen, and again once the download band's island
    // reaches the top edge: the pinned island lands in it instead of standing beside it.
    const band = document.getElementById("download")?.getBoundingClientRect().top ?? Infinity;
    dock.classList.toggle("on", hero.getBoundingClientRect().bottom < 40 && band > 70);
    let active: HTMLElement | null = null;
    for (const s of sections) if (s.getBoundingClientRect().top <= line) active = s;
    const id = active?.id ?? sections[0]?.id ?? "";
    if (!id) return;
    show(id);
    const r = active?.getBoundingClientRect();
    const progress = r ? Math.min(1, Math.max(0, (line - r.top) / (r.height * 0.6))) : 0;
    fillDetails(id, progress);
  };

  const request = () => { if (!frame) frame = requestAnimationFrame(update); };
  addEventListener("scroll", request, { passive: true });
  addEventListener("resize", request);
  document.addEventListener("click", request);
  update();
}
