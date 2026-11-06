import { useEffect, useRef, useState } from "react";

/** Elements that make the cursor expand and the bolts intensify. */
const HOVER_TARGETS = "a, button, [role='button'], summary, label, .glass";
const MAX_BOLTS = 36;

type Bolt = { pts: number[]; life: number; max: number; width: number };

/**
 * Custom glowing cursor with a trailing ring and short electric bolts drawn on
 * a canvas. Only enabled for fine pointers without prefers-reduced-motion;
 * everything is pointer-events: none so it never blocks clicks or scrolling.
 */
export function LightningCursor() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(fine.matches && !reduce.matches);
    update();
    fine.addEventListener("change", update);
    reduce.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      reduce.removeEventListener("change", update);
    };
  }, []);

  return enabled ? <CursorLayer /> : null;
}

function jagged(x1: number, y1: number, x2: number, y2: number, spread: number) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const segs = Math.min(7, Math.max(3, Math.round(len / 7)));
  const pts = [x1, y1];
  for (let i = 1; i < segs; i++) {
    const t = i / segs;
    const off = (Math.random() * 2 - 1) * spread;
    pts.push(x1 + dx * t + nx * off, y1 + dy * t + ny * off);
  }
  pts.push(x2, y2);
  return pts;
}

function CursorLayer() {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rootEl = root.current;
    const cv = canvas.current;
    const dotEl = dot.current;
    const ringEl = ring.current;
    const ctx = cv?.getContext("2d");
    if (!rootEl || !cv || !dotEl || !ringEl || !ctx) return;

    const html = document.documentElement;
    html.classList.add("has-lightning-cursor");

    let colors = { core: "", glow: "" };
    const readColors = () => {
      const s = getComputedStyle(html);
      colors = {
        core: s.getPropertyValue("--brand-cyan").trim(),
        glow: s.getPropertyValue("--brand-indigo").trim(),
      };
    };
    readColors();
    const themeObserver = new MutationObserver(readColors);
    themeObserver.observe(html, { attributes: true, attributeFilter: ["class"] });

    let dpr = 1;
    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(window.innerWidth * dpr);
      cv.height = Math.round(window.innerHeight * dpr);
    };
    resize();

    const pos = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };
    const lastSpawn = { x: -100, y: -100 };
    let seen = false;
    let hovering = false;
    const bolts: Bolt[] = [];
    let raf = 0;
    let lastT = 0;

    const addBolt = (b: Bolt) => {
      bolts.push(b);
      if (bolts.length > MAX_BOLTS) bolts.splice(0, bolts.length - MAX_BOLTS);
    };

    const frame = (t: number) => {
      const dt = Math.min(0.05, lastT ? (t - lastT) / 1000 : 0.016);
      lastT = t;

      const k = 1 - Math.exp(-dt * 16);
      ringPos.x += (pos.x - ringPos.x) * k;
      ringPos.y += (pos.y - ringPos.y) * k;
      dotEl.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      ringEl.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (let i = bolts.length - 1; i >= 0; i--) {
        const b = bolts[i]!;
        b.life -= dt;
        if (b.life <= 0) {
          bolts.splice(i, 1);
          continue;
        }
        const a = b.life / b.max;
        ctx.beginPath();
        ctx.moveTo(b.pts[0]!, b.pts[1]!);
        for (let p = 2; p < b.pts.length; p += 2) ctx.lineTo(b.pts[p]!, b.pts[p + 1]!);
        ctx.globalAlpha = a * 0.35;
        ctx.strokeStyle = colors.glow;
        ctx.lineWidth = b.width * 4;
        ctx.stroke();
        ctx.globalAlpha = a;
        ctx.strokeStyle = colors.core;
        ctx.lineWidth = b.width;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      const settled = Math.abs(pos.x - ringPos.x) < 0.2 && Math.abs(pos.y - ringPos.y) < 0.2;
      if (bolts.length || !settled) {
        raf = requestAnimationFrame(frame);
      } else {
        raf = 0;
        lastT = 0;
      }
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (!seen) {
        seen = true;
        ringPos.x = lastSpawn.x = pos.x;
        ringPos.y = lastSpawn.y = pos.y;
        rootEl.dataset["visible"] = "true";
      }
      const dist = Math.hypot(pos.x - lastSpawn.x, pos.y - lastSpawn.y);
      if (dist > (hovering ? 10 : 16)) {
        if (Math.random() < (hovering ? 1 : 0.75)) {
          const spread = Math.min(hovering ? 11 : 7, dist * 0.35);
          addBolt({ pts: jagged(lastSpawn.x, lastSpawn.y, pos.x, pos.y, spread), life: 0.22, max: 0.22, width: hovering ? 1.6 : 1.1 });
          if (hovering && Math.random() < 0.5) {
            const ang = Math.random() * Math.PI * 2;
            const len = 8 + Math.random() * 14;
            addBolt({
              pts: jagged(pos.x, pos.y, pos.x + Math.cos(ang) * len, pos.y + Math.sin(ang) * len, 4),
              life: 0.16,
              max: 0.16,
              width: 1,
            });
          }
        }
        lastSpawn.x = pos.x;
        lastSpawn.y = pos.y;
      }
      kick();
    };

    const onOver = (e: PointerEvent) => {
      const next = e.target instanceof Element && !!e.target.closest(HOVER_TARGETS);
      if (next !== hovering) {
        hovering = next;
        rootEl.dataset["hover"] = String(next);
      }
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      rootEl.dataset["down"] = "true";
      const count = hovering ? 12 : 9;
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2 + Math.random() * 0.5;
        const len = 16 + Math.random() * (hovering ? 26 : 18);
        addBolt({
          pts: jagged(e.clientX, e.clientY, e.clientX + Math.cos(ang) * len, e.clientY + Math.sin(ang) * len, 5),
          life: 0.32,
          max: 0.32,
          width: 1.3,
        });
      }
      kick();
    };
    const onUp = () => {
      rootEl.dataset["down"] = "false";
    };
    const onLeave = () => {
      rootEl.dataset["visible"] = "false";
      seen = false;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("resize", resize);
    html.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      html.classList.remove("has-lightning-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("resize", resize);
      html.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={root}
      aria-hidden
      data-visible="false"
      data-hover="false"
      data-down="false"
      className="group pointer-events-none fixed inset-0 z-[100]"
    >
      <canvas ref={canvas} className="absolute inset-0 size-full" />
      <div ref={ring} className="absolute left-0 top-0 will-change-transform">
        <div className="size-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan/50 opacity-0 shadow-glow transition-[scale,opacity,border-color] duration-300 ease-out group-data-[visible=true]:opacity-100 group-data-[hover=true]:scale-[1.75] group-data-[hover=true]:border-cyan/80 group-data-[down=true]:scale-90" />
      </div>
      <div ref={dot} className="absolute left-0 top-0 will-change-transform">
        <div className="bg-gradient-accent size-2 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 shadow-[0_0_12px_2px_var(--brand-cyan)] transition-[scale,opacity] duration-200 group-data-[visible=true]:opacity-100 group-data-[hover=true]:scale-150 group-data-[down=true]:scale-75" />
      </div>
    </div>
  );
}
