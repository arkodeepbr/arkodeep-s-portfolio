import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

type ScrambleNameProps = {
  firstName: string;
  lastName: string;
  className?: string;
};

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*@$";
/** Flicker speed, delay before the first letter locks, and gap between locks. */
const TICK_MS = 40;
const START_MS = 500;
const STAGGER_MS = 90;

const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)] ?? "A";

/**
 * Hero name that scrambles into place. Every letter flickers through random
 * glyphs, then locks to the real letter from left to right (16 letters take
 * roughly 2 seconds in total).
 *
 * Layout never shifts: each slot is sized by its real (hidden) letter, and the
 * flickering glyph is an absolutely positioned overlay. State lives in data
 * attributes (set from the effect) so the flicker doesn't re-render React.
 * The slide remounts on every visit, which replays the reveal.
 */
export function ScrambleName({ firstName, lastName, className }: ScrambleNameProps) {
  const root = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = root.current;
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
    const t0 = performance.now();
    const timer = window.setInterval(() => {
      const t = performance.now() - t0;
      let pending = 0;
      slots.forEach((slot, i) => {
        if (slot.hasAttribute("data-locked")) return;
        if (t >= START_MS + i * STAGGER_MS) {
          lock(slot);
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
    }, TICK_MS);

    return () => window.clearInterval(timer);
  }, []);

  const word = (text: string, offset: number) => (
    <span aria-hidden className="scr-word">
      {Array.from(text.toUpperCase()).map((ch, i) => (
        <span
          key={offset + i}
          data-scr-slot
          className="scr-slot"
          style={{ "--i": offset + i } as React.CSSProperties}
        >
          <span className="scr-glyph scr-final">{ch}</span>
          <span data-scr-live className="scr-glyph scr-live" />
        </span>
      ))}
    </span>
  );

  return (
    <h1 ref={root} className={cn("scr-title", className)} aria-label={`${firstName} ${lastName}`}>
      {word(firstName, 0)}
      <br />
      {word(lastName, Array.from(firstName).length)}
    </h1>
  );
}
