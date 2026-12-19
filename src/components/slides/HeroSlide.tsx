import { ArrowRight, Download, Github, Linkedin, MapPin } from "lucide-react";

import { useDeck } from "@/components/deck/DeckContext";
import { ProfilePhoto } from "@/components/deck/ProfilePhoto";
import { Reveal } from "@/components/deck/Reveal";
import { ScrambleName } from "@/components/deck/ScrambleName";
import { ScrambleText, type ScrambleTextPart } from "@/components/deck/ScrambleText";
import { SlideShell } from "@/components/deck/SlideShell";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/portfolio";
import { useProfilePhoto } from "@/hooks/use-profile-photo";

/** Role line split so "Data Science" can be set in a lighter italic. */
function roleParts(text: string): ScrambleTextPart[] {
  const [before, after] = text.split("Data Science");
  if (after === undefined) return [{ text }];
  return [{ text: before ?? "" }, { text: "Data Science", className: "sct-em" }, { text: after }];
}

export function HeroSlide() {
  const { goTo } = useDeck();
  const photo = useProfilePhoto();

  return (
    <SlideShell>
      <div aria-hidden className="hero-glow pointer-events-none fixed inset-0 -z-10" />
      <div className="hero-content relative hero-layout">
        <div className="hero-copy">
          <Reveal className="kicker mb-8 flex items-center gap-3">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-cyan opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-cyan" />
            </span>
            Portfolio
          </Reveal>

          <Reveal>
            <div className="scr-wrap relative w-fit">
              <ScrambleName firstName={profile.firstName} lastName={profile.lastName} />
            </div>
          </Reveal>

          <Reveal className="mt-8 max-w-xl text-lg text-muted-foreground md:text-2xl">
            <ScrambleText parts={roleParts(profile.role)} />
          </Reveal>
          <Reveal className="mt-4 max-w-2xl text-base text-muted-foreground md:text-lg">
            Building edge-first and agentic AI projects at hackathons.
          </Reveal>

          <Reveal className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="size-4 text-cyan" />
            {profile.location}
          </Reveal>

          <Reveal className="mt-12 flex flex-wrap items-center gap-3">
            <Button variant="hero" size="xl" asChild>
              <a href={profile.resumeUrl} download="Arkodeep_Banerjee_Resume.pdf">
                <Download /> Download resume
              </a>
            </Button>
            <Button variant="glass" size="xl" onClick={() => goTo("projects")}>
              View projects <ArrowRight />
            </Button>
            <Button variant="glass" size="xl" onClick={() => goTo("contact")}>
              Get in touch
            </Button>
            <div className="ml-1 flex gap-2">
              <Button variant="glass" size="icon-lg" asChild>
                <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                  <Github />
                </a>
              </Button>
              <Button variant="glass" size="icon-lg" asChild>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin />
                </a>
              </Button>
            </div>
          </Reveal>

          <Reveal className="kicker mt-16 hidden md:block">
            Scroll, swipe or use the arrow keys
          </Reveal>
        </div>
        {photo && <ProfilePhoto src={photo} alt={profile.name} className="hero-photo" />}
      </div>
    </SlideShell>
  );
}
