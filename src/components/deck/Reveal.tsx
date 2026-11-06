import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

import { itemVariants, staggerVariants } from "./motion";

/** A staggered-reveal item. Must sit inside a slide (or a <RevealGroup>). */
export function Reveal({ children, ...props }: HTMLMotionProps<"div">) {
  const reduce = useReducedMotion();
  return (
    <motion.div {...(reduce ? {} : { variants: itemVariants })} {...props}>
      {children}
    </motion.div>
  );
}

/** Nested group that staggers its own <Reveal> children. */
export function RevealGroup({ children, ...props }: HTMLMotionProps<"div">) {
  return (
    <motion.div variants={staggerVariants} {...props}>
      {children}
    </motion.div>
  );
}
