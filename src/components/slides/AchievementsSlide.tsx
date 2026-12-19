import { Trophy } from "lucide-react";

import { Reveal, RevealGroup } from "@/components/deck/Reveal";
import { SlideShell } from "@/components/deck/SlideShell";
import { achievements } from "@/data/portfolio";

export function AchievementsSlide() {
  return (
    <SlideShell kicker="Achievements" title="Proof of practice.">
      <RevealGroup className="grid gap-3 md:grid-cols-2">
        {achievements.map((item, index) => (
          <Reveal key={item.title} className="glass flex items-start gap-4 rounded-3xl p-5">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-secondary text-winner">
              <Trophy className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                <span className="kicker">{item.date}</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{item.org}</p>
              {item.result && <p className="mt-3 text-sm font-medium text-winner">{item.result}</p>}
            </div>
            <span className="font-mono text-xs text-muted-foreground">
              {String(index + 1).padStart(2, "0")}
            </span>
          </Reveal>
        ))}
      </RevealGroup>
    </SlideShell>
  );
}
