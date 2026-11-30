/**
 * Runs the sample setup: files, then the UAC prompt named before the helper, then start.
 * Each finished step presses its ring into the fabric. Reduced motion keeps the order but
 * shortens the pauses.
 */
export function mountMiniSetup(): void {
  const win = document.querySelector<HTMLElement>("[data-mini-setup]");
  const go = win?.querySelector<HTMLButtonElement>("[data-go]");
  const lead = win?.querySelector<HTMLElement>("[data-lead]");
  const sub = win?.querySelector<HTMLElement>("[data-sub]");
  if (!win || !go || !lead || !sub) return;
  const d = win.dataset;
  const rings = Array.from(win.querySelectorAll<HTMLElement>("[data-ring]"));
  const steps = Array.from(win.querySelectorAll<HTMLElement>("[data-step]"));
  const fast = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wait = (ms: number) => new Promise((r) => setTimeout(r, fast ? ms / 4 : ms));

  const reset = () => {
    rings.forEach((r) => r.classList.remove("pressed"));
    steps.forEach((s) => s.classList.remove("active", "done"));
    lead.textContent = d.leadStart ?? "";
    sub.textContent = "";
  };

  const run = async () => {
    go.disabled = true;
    reset();
    lead.textContent = d.leadRunning ?? "";
    for (let i = 0; i < steps.length; i++) {
      steps[i].classList.add("active");
      // The prompt is named before the helper step, as the app does.
      sub.textContent = i === 1 ? d.subUac ?? "" : "";
      await wait(i === 1 ? 1500 : 900);
      steps[i].classList.replace("active", "done");
      rings[i].classList.add("pressed");
      await wait(250);
    }
    lead.textContent = d.doneTitle ?? "";
    sub.textContent = d.doneSub ?? "";
    go.textContent = d.again ?? "";
    go.disabled = false;
  };

  go.addEventListener("click", () => { void run(); });
}
