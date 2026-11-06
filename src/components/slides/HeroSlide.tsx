import { ArrowRight, Github, Linkedin, MapPin } from "lucide-react";

import { useDeck } from "@/components/deck/DeckContext";
import { Reveal } from "@/components/deck/Reveal";
import { SlideShell } from "@/components/deck/SlideShell";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/portfolio";

export function HeroSlide() {
  const { goTo } = useDeck();
  return (
    <SlideShell>
      <Reveal className="kicker mb-8 flex items-center gap-3">
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-cyan opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-cyan" />
        </span>
        Portfolio
      </Reveal>

      <Reveal>
        <h1 className="hero-title">
          {profile.firstName}
          <br />
          <span className="text-gradient">{profile.lastName}</span>
        </h1>
      </Reveal>

      <Reveal className="mt-8 max-w-xl text-lg text-muted-foreground md:text-2xl">
        {profile.role}
      </Reveal>

      <Reveal className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
        <MapPin className="size-4 text-cyan" />
        {profile.location}
      </Reveal>

      <Reveal className="mt-12 flex flex-wrap items-center gap-3">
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
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin />
            </a>
          </Button>
        </div>
      </Reveal>

      <Reveal className="kicker mt-16 hidden md:block">Scroll, swipe or use the arrow keys</Reveal>
    </SlideShell>
  );
}
