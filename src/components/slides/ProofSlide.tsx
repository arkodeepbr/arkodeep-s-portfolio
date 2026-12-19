import { Award, Code2, Languages, Sparkles } from "lucide-react";

import { Reveal, RevealGroup } from "@/components/deck/Reveal";
import { SlideShell } from "@/components/deck/SlideShell";
import { achievements, languages, skills } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function ProofSlide() {
  return (
    <SlideShell kicker="Proof & Toolkit" title="What I bring.">
      <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        <section aria-labelledby="achievements-heading">
          <h3 id="achievements-heading" className="kicker mb-4 text-center">
            Certifications & Achievements
          </h3>
          <RevealGroup className="grid gap-3 sm:grid-cols-2">
            {achievements.map((a, i) => (
              <Reveal
                key={a.title}
                className={cn("glass rounded-3xl p-5", i === 0 && "ring-gradient shadow-glow")}
              >
                <div className="flex items-center justify-between gap-3">
                  <Award className={cn("size-5", i === 0 ? "text-winner" : "text-cyan")} />
                  <span className="kicker">{a.date}</span>
                </div>
                <h4 className="mt-4 font-display text-lg font-semibold leading-snug tracking-tight">
                  {a.title}
                </h4>
                <p className="mt-1 text-sm text-muted-foreground">{a.org}</p>
                {a.result && (
                  <span className="text-gradient mt-3 block text-sm font-semibold uppercase tracking-wider">
                    {a.result}
                  </span>
                )}
              </Reveal>
            ))}
          </RevealGroup>
        </section>
        <section aria-labelledby="skills-heading" className="grid gap-4 self-start">
          <h3 id="skills-heading" className="sr-only">
            Skills & Languages
          </h3>
          <Reveal className="glass rounded-3xl p-6">
            <h4 className="kicker mb-4 flex items-center gap-2">
              <Code2 className="size-4 text-cyan" /> Programming
            </h4>
            <div className="flex flex-wrap gap-2">
              {skills.programming.map((s) => (
                <span
                  key={s}
                  className="rounded-2xl border border-glass-border bg-secondary/70 px-3 py-2 font-display font-medium"
                >
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal className="glass rounded-3xl p-6">
            <h4 className="kicker mb-4 flex items-center gap-2">
              <Sparkles className="size-4 text-indigo" /> Other
            </h4>
            <div className="flex flex-wrap gap-2">
              {skills.working.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-glass-border px-3 py-1.5 text-sm"
                >
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal className="glass rounded-3xl p-6">
            <h4 className="kicker mb-4 flex items-center gap-2">
              <Languages className="size-4 text-cyan" /> Languages
            </h4>
            <ul className="divide-y divide-glass-border">
              {languages.map((l) => (
                <li
                  key={l.name}
                  className="flex items-baseline justify-between gap-4 py-2 first:pt-0 last:pb-0"
                >
                  <span className="font-display text-xl font-semibold tracking-tight">
                    {l.name}
                  </span>
                  <span className="text-right text-sm text-muted-foreground">{l.level}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
      </div>
    </SlideShell>
  );
}
