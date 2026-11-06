import { Award } from "lucide-react";

import { Reveal, RevealGroup } from "@/components/deck/Reveal";
import { SlideShell } from "@/components/deck/SlideShell";
import { achievements } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function AchievementsSlide() {
  return (
    <SlideShell number="05" kicker="Certifications & Achievements" title="On the leaderboard.">
      <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((a, i) => (
          <Reveal
            key={a.title}
            className={cn(
              "glass group flex flex-col rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1",
              i === 0 && "ring-gradient shadow-glow",
            )}
          >
            <div className="flex items-center justify-between">
              <Award className={cn("size-5", i === 0 ? "text-winner" : "text-cyan")} />
              <span className="kicker">{a.date}</span>
            </div>
            <h3 className="mt-6 font-display text-xl font-semibold leading-snug tracking-tight">{a.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{a.org}</p>
            {a.result && (
              <span className="text-gradient mt-4 text-sm font-semibold uppercase tracking-wider">{a.result}</span>
            )}
          </Reveal>
        ))}
      </RevealGroup>
    </SlideShell>
  );
}
