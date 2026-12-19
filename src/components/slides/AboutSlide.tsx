import { BriefcaseBusiness, GraduationCap } from "lucide-react";

import { Reveal, RevealGroup } from "@/components/deck/Reveal";
import { SlideShell } from "@/components/deck/SlideShell";
import { about, aboutHighlights, education, experience } from "@/data/portfolio";

export function AboutSlide() {
  return (
    <SlideShell
      kicker="About"
      titleClassName="text-[clamp(2.75rem,7.5vw,6.5rem)] leading-none"
      title={
        <>
          Building at the edge of <span className="text-gradient">AI, vision & IoT</span>.
        </>
      }
    >
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="space-y-6">
          <Reveal className="glass rounded-3xl p-7 md:p-8">
            <p className="text-lg leading-relaxed text-foreground/90">{about}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {aboutHighlights.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-glass-border bg-secondary/60 px-4 py-1.5 text-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
        <RevealGroup className="grid gap-4">
          <Reveal className="glass rounded-3xl p-6">
            <h3 className="kicker mb-4 flex items-center gap-2">
              <GraduationCap className="size-4 text-cyan" /> Education
            </h3>
            {education.map((item) => (
              <div
                key={item.school}
                className="border-t border-glass-border py-3 first:border-0 first:pt-0"
              >
                <div className="flex justify-between gap-4">
                  <h4 className="font-display text-lg font-semibold">{item.school}</h4>
                  <span className="kicker text-right">{item.period}</span>
                </div>
                <p className="text-sm text-muted-foreground">{item.detail}</p>
              </div>
            ))}
          </Reveal>
          <Reveal className="glass rounded-3xl p-6">
            <h3 className="kicker mb-4 flex items-center gap-2">
              <BriefcaseBusiness className="size-4 text-indigo" /> Experience
            </h3>
            {experience.map((item) => (
              <div
                key={item.org}
                className="border-t border-glass-border py-3 first:border-0 first:pt-0"
              >
                <div className="flex justify-between gap-4">
                  <h4 className="font-display text-lg font-semibold">{item.org}</h4>
                  <span className="kicker text-right">{item.period}</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {item.role}
                  {item.note ? ` · ${item.note}` : ""}
                </p>
              </div>
            ))}
          </Reveal>
        </RevealGroup>
      </div>
    </SlideShell>
  );
}
