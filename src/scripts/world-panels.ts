/**
 * World panels: pointing at a panel (or focusing inside it) plays that world's own opening
 * motion from its pack (`motion.open`): Halka presses its rings out one by one, Firn settles
 * its layers, Kablo pulls the slack cable taut, Şerit feeds its tape in, Gece has none.
 * "Wear it" asks the hero's world switch for that world; the buttons follow what is worn.
 */
const EASE = "cubic-bezier(0.2, 0, 0, 1)";

type Play = (panel: HTMLElement) => void;

const PLAYS: Record<string, Play> = {
  halka: (p) => {
    p.querySelectorAll<HTMLElement>(".halka-art .r1, .halka-art .r2, .halka-art .r3").forEach((ring, i) =>
      ring.animate(
        [{ opacity: 0, transform: "scale(.82)" }, { opacity: 1, transform: "scale(1)" }],
        { duration: 420, delay: 110 * i, easing: EASE, fill: "backwards" },
      ),
    );
  },
  firn: (p) => {
    p.querySelectorAll<HTMLElement>(".p-firn i").forEach((band, i) =>
      band.animate(
        [{ opacity: 0, transform: "translateY(-26px)" }, { transform: "translateY(0)" }],
        { duration: 520, delay: 140 * i, easing: EASE, fill: "backwards" },
      ),
    );
  },
  kablo: (p) => {
    const slack = p.querySelector<HTMLElement>(".slack");
    const taut = p.querySelector<HTMLElement>(".p-kablo i");
    slack?.animate([{ opacity: 1, transform: "translateY(10px) scaleY(1.2)" }, { opacity: 1, offset: 0.55 }, { opacity: 0, transform: "none" }], { duration: 700, easing: EASE });
    taut?.animate([{ opacity: 0 }, { opacity: 0, offset: 0.45 }, { opacity: 1 }], { duration: 700, easing: EASE });
  },
  serit: (p) => {
    p.querySelector<HTMLElement>(".p-serit i")?.animate(
      [{ transform: "translateX(-100%)" }, { transform: "translateX(0)" }],
      { duration: 680, easing: "cubic-bezier(0.3, 0, 0.1, 1)" },
    );
  },
  gece: () => {},
};

export function mountWorldPanels(): void {
  const strip = document.querySelector<HTMLElement>("[data-world-panels]");
  if (!strip) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const wear = strip.dataset.wear ?? "";
  const worn = strip.dataset.worn ?? "";
  const playing = new WeakSet<HTMLElement>();

  strip.querySelectorAll<HTMLElement>("[data-panel]").forEach((panel) => {
    const play = () => {
      if (reduced.matches || playing.has(panel)) return;
      playing.add(panel);
      PLAYS[panel.dataset.panel ?? ""]?.(panel);
      window.setTimeout(() => playing.delete(panel), 900);
    };
    panel.addEventListener("pointerenter", play);
    panel.addEventListener("focusin", play);
  });

  const buttons = Array.from(strip.querySelectorAll<HTMLButtonElement>("[data-wear-id]"));
  const reflect = (id: string) => buttons.forEach((b) => {
    const on = b.dataset.wearId === id;
    b.setAttribute("aria-pressed", String(on));
    b.textContent = on ? worn : wear;
  });
  buttons.forEach((b) => b.addEventListener("click", () => {
    const id = b.dataset.wearId ?? "";
    dispatchEvent(new CustomEvent("plith:wear", { detail: id }));
    const panel = b.closest<HTMLElement>("[data-panel]");
    if (panel && !reduced.matches) PLAYS[id]?.(panel);
  }));
  addEventListener("plith:world", (e) => reflect((e as CustomEvent<string>).detail));
  reflect(document.querySelector<HTMLElement>("[data-world-host]")?.dataset.world ?? "halka");
}
