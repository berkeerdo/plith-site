/**
 * The game screen's volume: keys and wheel act only while the screen has focus, so the page
 * still scrolls normally; buttons always work. The readout's level follows a spring and the
 * readout leaves after a pause, as Plith's does. Reduced motion jumps to the value.
 */
const STEP = 2;
const HIDE_AFTER = 1500;

export function mountGameOsd(): void {
  const root = document.querySelector<HTMLElement>("[data-game]");
  const screen = root?.querySelector<HTMLElement>("[data-game-screen]");
  const osd = root?.querySelector<HTMLElement>("[data-osd]");
  const fill = root?.querySelector<HTMLElement>("[data-osd-fill]");
  const value = root?.querySelector<HTMLElement>("[data-osd-value]");
  const ghost = root?.querySelector<HTMLElement>("[data-ghost]");
  const ghostFill = root?.querySelector<HTMLElement>("[data-ghost-fill]");
  const hideFlyout = root?.querySelector<HTMLInputElement>("[data-hide-flyout]");
  const live = root?.querySelector<HTMLElement>("[data-osd-live]");
  if (!root || !screen || !osd || !fill || !value || !ghost || !ghostFill || !hideFlyout) return;

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let target = 62;
  let shown = 62;
  let vel = 0;
  let frame = 0;
  let last = 0;
  let hideTimer = 0;

  const paint = (v: number) => {
    const pct = `${Math.max(0, Math.min(100, v))}%`;
    fill.style.width = pct;
    ghostFill.style.width = pct;
    value.textContent = String(Math.round(Math.max(0, Math.min(100, v))));
  };

  const step = (now: number) => {
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    vel += (320 * (target - shown) - 30 * vel) * dt;
    shown += vel * dt;
    paint(shown);
    if (Math.abs(target - shown) < 0.05 && Math.abs(vel) < 0.05) { shown = target; paint(shown); frame = 0; return; }
    frame = requestAnimationFrame(step);
  };

  const change = (delta: number) => {
    target = Math.max(0, Math.min(100, target + delta));
    osd.classList.add("shown");
    ghost.classList.toggle("shown", !hideFlyout.checked);
    if (live) live.textContent = String(target);
    if (reduced.matches) { shown = target; paint(shown); }
    else if (!frame) { last = performance.now(); frame = requestAnimationFrame(step); }
    clearTimeout(hideTimer);
    hideTimer = window.setTimeout(() => { osd.classList.remove("shown"); ghost.classList.remove("shown"); }, HIDE_AFTER);
  };

  screen.addEventListener("keydown", (e) => {
    const d = e.key === "ArrowUp" || e.key === "ArrowRight" ? 1 : e.key === "ArrowDown" || e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    change(d * STEP);
  });
  screen.addEventListener("wheel", (e) => {
    if (document.activeElement !== screen) return; // not focused: the page keeps scrolling
    e.preventDefault();
    change(e.deltaY < 0 ? STEP : -STEP);
  }, { passive: false });
  screen.addEventListener("pointerdown", () => screen.focus());
  root.querySelectorAll<HTMLButtonElement>("[data-vol]").forEach((b) =>
    b.addEventListener("click", () => change(Number(b.dataset.vol) * STEP * 2)),
  );
  hideFlyout.addEventListener("change", () => { if (!hideFlyout.checked) change(0); });
}
