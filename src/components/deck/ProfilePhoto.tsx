import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";

type ProfilePhotoProps = {
  src: string;
  alt: string;
  shape?: "rounded" | "circle";
  className?: string;
};

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Profile photo with a glowing gradient ring. Only render this once the image
 * has loaded (see useProfilePhoto) — it has no placeholder state on purpose.
 */
export function ProfilePhoto({ src, alt, shape = "rounded", className }: ProfilePhotoProps) {
  const reduce = useReducedMotion();
  const outer = shape === "circle" ? "rounded-full" : "rounded-[2rem]";
  const inner = shape === "circle" ? "rounded-full" : "rounded-[calc(2rem-3px)]";

  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94, filter: "blur(8px)" }}
      animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: reduce ? 0.2 : 0.9, ease }}
      className={cn("relative aspect-square shrink-0 [perspective:1000px]", className)}
    >
      <div className={cn("size-full", !reduce && "photo-float")}>
        <motion.div
          {...(reduce ? {} : { whileHover: { rotateX: 5, rotateY: -7, scale: 1.03 } })}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
          className={cn("relative size-full", outer)}
        >
          <div
            aria-hidden
            className={cn(
              "bg-gradient-accent absolute -inset-3 blur-2xl [opacity:calc(var(--glow-strength)*1.4)]",
              outer,
            )}
          />
          <div className={cn("bg-gradient-accent shadow-glow relative size-full p-[3px]", outer)}>
            <img
              src={src}
              alt={alt}
              draggable={false}
              className={cn("size-full bg-card object-cover", inner)}
            />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
