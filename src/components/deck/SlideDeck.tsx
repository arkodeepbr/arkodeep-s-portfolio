import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState, type ComponentType } from "react";

import { AboutSlide } from "@/components/slides/AboutSlide";
import { AchievementsSlide } from "@/components/slides/AchievementsSlide";
import { ContactSlide } from "@/components/slides/ContactSlide";
import { SkillsSlide } from "@/components/slides/SkillsSlide";
import { HeroSlide } from "@/components/slides/HeroSlide";
import { ProjectsSlide } from "@/components/slides/ProjectsSlide";
import { slideAt, slides, type SlideId } from "@/data/portfolio";
import { AnimatedBackground } from "./AnimatedBackground";
import { BottomBar, DotNav, ProgressBar, TopBar } from "./DeckChrome";
import { DeckContext } from "./DeckContext";
import { LightningCursor } from "./LightningCursor";
import { unlockSound, playClickSound } from "@/lib/sound-effects";
import { reducedSlideVariants, slideVariants } from "./motion";

/** Order must match `slides` in src/data/portfolio.ts. */
const SLIDE_COMPONENTS: Record<SlideId, ComponentType> = {
  home: HeroSlide,
  about: AboutSlide,
  skills: SkillsSlide,
  projects: ProjectsSlide,
  achievements: AchievementsSlide,
  contact: ContactSlide,
};

const LAST = slides.length - 1;

function scrollerOf(target: EventTarget | null): HTMLElement | null {
  return target instanceof Element ? target.closest<HTMLElement>("[data-slide-scroll]") : null;
}

/** Can this slide's own content still scroll in direction `dir` (+1 down, -1 up)? */
function canScroll(el: HTMLElement | null, dir: number) {
  if (!el) return false;
  return dir > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 2 : el.scrollTop > 2;
}

function isTypingTarget(t: EventTarget | null) {
  return (
    t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))
  );
}

type SlideDeckProps = {
  initialId?: string | undefined;
  onSlideChange?: (id: SlideId) => void;
};

export function SlideDeck({ initialId, onSlideChange }: SlideDeckProps) {
  const reduce = useReducedMotion();
  const initialIndex = Math.max(
    0,
    slides.findIndex((s) => s.id === initialId),
  );
  const [[index, dir], setState] = useState<[number, number]>([initialIndex, 0]);
  const indexRef = useRef(index);
  const lockedUntil = useRef(0);
  const touch = useRef<{ x: number; y: number; up: boolean; down: boolean } | null>(null);

  const go = useCallback(
    (target: number) => {
      const current = indexRef.current;
      const next = Math.min(LAST, Math.max(0, target));
      const now = Date.now();
      if (next === current || now < lockedUntil.current) return;
      lockedUntil.current = now + (reduce ? 250 : 480);
      indexRef.current = next;
      setState([next, next > current ? 1 : -1]);
      onSlideChange?.(slideAt(next).id);
    },
    [onSlideChange, reduce],
  );

  // Unlock audio on the first gesture and add a subtle sound to controls.
  useEffect(() => {
    const onPointerDown = () => unlockSound();
    const onClick = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest("button, a")) {
        playClickSound();
      }
    };
    window.addEventListener("pointerdown", onPointerDown, { once: true });
    window.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("click", onClick);
    };
  }, []);

  // Keyboard
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || isTypingTarget(e.target)) return;
      const onControl = e.target instanceof HTMLElement && e.target.closest("button, a");
      switch (e.key) {
        case "ArrowDown":
        case "ArrowRight":
        case "PageDown":
          e.preventDefault();
          go(indexRef.current + 1);
          break;
        case " ":
          if (onControl) return;
          e.preventDefault();
          go(indexRef.current + (e.shiftKey ? -1 : 1));
          break;
        case "ArrowUp":
        case "ArrowLeft":
        case "PageUp":
          e.preventDefault();
          go(indexRef.current - 1);
          break;
        case "Home":
          go(0);
          break;
        case "End":
          go(LAST);
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  // Wheel / trackpad + touch swipe (window-level so chrome overlays count too)
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 8 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const d = Math.sign(e.deltaY);
      if (canScroll(scrollerOf(e.target), d)) return;
      go(indexRef.current + d);
    };
    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      const sc = scrollerOf(e.target);
      touch.current = { x: t.clientX, y: t.clientY, up: canScroll(sc, -1), down: canScroll(sc, 1) };
    };
    const onTouchEnd = (e: TouchEvent) => {
      const start = touch.current;
      touch.current = null;
      const t = e.changedTouches[0];
      if (!start || !t) return;
      const dx = t.clientX - start.x;
      const dy = t.clientY - start.y;
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
        go(indexRef.current + (dx < 0 ? 1 : -1));
      } else if (Math.abs(dy) > 60) {
        const d = dy < 0 ? 1 : -1;
        if ((d > 0 && start.down) || (d < 0 && start.up)) return;
        go(indexRef.current + d);
      }
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [go]);

  const ctx = useMemo(
    () => ({ index, goTo: (id: SlideId) => go(slides.findIndex((s) => s.id === id)) }),
    [index, go],
  );

  const slide = slideAt(index);
  const Current = SLIDE_COMPONENTS[slide.id];

  return (
    <MotionConfig reducedMotion="user">
      <DeckContext.Provider value={ctx}>
        <AnimatedBackground />
        <ProgressBar index={index} />
        <TopBar onSelect={go} />
        <main className="relative h-dvh w-full overflow-hidden" aria-label="Portfolio presentation">
          <p className="sr-only" aria-live="polite" aria-atomic="true">
            {slide.label}, slide {index + 1} of {slides.length}
          </p>
          <AnimatePresence initial custom={dir}>
            <motion.section
              key={slide.id}
              role="region"
              aria-label={slide.label}
              aria-roledescription="slide"
              className="absolute inset-0 will-change-[transform,opacity]"
              custom={dir}
              variants={reduce ? reducedSlideVariants : slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              <Current />
            </motion.section>
          </AnimatePresence>
        </main>
        <DotNav index={index} onSelect={go} />
        <BottomBar index={index} onSelect={go} />
        <LightningCursor />
      </DeckContext.Provider>
    </MotionConfig>
  );
}
