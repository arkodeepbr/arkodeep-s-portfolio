import { useEffect, type RefObject } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*@$";
const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)] ?? "A";

type Options = {
  /** Delay before the first character locks (ms). */
  start: number;
  /** Gap between one character locking and the next (ms). */
  stagger: number;
  /** How often the flickering glyphs change (ms). */
  tick?: number;
  /** Called when the animation starts (not under reduced motion). */
  onStart?: () => void;
  /** Called each time a character locks; `last` is true for the final one. */
  onLock?: (index: number, last: boolean) => void;
};

/**
 * Drives a scramble-to-text reveal on `ref`. Every `[data-scr-slot]` inside it
 * flickers through random glyphs (written to its `[data-scr-live]` child) and
 * then locks, left to right, by getting `data-locked`. The root gets
 * `data-state="run"` and then `"done"`.
 *
 * State lives in data attributes, so the flicker never re-renders React. Under
 * prefers-reduced-motion everything locks immediately.
 */
export function useScramble(
  ref: RefObject<HTMLElement | null>,
  { start, stagger, tick = 40, onStart, onLock }: Options,
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const slots = Array.from(el.querySelectorAll<HTMLElement>("[data-scr-slot]"));
    const liveOf = (slot: HTMLElement) => slot.querySelector<HTMLElement>("[data-scr-live]");
    const lock = (slot: HTMLElement) => {
      slot.setAttribute("data-locked", "true");
      const live = liveOf(slot);
      if (live) live.textContent = "";
    };

    for (const slot of slots) slot.removeAttribute("data-locked");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      slots.forEach(lock);
      el.setAttribute("data-state", "done");
      return;
    }

    el.setAttribute("data-state", "run");
    onStart?.();
    const t0 = performance.now();
    const timer = window.setInterval(() => {
      const t = performance.now() - t0;
      let pending = 0;
      slots.forEach((slot, i) => {
        if (slot.hasAttribute("data-locked")) return;
        if (t >= start + i * stagger) {
          lock(slot);
          onLock?.(i, i === slots.length - 1);
          return;
        }
        pending++;
        const live = liveOf(slot);
        if (live) live.textContent = randomGlyph();
      });
      if (pending === 0) {
        window.clearInterval(timer);
        el.setAttribute("data-state", "done");
      }
    }, tick);

    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, start, stagger, tick]);
}
