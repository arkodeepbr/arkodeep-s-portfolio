import { Users } from "lucide-react";

import { Reveal, RevealGroup } from "@/components/deck/Reveal";
import { SlideShell } from "@/components/deck/SlideShell";
import { experience } from "@/data/portfolio";

export function ExperienceSlide() {
  return (
    <SlideShell kicker="Experience" title="Communities I build with.">
      <RevealGroup className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {experience.map((x) => (
          <Reveal key={x.org} className="glass rounded-3xl p-7 md:p-9">
            <div className="flex items-center justify-between gap-4">
              <span className="grid size-12 place-items-center rounded-2xl bg-secondary text-indigo">
                <Users className="size-6" />
              </span>
              <span className="flex items-center gap-2 rounded-full border border-glass-border px-3 py-1 text-xs font-medium">
                <span className="size-1.5 animate-pulse rounded-full bg-cyan" />
                {x.period}
              </span>
            </div>
            <p className="kicker mt-8">{x.role}</p>
            <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight md:text-3xl">{x.org}</h3>
            {x.note && <p className="mt-2 text-muted-foreground">({x.note})</p>}
          </Reveal>
        ))}
      </RevealGroup>
    </SlideShell>
  );
}
