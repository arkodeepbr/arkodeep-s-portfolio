import { Copy, Download, Github, Linkedin, Mail } from "lucide-react";
import { toast } from "sonner";

import { Reveal } from "@/components/deck/Reveal";
import { SlideShell } from "@/components/deck/SlideShell";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/portfolio";

export function ContactSlide() {
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      toast.success("Email copied to clipboard");
    } catch {
      toast.error("Couldn't copy — please copy it manually");
    }
  };

  return (
    <SlideShell number="07" kicker="Contact" title={<>Let's build <span className="text-gradient">something</span>.</>}>
      <Reveal>
        <a
          href={`mailto:${profile.email}`}
          className="group inline-flex max-w-full items-center gap-4 break-all font-display text-2xl font-semibold tracking-tight sm:text-4xl md:text-5xl"
        >
          <Mail className="size-7 shrink-0 text-cyan md:size-10" />
          <span className="bg-gradient-accent bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 group-hover:bg-[length:100%_2px]">
            {profile.email}
          </span>
        </a>
      </Reveal>

      <Reveal className="mt-10 flex flex-wrap items-center gap-3">
        <Button variant="hero" size="xl" onClick={copyEmail}>
          <Copy /> Copy email
        </Button>
        <Button variant="glass" size="xl" asChild>
          <a href={profile.resumeUrl} download="Arkodeep_Banerjee_Resume.pdf">
            <Download /> Download Resume
          </a>
        </Button>
        <Button variant="glass" size="icon-lg" asChild>
          <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github />
          </a>
        </Button>
        <Button variant="glass" size="icon-lg" asChild>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin />
          </a>
        </Button>
      </Reveal>

      <Reveal className="kicker mt-20">
        © {new Date().getFullYear()} {profile.name} · {profile.location}
      </Reveal>
    </SlideShell>
  );
}
