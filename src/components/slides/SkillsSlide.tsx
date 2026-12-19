import { Code2, Languages, Sparkles, Workflow } from "lucide-react";

import { Reveal, RevealGroup } from "@/components/deck/Reveal";
import { SlideShell } from "@/components/deck/SlideShell";
import { languages, skills } from "@/data/portfolio";

export function SkillsSlide() {
  return (
    <SlideShell kicker="Skills & Languages" title="Skills I use.">
      <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <RevealGroup className="grid gap-5">
          <Reveal className="glass rounded-3xl p-7">
            <h3 className="kicker mb-5 flex items-center gap-2">
              <Code2 className="size-4 text-cyan" /> Programming
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {skills.programming.map((s) => (
                <span
                  key={s}
                  className="rounded-2xl border border-glass-border bg-secondary/70 px-5 py-2.5 font-display text-lg font-medium md:text-xl"
                >
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal className="glass rounded-3xl p-7">
            <h3 className="kicker mb-5 flex items-center gap-2">
              <Sparkles className="size-4 text-indigo" /> Other
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.working.map((s) => (
                <span key={s} className="rounded-full border border-glass-border px-4 py-2 text-sm">
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
        </RevealGroup>

        <Reveal className="glass rounded-3xl p-7">
          <h3 className="kicker mb-5 flex items-center gap-2">
            <Languages className="size-4 text-cyan" /> Languages
          </h3>
          <ul className="divide-y divide-glass-border">
            {languages.map((l) => (
              <li
                key={l.name}
                className="flex items-baseline justify-between gap-4 py-4 first:pt-0 last:pb-0"
              >
                <span className="font-display text-2xl font-semibold tracking-tight">{l.name}</span>
                <span className="text-right text-sm text-muted-foreground">{l.level}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="glass rounded-3xl p-7 lg:col-span-2">
          <h3 className="kicker mb-5 flex items-center gap-2">
            <Workflow className="size-4 text-indigo" /> Used in projects
          </h3>
          <div className="flex flex-wrap gap-2">
            {skills.usedInProjects.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-glass-border px-4 py-2 text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </SlideShell>
  );
}
