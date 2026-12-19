import { motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

import { profile, slideAt, slides } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

type ChromeProps = {
  index: number;
  onSelect: (index: number) => void;
};

export function ProgressBar({ index }: { index: number }) {
  const progress = (index + 1) / slides.length;
  return (
    <div
      className="fixed inset-x-0 top-0 z-40 h-[3px] bg-border/40"
      role="progressbar"
      aria-label="Portfolio slide progress"
      aria-valuemin={1}
      aria-valuemax={slides.length}
      aria-valuenow={index + 1}
      aria-valuetext={`${slideAt(index).label}, slide ${index + 1} of ${slides.length}`}
    >
      <motion.div
        className="bg-gradient-accent h-full origin-left shadow-glow"
        initial={false}
        animate={{ scaleX: progress }}
        transition={{ type: "spring", stiffness: 120, damping: 24 }}
      />
    </div>
  );
}

export function TopBar({ onSelect }: Pick<ChromeProps, "onSelect">) {
  return (
    <div className="fixed inset-x-0 top-0 z-30 flex items-center justify-between px-5 pt-5 sm:px-8 sm:pt-6">
      <button
        onClick={() => onSelect(0)}
        className="glass flex h-10 items-center gap-2 rounded-full pl-1.5 pr-1.5 text-sm sm:pr-4 font-medium"
        aria-label="Go to first slide"
      >
        <span className="bg-gradient-accent grid size-7 place-items-center rounded-full text-xs font-bold text-primary-foreground">
          AB
        </span>
        <span className="hidden sm:inline">{profile.name}</span>
      </button>
      <ThemeToggle />
    </div>
  );
}

export function DotNav({ index, onSelect }: ChromeProps) {
  return (
    <nav
      aria-label="Slides"
      className="fixed right-6 top-1/2 z-30 hidden -translate-y-1/2 sm:block"
    >
      <ul className="flex flex-col items-end gap-3">
        {slides.map((s, i) => {
          const active = i === index;
          return (
            <li key={s.id}>
              <button
                onClick={() => onSelect(i)}
                aria-label={`Go to ${s.label}`}
                aria-current={active ? "step" : undefined}
                className="group flex items-center gap-3 py-0.5"
              >
                <span
                  className={cn(
                    "kicker hidden translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:inline",
                    active && "text-foreground",
                  )}
                >
                  {s.label}
                </span>
                <span
                  className={cn(
                    "block rounded-full transition-all duration-300",
                    active
                      ? "bg-gradient-accent h-6 w-1.5 shadow-glow sm:h-7 sm:w-2"
                      : "size-1.5 bg-muted-foreground/40 group-hover:bg-foreground sm:size-2",
                  )}
                />
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function BottomBar({ index, onSelect }: ChromeProps) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex items-center justify-between bg-linear-to-t from-background via-background/80 to-transparent px-5 pb-5 pt-10 sm:bg-none sm:px-8 sm:pb-6 sm:pt-0">
      <div className="kicker pointer-events-auto">
        <span className="text-foreground">{pad(index + 1)}</span>
        <span className="mx-2">/</span>
        {pad(slides.length)}
        <span className="ml-3 hidden sm:inline">{slideAt(index).label}</span>
      </div>
      <div className="pointer-events-auto flex gap-2">
        <button
          onClick={() => onSelect(index - 1)}
          disabled={index === 0}
          aria-label="Previous slide"
          className="glass grid size-10 place-items-center rounded-full transition-opacity disabled:opacity-30"
        >
          <ChevronUp className="size-4" />
        </button>
        <button
          onClick={() => onSelect(index + 1)}
          disabled={index === slides.length - 1}
          aria-label="Next slide"
          className="glass grid size-10 place-items-center rounded-full transition-opacity disabled:opacity-30"
        >
          <ChevronDown className="size-4" />
        </button>
      </div>
    </div>
  );
}
