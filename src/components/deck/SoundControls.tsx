import { Volume2, VolumeX } from "lucide-react";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";
import { sfx, toggleMute, unlockAudio, useSound } from "@/lib/sound";

/**
 * Sound on/off button next to the theme toggle: mutes or unmutes the name-reveal
 * and click effects. Also unlocks audio on the first user gesture and plays the
 * subtle click effect for buttons and links.
 */
export function SoundControls() {
  const { muted } = useSound();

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

  return (
    <div className="flex items-center gap-2" role="group" aria-label="Sound">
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
