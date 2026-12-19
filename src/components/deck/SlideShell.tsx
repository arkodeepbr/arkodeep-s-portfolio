import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { useDeck } from "./DeckContext";
import { Reveal } from "./Reveal";

type SlideShellProps = {
  kicker?: string;
  title?: ReactNode;
  /** Extra classes for the title heading (e.g. "heavy-title"). */
  titleClassName?: string;
  children: ReactNode;
  className?: string;
  /** Full-width content shown below the slide, reached by scrolling. */
  footer?: ReactNode;
};

/**
 * Common layout for a slide. The outer element is the slide's own scroll
 * container (data-slide-scroll) so tall content stays reachable on small
 * screens; the deck only changes slide once this container hits its edge.
 */
export function SlideShell({
  kicker,
  title,
  titleClassName,
  children,
  className,
  footer,
}: SlideShellProps) {
  const { index } = useDeck();
  const number = String(index + 1).padStart(2, "0");
  return (
    <div data-slide-scroll className="no-scrollbar h-full w-full overflow-y-auto">
      <div
        className={cn(
          "mx-auto flex min-h-full w-full max-w-6xl flex-col justify-center px-6 py-20 sm:px-10 md:py-24 lg:pr-24",
          className,
        )}
      >
        {(kicker || title) && (
          <header className="mb-8 text-center md:mb-10">
            {kicker && (
              <Reveal className="kicker mb-4 flex items-center justify-center gap-3">
                <span className="text-gradient font-semibold">{number}</span>
                <span className="h-px w-8 bg-border" />
                {kicker}
              </Reveal>
            )}
            {title && (
              <Reveal>
                <h2 className={cn("slide-title", titleClassName)}>{title}</h2>
              </Reveal>
            )}
          </header>
        )}
        {children}
      </div>
      {footer}
    </div>
  );
}
