import { ProfilePhoto } from "@/components/deck/ProfilePhoto";
import { Reveal, RevealGroup } from "@/components/deck/Reveal";
import { SlideShell } from "@/components/deck/SlideShell";
import { about, aboutHighlights, achievements, profile, projects } from "@/data/portfolio";
import { useProfilePhoto } from "@/hooks/use-profile-photo";
import { cn } from "@/lib/utils";

export function AboutSlide() {
  const photo = useProfilePhoto();
  const stats = [
    { value: "1st", label: "Prize at Hack4Soc 3.0 (IEEE)" },
    { value: String(projects.length), label: "Projects built" },
    { value: String(achievements.length), label: "Hackathon & coding credentials" },
  ];

  return (
    <SlideShell kicker="About" titleClassName="!text-[clamp(2.75rem,7.5vw,6.5rem)] !leading-[1]" title={<>Building at the edge of <span className="text-gradient">AI, vision & IoT</span>.</>}>
      {/* Without a photo this is the original two-column grid. Once the photo
          loads it sits above the text on small screens and tops the right
          column on large ones. */}
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
        {photo && (
          <ProfilePhoto
            src={photo}
            alt={profile.name}
            shape="circle"
            className="w-36 sm:w-44 lg:col-start-2 lg:row-start-1 lg:mx-auto lg:w-48"
          />
        )}

        <Reveal
          className={cn(
            "glass rounded-3xl p-7 md:p-9",
            photo && "lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-center",
          )}
        >
          <p className="text-lg leading-relaxed text-foreground/90">{about}</p>
          <div className="mt-7 flex flex-wrap gap-2">
            {aboutHighlights.map((h) => (
              <span key={h} className="rounded-full border border-glass-border bg-secondary/60 px-4 py-1.5 text-sm">
                {h}
              </span>
            ))}
          </div>
        </Reveal>

        <RevealGroup className={cn("grid content-start gap-4", photo && "lg:col-start-2 lg:row-start-2")}>
          {stats.map((s) => (
            <Reveal key={s.label} className="glass flex items-center gap-6 rounded-3xl px-6 py-5">
              <span className="text-gradient font-display text-5xl font-bold tracking-tight">{s.value}</span>
              <span className="text-muted-foreground">{s.label}</span>
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </SlideShell>
  );
}
