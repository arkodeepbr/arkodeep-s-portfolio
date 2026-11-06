import { useLayoutEffect, useRef } from "react";

import { cn } from "@/lib/utils";

type CinematicNameProps = {
  firstName: string;
  lastName: string;
  className?: string;
};

/**
 * Hero name split into letters for the cinematic reveal (CSS keyframes in
 * styles.css, `.name-letter`). Only transform / filter / opacity animate, so
 * there is no layout shift. The slide remounts on every visit, which replays it.
 */
export function CinematicName({ firstName, lastName, className }: CinematicNameProps) {
  const gradientWord = useRef<HTMLSpanElement>(null);

  // Give each gradient letter its own slice of one shared gradient, so the
  // last name reads as a single continuous gradient.
  useLayoutEffect(() => {
    const word = gradientWord.current;
    if (!word) return;
    const measure = () => {
      word.style.setProperty("--word-w", `${word.offsetWidth}px`);
      for (const el of Array.from(word.children) as HTMLElement[]) {
        el.style.setProperty("--x", `${el.offsetLeft}px`);
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(word);
    return () => ro.disconnect();
  }, []);

  const letters = (text: string, offset: number, gradient: boolean) =>
    Array.from(text).map((ch, i) => {
      const n = offset + i;
      return (
        <span
          key={n}
          className={cn("name-letter", gradient && "name-letter-gradient")}
          style={{ "--i": n, "--dx": `${((n % 3) - 1) * 0.22}em` } as React.CSSProperties}
        >
          {ch}
        </span>
      );
    });

  const firstLen = Array.from(firstName).length;

  return (
    <h1 className={cn("hero-title", className)} aria-label={`${firstName} ${lastName}`}>
      <span aria-hidden className="name-word">
        {letters(firstName, 0, false)}
      </span>
      <br />
      <span aria-hidden ref={gradientWord} className="name-word">
        {letters(lastName, firstLen, true)}
      </span>
    </h1>
  );
}
