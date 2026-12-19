import { GraduationCap, Users } from "lucide-react";

import { Reveal, RevealGroup } from "@/components/deck/Reveal";
import { SlideShell } from "@/components/deck/SlideShell";
import { education, experience } from "@/data/portfolio";

export function JourneySlide() {
  return (
    <SlideShell kicker="Journey" title="Where I learn and build.">
      <div className="grid gap-6 lg:grid-cols-2">
        <section aria-labelledby="education-heading">
          <h3 id="education-heading" className="kicker mb-4 text-center">
            Education
          </h3>
          <RevealGroup className="grid gap-4">
            {education.map((e, i) => (
              <Reveal
                key={e.school}
                className={`glass rounded-3xl p-6 ${i === 0 ? "ring-gradient" : ""}`}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="grid size-11 place-items-center rounded-2xl bg-secondary text-cyan">
                    <GraduationCap className="size-5" />
                  </span>
                  <span className="kicker text-right">{e.period}</span>
                </div>
                <h4 className="mt-5 font-display text-xl font-semibold tracking-tight md:text-2xl">
                  {e.school}
                </h4>
                <p className="mt-1 text-muted-foreground">{e.detail}</p>
              </Reveal>
            ))}
          </RevealGroup>
        </section>
        <section aria-labelledby="experience-heading">
          <h3 id="experience-heading" className="kicker mb-4 text-center">
            Experience
          </h3>
          <RevealGroup className="grid gap-4">
            {experience.map((x) => (
              <Reveal key={x.org} className="glass rounded-3xl p-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="grid size-11 place-items-center rounded-2xl bg-secondary text-indigo">
                    <Users className="size-5" />
                  </span>
                  <span className="flex items-center gap-2 rounded-full border border-glass-border px-3 py-1 text-xs font-medium">
                    <span className="size-1.5 animate-pulse rounded-full bg-cyan" />
                    {x.period}
                  </span>
                </div>
                <p className="kicker mt-5">{x.role}</p>
                <h4 className="mt-1 font-display text-xl font-semibold tracking-tight md:text-2xl">
                  {x.org}
                </h4>
                {x.note && <p className="mt-1 text-muted-foreground">({x.note})</p>}
              </Reveal>
            ))}
          </RevealGroup>
        </section>
      </div>
    </SlideShell>
  );
}
