import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, MapPin } from "lucide-react";

import { useDeck } from "@/components/deck/DeckContext";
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
  const photo = useProfilePhoto(profile.showProfilePhoto ? profile.heroImage : undefined);
  const reduce = useReducedMotion();

  return (
    <SlideShell>
      <div aria-hidden className="hero-glow pointer-events-none fixed inset-0 -z-10" />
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

        <Reveal className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="size-4 text-cyan" />
          {profile.location}
        </Reveal>

        <Reveal className="mt-12 flex flex-wrap items-center gap-3">
          <Button variant="hero" size="xl" asChild>
            <a href={profile.resumeUrl} download="Arkodeep_Banerjee_Resume.pdf">
              <Download /> Download Resume
            </a>
          </Button>
          <Button variant="hero" size="xl" onClick={() => goTo("projects")}>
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

      {/* Transparent cut-out on the right (below the text on phones). Never
          inside a card or frame; see .hero-portrait for the placement. */}
      {photo && (
        <motion.div
          className="hero-portrait"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 70 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{
            duration: reduce ? 0.2 : 0.9,
            delay: reduce ? 0 : 0.35,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div aria-hidden className="hero-portrait-glow" />
          <div className="hero-portrait-clip">
            <img
              src={photo}
              alt={profile.name}
              width={991}
              height={1400}
              draggable={false}
              className="hero-portrait-img"
            />
          </div>
        </motion.div>
      )}
    </SlideShell>
  );
}
