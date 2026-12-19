import { useEffect, type RefObject } from "react";

import { playTypingSound, unlockSound } from "@/lib/sound-effects";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*@$";
const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)] ?? "A";

type Options = {
  /** Delay before the first character locks (ms). */
  start: number;
  /** Gap between one character locking and the next (ms). */
  stagger: number;
  /** How often the flickering glyphs change (ms). */
  tick?: number;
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
  { start, stagger, tick = 40 }: Options,
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    unlockSound();
    const slots = Array.from(el.querySelectorAll<HTMLElement>("[data-scr-slot]"));
    const liveOf = (slot: HTMLElement) => slot.querySelector<HTMLElement>("[data-scr-live]");
    const lock = (slot: HTMLElement, index: number) => {
      slot.setAttribute("data-locked", "true");
      playTypingSound(index);
      const live = liveOf(slot);
      if (live) live.textContent = "";
    };

    for (const slot of slots) slot.removeAttribute("data-locked");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      slots.forEach((slot, index) => lock(slot, index));
      el.setAttribute("data-state", "done");
      return;
    }

    el.setAttribute("data-state", "run");
    const t0 = performance.now();
    const timer = window.setInterval(() => {
      const t = performance.now() - t0;
      let pending = 0;
      slots.forEach((slot, i) => {
        if (slot.hasAttribute("data-locked")) return;
        if (t >= start + i * stagger) {
          lock(slot, i);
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
  }, [ref, start, stagger, tick]);
}
