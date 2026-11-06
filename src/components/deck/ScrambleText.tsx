import { Fragment, useRef, type CSSProperties } from "react";

import { cn } from "@/lib/utils";
import { useScramble } from "./useScramble";

export type ScrambleTextPart = { text: string; className?: string };

type ScrambleTextProps = {
  parts: ScrambleTextPart[];
  /** When the first character locks (ms). Default: while the hero name is finishing. */
  start?: number;
  /** Gap between characters locking (ms). */
  stagger?: number;
  className?: string;
};

/**
 * Smaller sibling of ScrambleName for normal body text (e.g. the line under the
 * hero name). Same flicker-then-lock effect. Words are kept together so the
 * text still wraps normally, and every character reserves its final width so
 * nothing shifts. Screen readers get the plain text.
 */
export function ScrambleText({ parts, start = 2300, stagger = 28, className }: ScrambleTextProps) {
  const root = useRef<HTMLSpanElement>(null);
  useScramble(root, { start, stagger });

  let n = 0;
  const label = parts.map((p) => p.text).join("");

  return (
    <span ref={root} className={cn("sct", className)}>
      <span className="sr-only">{label}</span>
      <span aria-hidden>
        {parts.map((part, pi) =>
          part.text.split(/(\s+)/).map((token, ti) => {
            if (!token) return null;
            if (/^\s+$/.test(token)) return <Fragment key={`${pi}-${ti}`}>{token}</Fragment>;
            return (
              <span key={`${pi}-${ti}`} className={cn("sct-word", part.className)}>
                {Array.from(token).map((ch) => (
                  <span
                    key={n}
                    data-scr-slot
                    className="sct-slot"
                    style={{ "--i": n++ } as CSSProperties}
                  >
                    <span className="sct-final">{ch}</span>
                    <span data-scr-live className="sct-live" />
                  </span>
                ))}
              </span>
            );
          }),
        )}
      </span>
    </span>
  );
}
