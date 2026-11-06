import { Reveal, RevealGroup } from "@/components/deck/Reveal";
import { SlideShell } from "@/components/deck/SlideShell";
import { about, aboutHighlights, achievements, projects } from "@/data/portfolio";

export function AboutSlide() {
  const stats = [
    { value: "1st", label: "Prize at Hack4Soc 3.0 (IEEE)" },
    { value: String(projects.length), label: "Projects shipped" },
    { value: String(achievements.length), label: "Hackathon & coding credentials" },
  ];

  return (
    <SlideShell number="01" kicker="About" title={<>Building at the edge of <span className="text-gradient">AI, vision & IoT</span>.</>}>
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
        <Reveal className="glass rounded-3xl p-7 md:p-9">
          <p className="text-lg leading-relaxed text-foreground/90 md:text-xl">{about}</p>
          <div className="mt-7 flex flex-wrap gap-2">
            {aboutHighlights.map((h) => (
              <span key={h} className="rounded-full border border-glass-border bg-secondary/60 px-4 py-1.5 text-sm">
                {h}
              </span>
            ))}
          </div>
        </Reveal>

        <RevealGroup className="grid gap-4">
          {stats.map((s) => (
            <Reveal key={s.label} className="glass flex items-center gap-6 rounded-3xl p-6">
              <span className="text-gradient font-display text-5xl font-bold tracking-tight">{s.value}</span>
              <span className="text-muted-foreground">{s.label}</span>
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </SlideShell>
  );
}
