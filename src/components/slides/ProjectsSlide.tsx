import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Github, Trophy } from "lucide-react";
import { useState } from "react";

import { Reveal, RevealGroup } from "@/components/deck/Reveal";
import { SlideShell } from "@/components/deck/SlideShell";
import { Button } from "@/components/ui/button";
import { projects, type Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function ProjectsSlide() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <SlideShell
      kicker="Projects"
      title={
        <>
          What I
          <br />
          work on
        </>
      }
      titleClassName="heavy-title"
    >
      <RevealGroup className="border-t border-glass-border">
        {projects.map((p, i) => (
          <Reveal key={p.id}>
            <ProjectRow
              project={p}
              index={i}
              open={openId === p.id}
              onToggle={() => setOpenId((cur) => (cur === p.id ? null : p.id))}
            />
          </Reveal>
        ))}
      </RevealGroup>
      <Reveal className="kicker mt-8">Tap a row to expand</Reveal>
    </SlideShell>
  );
}

function ProjectRow({
  project: p,
  index,
  open,
  onToggle,
}: {
  project: Project;
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  const panelId = `project-${p.id}`;
  return (
    <article className="border-b border-glass-border">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className={cn(
          "group flex w-full items-center gap-4 px-2 py-5 text-left transition-colors duration-300 sm:gap-8 sm:px-4 md:py-6",
          "hover:bg-accent/40 focus-visible:bg-accent/40 focus-visible:outline-none",
          open && "bg-accent/30",
        )}
      >
        <span className="font-mono text-sm text-muted-foreground transition-colors group-hover:text-cyan">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-base font-bold uppercase leading-snug tracking-wide sm:text-xl md:text-2xl">
            {p.title}
          </span>
          <span className="mt-1 block text-xs text-muted-foreground sm:text-sm">
            {p.event} · {p.date}
          </span>
        </span>
        {p.featured && (
          <span className="hidden shrink-0 items-center gap-1.5 rounded-full bg-winner px-3 py-1 text-xs font-semibold text-winner-foreground sm:flex">
            <Trophy className="size-3.5" /> Winner
          </span>
        )}
        <ArrowRight
          aria-hidden
          className={cn(
            "size-6 shrink-0 text-muted-foreground transition-all duration-300 group-hover:translate-x-2 group-hover:text-cyan",
            open && "translate-x-1 -rotate-45 text-cyan",
          )}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            key="details"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-2 pb-7 pt-1 sm:pl-[4.5rem] sm:pr-4">
              <p className="text-muted-foreground">{p.summary}</p>
              {p.award && (
                <p className="mt-4 flex gap-2 text-sm font-medium">
                  <Trophy className="mt-0.5 size-4 shrink-0 text-winner" />
                  {p.award}
                </p>
              )}
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-foreground/85">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <span className="bg-gradient-accent mt-2 size-1.5 shrink-0 rounded-full" />
                    {pt}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-secondary px-2.5 py-1 font-mono text-[11px]"
                  >
                    {t}
                  </span>
                ))}
              </div>
              {p.screenshot && (
                <div className="mt-6 flex w-full min-w-0 justify-center overflow-hidden">
                  <img
                    src={p.screenshot}
                    alt={`${p.title} dashboard`}
                    className="block h-auto max-h-96 w-auto max-w-full rounded-2xl border border-glass-border object-contain"
                  />
                </div>
              )}
              {p.repo && (
                <Button variant="hero" className="mt-6" asChild>
                  <a href={p.repo} target="_blank" rel="noreferrer">
                    <Github /> View on GitHub
                  </a>
                </Button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
