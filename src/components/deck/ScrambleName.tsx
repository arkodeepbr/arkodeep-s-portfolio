import { useRef } from "react";

import { cn } from "@/lib/utils";
import { sfx } from "@/lib/sound";
import { useScramble } from "./useScramble";

type ScrambleNameProps = {
  firstName: string;
  lastName: string;
  className?: string;
};

/**
 * Hero name that scrambles into place. Every letter flickers through random
 * glyphs, then locks to the real letter from left to right: the first letter
 * locks at 0.9s and the last (16th) at 2.85s.
 *
 * Layout never shifts: each slot is sized by its real (hidden) letter, and the
 * flickering glyph is an absolutely positioned overlay. The slide remounts on
 * every visit, which replays the reveal.
 */
const START_MS = 900;
const STAGGER_MS = 130;

export function ScrambleName({ firstName, lastName, className }: ScrambleNameProps) {
  const root = useRef<HTMLHeadingElement>(null);
  useScramble(root, {
    start: START_MS,
    stagger: STAGGER_MS,
    // Sound follows the reveal; it only plays once the browser allows audio
    // (after the visitor's first click, tap or key press) and when not muted.
    onStart: () => sfx("charge"),
    onLock: (i, last) => sfx(last ? "settle" : "tick", i),
  });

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
