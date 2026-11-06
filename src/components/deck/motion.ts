import type { Variants } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

/** Whole-slide transition: fade + slide + slight scale, direction-aware. */
export const slideVariants: Variants = {
  enter: (dir: number) => ({ opacity: 0, y: dir * 80, scale: 0.96 }),
  center: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease, when: "beforeChildren", staggerChildren: 0.08 },
  },
  exit: (dir: number) => ({
    opacity: 0,
    y: dir * -60,
    scale: 0.98,
    transition: { duration: 0.45, ease },
  }),
};

/** Container that staggers its <Reveal> children. */
export const staggerVariants: Variants = {
  enter: {},
  center: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

/** Individual staggered item. */
export const itemVariants: Variants = {
  enter: { opacity: 0, y: 24, filter: "blur(6px)" },
  center: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease } },
};

/** Reduced-motion fallbacks: opacity only. */
export const reducedSlideVariants: Variants = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: 0.2, staggerChildren: 0 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};
