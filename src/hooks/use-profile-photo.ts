import { useEffect, useState } from "react";

import { profile } from "@/data/portfolio";

/** One preload per image URL, shared by every slide that shows the photo. */
const preloads = new Map<string, Promise<boolean>>();

export function preloadImage(src: string): Promise<boolean> {
  let pending = preloads.get(src);
  if (!pending) {
    pending = new Promise<boolean>((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img.naturalWidth > 0);
      img.onerror = () => resolve(false);
      img.src = src;
    });
    preloads.set(src, pending);
  }
  return pending;
}

/**
 * Returns the profile photo URL only once it has actually loaded.
 * Returns null while loading, when disabled, or when the file is missing —
 * so callers render nothing at all in those cases.
 */
export function useProfilePhoto(source: string | undefined = profile.profileImage): string | null {
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);

  useEffect(() => {
    const src = source;
    if (!profile.showProfilePhoto || !src) return;
    let active = true;
    void preloadImage(src).then((ok) => {
      if (active && ok) setLoadedSrc(src);
    });
    return () => {
      active = false;
    };
  }, [source]);

  return loadedSrc;
}
