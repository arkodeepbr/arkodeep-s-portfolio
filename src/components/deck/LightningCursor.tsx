import { useEffect, useRef, useState } from "react";

/** Elements that make the cursor expand and the sparks intensify. */
const HOVER_TARGETS = "a, button, [role='button'], summary, label, .glass";
const TRAIL_MS = 420;
const MAX_TRAIL = 42;
const MAX_SPARKS = 14;

type Pt = { x: number; y: number; t: number };
type Spark = { pts: number[]; born: number; life: number; width: number };
type Wave = { x: number; y: number; born: number; life: number };

/**
 * Custom cursor: a glowing orb, a slowly spinning gradient ring that trails
 * behind it, a smooth comet tail and the odd electric spark. The tail, sparks
 * and click shockwave are drawn on one canvas that only animates while
 * something is visible. Only enabled for fine pointers without
 * prefers-reduced-motion; everything is pointer-events: none so it never blocks
 * clicks or scrolling.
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

/** A short jagged line from (x1, y1) to (x2, y2), as a flat [x, y, x, y, ...] list. */
function jagged(x1: number, y1: number, x2: number, y2: number, spread: number) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const segs = Math.min(6, Math.max(3, Math.round(len / 6)));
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
      dpr = Math.min(1.5, window.devicePixelRatio || 1);
      cv.width = Math.round(window.innerWidth * dpr);
      cv.height = Math.round(window.innerHeight * dpr);
    };
    resize();

    const pos = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };
    let seen = false;
    let hovering = false;
    const trail: Pt[] = [];
    const sparks: Spark[] = [];
    const waves: Wave[] = [];
    let lastSparkAt = 0;
    let raf = 0;
    let lastT = 0;

    const addSpark = (s: Spark) => {
      sparks.push(s);
      if (sparks.length > MAX_SPARKS) sparks.splice(0, sparks.length - MAX_SPARKS);
    };

    const frame = (t: number) => {
      const dt = Math.min(0.05, lastT ? (t - lastT) / 1000 : 0.016);
      lastT = t;

      const k = 1 - Math.exp(-dt * 14);
      ringPos.x += (pos.x - ringPos.x) * k;
      ringPos.y += (pos.y - ringPos.y) * k;
      dotEl.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      ringEl.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;

      while (trail.length && t - trail[0]!.t > TRAIL_MS) trail.shift();

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Comet tail: tapered, fading with age.
      const base = hovering ? 5.5 : 4.2;
      for (let i = 1; i < trail.length; i++) {
        const a = trail[i - 1]!;
        const b = trail[i]!;
        const life = 1 - (t - b.t) / TRAIL_MS;
        if (life <= 0) continue;
        const w = base * life;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.globalAlpha = life * 0.22;
        ctx.strokeStyle = colors.glow;
        ctx.lineWidth = w * 3.4;
        ctx.stroke();
        ctx.globalAlpha = life * 0.85;
        ctx.strokeStyle = colors.core;
        ctx.lineWidth = w;
        ctx.stroke();
      }

      // Sparks.
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]!;
        const age = (t - s.born) / s.life;
        if (age >= 1) {
          sparks.splice(i, 1);
          continue;
        }
        const a = 1 - age;
        ctx.beginPath();
        ctx.moveTo(s.pts[0]!, s.pts[1]!);
        for (let p = 2; p < s.pts.length; p += 2) ctx.lineTo(s.pts[p]!, s.pts[p + 1]!);
        ctx.globalAlpha = a * 0.3;
        ctx.strokeStyle = colors.glow;
        ctx.lineWidth = s.width * 3.5;
        ctx.stroke();
        ctx.globalAlpha = a;
        ctx.strokeStyle = colors.core;
        ctx.lineWidth = s.width;
        ctx.stroke();
      }

      // Click shockwaves.
      for (let i = waves.length - 1; i >= 0; i--) {
        const w = waves[i]!;
        const age = (t - w.born) / w.life;
        if (age >= 1) {
          waves.splice(i, 1);
          continue;
        }
        const eased = 1 - (1 - age) ** 3;
        ctx.beginPath();
        ctx.arc(w.x, w.y, 6 + eased * 42, 0, Math.PI * 2);
        ctx.globalAlpha = (1 - age) * 0.7;
        ctx.strokeStyle = colors.core;
        ctx.lineWidth = 1.5 * (1 - age) + 0.5;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      const settled = Math.abs(pos.x - ringPos.x) < 0.2 && Math.abs(pos.y - ringPos.y) < 0.2;
      if (trail.length || sparks.length || waves.length || !settled) {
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
      const now = performance.now();
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (!seen) {
        seen = true;
        ringPos.x = pos.x;
        ringPos.y = pos.y;
        rootEl.dataset["visible"] = "true";
      }
      const last = trail[trail.length - 1];
      if (!last || Math.hypot(pos.x - last.x, pos.y - last.y) > 2) {
        trail.push({ x: pos.x, y: pos.y, t: now });
        if (trail.length > MAX_TRAIL) trail.shift();
        // An occasional spark flicks off the tail while the cursor is moving.
        if (last && now - lastSparkAt > (hovering ? 60 : 110) && Math.random() < 0.7) {
          lastSparkAt = now;
          const ang = Math.random() * Math.PI * 2;
          const len = (hovering ? 16 : 10) + Math.random() * 12;
          addSpark({
            pts: jagged(pos.x, pos.y, pos.x + Math.cos(ang) * len, pos.y + Math.sin(ang) * len, 4),
            born: now,
            life: 200,
            width: 1,
          });
        }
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
      const now = performance.now();
      waves.push({ x: e.clientX, y: e.clientY, born: now, life: 480 });
      const count = 8;
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2 + Math.random() * 0.6;
        const len = 14 + Math.random() * 20;
        addSpark({
          pts: jagged(
            e.clientX,
            e.clientY,
            e.clientX + Math.cos(ang) * len,
            e.clientY + Math.sin(ang) * len,
            4,
          ),
          born: now,
          life: 320,
          width: 1.2,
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
      className="cursor-fx pointer-events-none fixed inset-0 z-[100]"
    >
      <canvas ref={canvas} className="absolute inset-0 size-full" />
      <div ref={ring} className="absolute left-0 top-0 will-change-transform">
        <div className="cur-ring" />
      </div>
      <div ref={dot} className="absolute left-0 top-0 will-change-transform">
        <div className="cur-core" />
      </div>
    </div>
  );
}
