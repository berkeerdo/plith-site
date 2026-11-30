/**
 * The world switch: a new world is a sheet dropped from the top edge, on one spring.
 * Picking another world mid-drop sends the sheet back up without losing its velocity, then
 * drops the new one, the same rule Plith's own motion follows. Reduced motion swaps at once.
 */
import { WORLDS, type WorldId } from "../lib/worlds.ts";

const STIFFNESS = 120;
const DAMPING = 21;
const INK_SWITCH_AT = 0.6;
const STORAGE_KEY = "plith-world";

const isWorld = (v: string | null | undefined): v is WorldId => WORLDS.some((w) => w.id === v);

export function mountWorldSwitch(): void {
  const host = document.querySelector<HTMLElement>("[data-world-host]");
  const base = document.querySelector<HTMLElement>('[data-sheet="base"]');
  const drop = document.querySelector<HTMLElement>('[data-sheet="drop"]');
  const group = document.querySelector<HTMLElement>("[data-world-picker]");
  const blurb = document.querySelector<HTMLElement>("[data-world-blurb]");
  if (!host || !base || !drop || !group) return;

  const radios = Array.from(group.querySelectorAll<HTMLButtonElement>("[data-pick]"));
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  let baseWorld = isWorld(base.dataset.world) ? base.dataset.world : "halka";
  let dropWorld: WorldId | null = null;
  let pending: WorldId | null = null;
  let pos = 0;
  let vel = 0;
  let target = 1;
  let frame = 0;
  let last = 0;

  const setText = (id: WorldId) => { host.dataset.world = id; };
  const landed = (id: WorldId) => {
    baseWorld = id;
    base.dataset.world = id;
    setText(id);
    document.querySelectorAll<HTMLElement>("[data-world-band]").forEach((el) => { el.dataset.world = id; });
    const floor = WORLDS.find((w) => w.id === id)?.floor;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (meta && floor) meta.content = floor;
    // Other parts of the page (world panels, the pinned island) follow the worn world.
    dispatchEvent(new CustomEvent("plith:world", { detail: id }));
  };
  const render = () => { drop.style.transform = `translate3d(0, ${(pos - 1) * 100}%, 0)`; };

  const showPick = (id: WorldId, save = true) => {
    radios.forEach((r) => {
      const on = r.dataset.pick === id;
      r.setAttribute("aria-checked", String(on));
      r.tabIndex = on ? 0 : -1;
    });
    // The blurb in the page's language is rendered on each radio; reuse it.
    if (blurb) blurb.textContent = radios.find((r) => r.dataset.pick === id)?.dataset.blurb ?? "";
    if (save) try { localStorage.setItem(STORAGE_KEY, id); } catch { /* private mode: no memory, still works */ }
  };

  const stop = () => { cancelAnimationFrame(frame); frame = 0; };

  const step = (now: number) => {
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    vel += (STIFFNESS * (target - pos) - DAMPING * vel) * dt;
    pos += vel * dt;
    if (dropWorld) setText(pos >= INK_SWITCH_AT ? dropWorld : baseWorld);

    if (target === 0 && pos <= 0.01) {
      if (pending) {
        dropWorld = pending;
        drop.dataset.world = pending;
        pending = null;
        target = 1;
      } else {
        drop.hidden = true;
        dropWorld = null;
        setText(baseWorld);
        stop();
        return;
      }
    } else if (target === 1 && Math.abs(1 - pos) < 0.002 && Math.abs(vel) < 0.02 && dropWorld) {
      landed(dropWorld);
      drop.hidden = true;
      dropWorld = null;
      stop();
      return;
    }
    render();
    frame = requestAnimationFrame(step);
  };

  const pick = (id: WorldId, instant = false) => {
    showPick(id);
    // No drop when motion is reduced, or when the hero is off screen and nobody would see it.
    if (reduced.matches || instant) {
      stop();
      drop.hidden = true;
      dropWorld = null;
      pending = null;
      landed(id);
      return;
    }
    if (!frame) {
      if (id === baseWorld) return;
      dropWorld = id;
      drop.dataset.world = id;
      pos = 0;
      vel = 0;
      target = 1;
      render();
      drop.hidden = false;
      last = performance.now();
      frame = requestAnimationFrame(step);
      return;
    }
    // Mid-drop: keep the velocity, change only where the sheet is heading.
    if (id === dropWorld) { target = 1; pending = null; }
    else if (id === baseWorld) { target = 0; pending = null; }
    else { target = 0; pending = id; }
  };

  radios.forEach((r, i) => {
    r.addEventListener("click", () => { if (isWorld(r.dataset.pick)) pick(r.dataset.pick); });
    r.addEventListener("keydown", (e) => {
      const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
      let next = -1;
      if (e.key in keys) next = (i + keys[e.key] + radios.length) % radios.length;
      if (e.key === "Home") next = 0;
      if (e.key === "End") next = radios.length - 1;
      if (next < 0) return;
      e.preventDefault();
      radios[next].focus();
      const id = radios[next].dataset.pick;
      if (isWorld(id)) pick(id, host.getBoundingClientRect().bottom < 0);
    });
  });

  // A world panel further down asks for a world by event, so it needs no handle on the hero.
  addEventListener("plith:wear", (e) => {
    const id = (e as CustomEvent<string>).detail;
    if (isWorld(id)) pick(id, host.getBoundingClientRect().bottom < 0);
  });

  // The inline head script may have applied a remembered world; reflect it in the picker.
  showPick(baseWorld, false);
  landed(baseWorld);
}
