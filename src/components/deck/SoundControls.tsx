import { LoaderCircle, Music, Volume2, VolumeX } from "lucide-react";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";
import { sfx, toggleMusic, toggleMute, unlockAudio, useSound } from "@/lib/sound";

/**
 * Two small buttons next to the theme toggle: background music (off until
 * clicked) and a global mute for music + UI effects. Also unlocks audio on the
 * first user gesture and plays the subtle click effect for buttons and links.
 */
export function SoundControls() {
  const { music, muted, loading, error } = useSound();

  useEffect(() => {
    const unlock = () => unlockAudio();
    const onClick = (e: MouseEvent) => {
      const el =
        e.target instanceof Element
          ? e.target.closest<HTMLElement>("button, a, [role='button'], summary")
          : null;
      if (!el) return;
      const mode = el.closest<HTMLElement>("[data-sfx]")?.dataset["sfx"];
      if (mode === "none") return;
      sfx(mode === "theme" ? "theme" : "click");
    };
    window.addEventListener("pointerdown", unlock, { passive: true });
    window.addEventListener("keydown", unlock);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const musicOn = music && !muted;
  return (
    <div className="flex items-center gap-2" role="group" aria-label="Sound">
      <Button
        variant={musicOn ? "hero" : "glass"}
        size="icon"
        className="relative"
        data-sfx="none"
        onClick={() => void toggleMusic()}
        aria-pressed={music}
        aria-label={music ? "Turn background music off" : "Turn background music on"}
        title={
          error ? "Music could not start. Tap to try again." : music ? "Music on" : "Music off"
        }
      >
        {loading ? <LoaderCircle className="animate-spin" /> : <Music />}
        {!music && (
          <span
            aria-hidden
            className="pointer-events-none absolute h-px w-5 -rotate-45 bg-current opacity-80"
          />
        )}
      </Button>
      <Button
        variant="glass"
        size="icon"
        data-sfx="none"
        onClick={toggleMute}
        aria-pressed={muted}
        aria-label={muted ? "Unmute all sound" : "Mute all sound"}
        title={muted ? "Sound muted" : "Sound on"}
      >
        {muted ? <VolumeX /> : <Volume2 />}
      </Button>
    </div>
  );
}
