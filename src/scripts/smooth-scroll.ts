/**
 * Smooth wheel scrolling with Lenis, only for a mouse or trackpad (pointer: fine) and never
 * under reduced motion; touch keeps the platform's own scrolling. Anchor links glide too.
 * If the visitor turns reduced motion on while reading, Lenis is removed at once.
 */
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export function mountSmoothScroll(): void {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const fine = window.matchMedia("(pointer: fine)");
  let lenis: Lenis | null = null;

  const update = () => {
    const want = fine.matches && !reduced.matches;
    if (want && !lenis) {
      lenis = new Lenis({
        autoRaf: true, lerp: 0.1, wheelMultiplier: 1, anchors: { offset: 0 },
        // A focused game screen takes the wheel for its volume; everywhere else Lenis scrolls.
        prevent: (node: HTMLElement) => node.closest?.("[data-game-screen]") === document.activeElement,
      });
    } else if (!want && lenis) {
      lenis.destroy();
      lenis = null;
    }
  };

  reduced.addEventListener("change", update);
  fine.addEventListener("change", update);
  update();
}
