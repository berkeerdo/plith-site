/**
 * Live frame times of this browser, drawn beside Plith's measured frame at 240 Hz.
 * It measures the web page, never the app, and runs only while the meter is on screen.
 * The mini island opens and closes on one spring so there is real motion to measure.
 */
const WINDOW_MS = 4000;
const MAX_MS = 34;
const PLITH_MS = 1000 / 240;

export function mountFrameMeter(): void {
  const root = document.querySelector<HTMLElement>("[data-meter]");
  const svg = root?.querySelector<SVGSVGElement>("[data-meter-svg]");
  const line = svg?.querySelector<SVGPolylineElement>("[data-browser]");
  const mini = root?.querySelector<HTMLElement>("[data-mini]");
  const run = root?.querySelector<HTMLButtonElement>("[data-meter-run]");
  if (!root || !svg || !line || !mini || !run) return;

  const samples: { t: number; dt: number }[] = [];
  let frame = 0;
  let last = 0;
  let open = 0;
  let vel = 0;
  let target = 0;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  const y = (ms: number, h: number) => h - (Math.min(ms, MAX_MS) / MAX_MS) * h;

  const layout = () => {
    const { width: w, height: h } = svg.getBoundingClientRect();
    svg.querySelectorAll<SVGLineElement>("[data-g]").forEach((g) => {
      const v = y(Number(g.dataset.g), h);
      g.setAttribute("x1", "0"); g.setAttribute("x2", String(w));
      g.setAttribute("y1", String(v)); g.setAttribute("y2", String(v));
    });
    svg.querySelectorAll<SVGTextElement>("[data-t]").forEach((t) => {
      t.setAttribute("x", "4"); t.setAttribute("y", String(y(Number(t.dataset.t), h) - 6));
    });
    const p = svg.querySelector<SVGLineElement>("[data-plith]");
    if (p) {
      const v = y(PLITH_MS, h);
      p.setAttribute("x1", "0"); p.setAttribute("x2", String(w));
      p.setAttribute("y1", String(v)); p.setAttribute("y2", String(v));
    }
  };

  const display = svg.querySelector<SVGLineElement>("[data-display]");
  const displayLabel = root.querySelector<HTMLElement>("[data-display-label]");
  let shownHz = 0;
  // The display's refresh interval is the median frame gap: hitches do not move a median.
  const updateDisplay = (w: number, h: number) => {
    if (!display || samples.length < 30) return;
    const gaps = samples.map((s) => s.dt).sort((a, b) => a - b);
    const ms = gaps[Math.floor(gaps.length / 2)];
    const v = y(ms, h);
    display.setAttribute("x1", "0"); display.setAttribute("x2", String(w));
    display.setAttribute("y1", String(v)); display.setAttribute("y2", String(v));
    const hz = Math.round(1000 / ms);
    if (displayLabel && Math.abs(hz - shownHz) > 2) {
      shownHz = hz;
      // The sentence comes from the page's language; numbers use that language's decimal mark.
      const lang = document.documentElement.lang || "en";
      const msText = new Intl.NumberFormat(lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(ms);
      const template = displayLabel.dataset.template ?? "{hz} Hz · {ms} ms";
      displayLabel.textContent = template.replace("{hz}", String(hz)).replace("{ms}", msText);
    }
  };

  const draw = (now: number) => {
    const { width: w, height: h } = svg.getBoundingClientRect();
    updateDisplay(w, h);
    const pts = samples.map((s) => `${(((s.t - (now - WINDOW_MS)) / WINDOW_MS) * w).toFixed(1)},${y(s.dt, h).toFixed(1)}`);
    line.setAttribute("points", pts.join(" "));
  };

  const tick = (now: number) => {
    const dt = now - last;
    last = now;
    if (dt > 0 && dt < 250) samples.push({ t: now, dt });
    while (samples.length && samples[0].t < now - WINDOW_MS) samples.shift();

    const step = Math.min(dt / 1000, 1 / 30);
    vel += (260 * (target - open) - 26 * vel) * step;
    open += vel * step;
    const sx = 0.42 + 0.58 * open;
    const sy = 0.2 + 0.8 * open;
    mini.style.transform = `scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;

    draw(now);
    frame = requestAnimationFrame(tick);
  };

  const start = () => { if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick); } };
  const stop = () => { cancelAnimationFrame(frame); frame = 0; };

  const cycle = () => {
    if (reduced.matches) { target = target ? 0 : 1; open = target; vel = 0; return; }
    // Open, then close on its own after a beat, so one click shows a full cycle.
    target = 1;
    window.setTimeout(() => { target = 0; }, 700);
  };
  run.addEventListener("click", cycle);

  let played = false;
  new ResizeObserver(layout).observe(svg);
  new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) { stop(); return; }
      start();
      // One cycle on first view, so the chart is never empty when it arrives.
      if (!played && !reduced.matches) { played = true; window.setTimeout(cycle, 600); }
    });
  }, { threshold: 0.4 }).observe(root);
  layout();
}
