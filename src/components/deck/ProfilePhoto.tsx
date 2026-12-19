import { motion, useReducedMotion } from "framer-motion";

type ProfilePhotoProps = {
  src: string;
  alt: string;
  className?: string;
};

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Transparent profile cutout with an upward reveal. Only render this once the image
 * has loaded (see useProfilePhoto) — it has no placeholder state on purpose.
 */
export function ProfilePhoto({ src, alt, className }: ProfilePhotoProps) {
  const reduce = useReducedMotion();

  return (
    <motion.img
      src={src}
      alt={alt}
      draggable={false}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 150 }}
      animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
      transition={{ duration: reduce ? 0.2 : 0.9, ease }}
      className={className}
      style={{ objectFit: "contain" }}
    />
  );
}
