import { GraduationCap } from "lucide-react";

import { Reveal, RevealGroup } from "@/components/deck/Reveal";
import { SlideShell } from "@/components/deck/SlideShell";
import { education } from "@/data/portfolio";

export function EducationSlide() {
  return (
    <SlideShell number="02" kicker="Education" title="Where I'm learning.">
      <RevealGroup className="relative grid gap-5 md:grid-cols-2">
        {education.map((e, i) => (
          <Reveal
            key={e.school}
            className={`glass group relative overflow-hidden rounded-3xl p-7 md:p-9 ${i === 0 ? "ring-gradient" : ""}`}
          >
            <div className="bg-gradient-accent absolute -right-16 -top-16 size-40 rounded-full opacity-10 blur-2xl transition-opacity group-hover:opacity-25" />
            <div className="flex items-center justify-between gap-4">
              <span className="grid size-12 place-items-center rounded-2xl bg-secondary text-cyan">
                <GraduationCap className="size-6" />
              </span>
              <span className="kicker">{e.period}</span>
            </div>
            <h3 className="mt-8 font-display text-2xl font-semibold tracking-tight md:text-3xl">{e.school}</h3>
            <p className="mt-2 text-lg text-muted-foreground">{e.detail}</p>
          </Reveal>
        ))}
      </RevealGroup>
    </SlideShell>
  );
}
