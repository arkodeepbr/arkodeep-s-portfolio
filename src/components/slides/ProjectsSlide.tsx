import { AnimatePresence, motion } from "framer-motion";
import { Github, Plus, Trophy } from "lucide-react";
import { useState } from "react";

import { Reveal, RevealGroup } from "@/components/deck/Reveal";
import { SlideShell } from "@/components/deck/SlideShell";
import { Button } from "@/components/ui/button";
import { projects, type Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function ProjectsSlide() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <SlideShell number="04" kicker="Projects" title="Things I've built.">
      <RevealGroup className="grid items-start gap-5 lg:grid-cols-3">
        {projects.map((p) => (
          <Reveal key={p.id}>
            <ProjectCard
              project={p}
              open={openId === p.id}
              onToggle={() => setOpenId((cur) => (cur === p.id ? null : p.id))}
            />
          </Reveal>
        ))}
      </RevealGroup>
      <Reveal className="kicker mt-8">Tap a card to expand</Reveal>
    </SlideShell>
  );
}

function ProjectCard({ project: p, open, onToggle }: { project: Project; open: boolean; onToggle: () => void }) {
  const panelId = `project-${p.id}`;
  return (
    <motion.article
      layout
      transition={{ layout: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
      className={cn(
        "glass relative overflow-hidden rounded-3xl",
        p.featured && "ring-gradient shadow-glow",
      )}
    >
      {p.featured && (
        <div className="bg-gradient-accent pointer-events-none absolute -right-20 -top-20 size-48 rounded-full opacity-20 blur-3xl" />
      )}

      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="relative block w-full p-6 text-left md:p-7"
      >
        <motion.div layout="position" className="flex items-center justify-between gap-3">
          <span className="kicker">{p.date}</span>
          {p.featured ? (
            <span className="flex items-center gap-1.5 rounded-full bg-winner px-3 py-1 text-xs font-semibold text-winner-foreground">
              <Trophy className="size-3.5" /> Winner
            </span>
          ) : (
            <span className="text-xs text-muted-foreground">{p.event}</span>
          )}
        </motion.div>

        <motion.h3 layout="position" className="mt-6 font-display text-2xl font-semibold leading-tight tracking-tight">
          {p.title}
        </motion.h3>
        {p.featured && (
          <motion.p layout="position" className="mt-1 text-sm text-cyan">
            {p.event}
          </motion.p>
        )}
        <motion.p layout="position" className="mt-3 text-muted-foreground">
          {p.summary}
        </motion.p>

        <motion.div layout="position" className="mt-5 flex items-end justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {p.tags.map((t) => (
              <span key={t} className="rounded-full bg-secondary px-2.5 py-1 font-mono text-[11px]">
                {t}
              </span>
            ))}
          </div>
          <motion.span
            animate={{ rotate: open ? 45 : 0 }}
            className="grid size-9 shrink-0 place-items-center rounded-full border border-glass-border"
            aria-hidden
          >
            <Plus className="size-4" />
          </motion.span>
        </motion.div>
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
            className="relative overflow-hidden"
          >
            <div className="border-t border-glass-border px-6 pb-6 pt-5 md:px-7 md:pb-7">
              {p.award && (
                <p className="mb-4 flex gap-2 text-sm font-medium">
                  <Trophy className="mt-0.5 size-4 shrink-0 text-winner" />
                  {p.award}
                </p>
              )}
              <ul className="space-y-3 text-sm leading-relaxed text-foreground/85">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <span className="bg-gradient-accent mt-2 size-1.5 shrink-0 rounded-full" />
                    {pt}
                  </li>
                ))}
              </ul>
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
    </motion.article>
  );
}
