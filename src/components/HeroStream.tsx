"use client";

// Background canvas: dots flow right toward a "verify gate".
// Blue dots (correct fixes) pass and speed up; amber dots (wrong fixes)
// are stopped and drop away. The pointer pushes dots aside.
import { useEffect, useRef } from "react";

type P = { x: number; base: number; off: number; v: number; bad: boolean; st: 0 | 1 | 2; a: number; r: number };

export default function HeroStream() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current!;
    const ctx = cv.getContext("2d")!;
    const hero = cv.parentElement!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const LANES = 14;
    let W = 0, H = 0, gateX = 0, raf = 0, running = false;
    let parts: P[] = [];
    const mouse = { x: -9999, y: -9999 };

    const spawn = (anyX: boolean): P => {
      const lane = Math.floor(Math.random() * LANES);
      return {
        x: anyX ? Math.random() * W : -12 - Math.random() * 60,
        base: ((lane + 0.5) * H) / LANES + (Math.random() - 0.5) * 8,
        off: 0, v: 0.5 + Math.random() * 1.3, bad: Math.random() < 0.13, st: 0, a: 1, r: 1 + Math.random() * 1.5,
      };
    };

    const drawGate = () => {
      ctx.save();
      ctx.strokeStyle = "rgba(127,214,255,0.45)";
      ctx.setLineDash([4, 6]);
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(gateX, 0); ctx.lineTo(gateX, H); ctx.stroke();
      ctx.setLineDash([]);
      ctx.translate(gateX + 10, 18); ctx.rotate(Math.PI / 2);
      ctx.fillStyle = "rgba(127,214,255,0.7)";
      ctx.font = '500 11px "JetBrains Mono", ui-monospace, monospace';
      ctx.fillText("VERIFY GATE", 0, 0);
      ctx.restore();
    };

    const frame = (still: boolean) => {
      ctx.fillStyle = still ? "#0B0F17" : "rgba(11,15,23,0.24)";
      ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        if (!still) {
          const y = p.base + p.off, dx = p.x - mouse.x, dy = y - mouse.y, d2 = dx * dx + dy * dy;
          if (d2 < 110 * 110) p.off += (dy >= 0 ? 1 : -1) * (1 - Math.sqrt(d2) / 110) * 2.4;
          p.off *= 0.96;
          if (p.st === 0) {
            p.x += p.v;
            if (p.x >= gateX - 2) p.st = p.bad ? 1 : 2;
          } else if (p.st === 1) {
            p.x -= 0.15; p.base += 1.6 + p.v; p.a -= 0.012;
            if (p.a <= 0 || p.base > H + 10) { parts[i] = spawn(false); continue; }
          } else {
            p.x += p.v * 1.6;
            if (p.x > W + 20) { parts[i] = spawn(false); continue; }
          }
        }
        const py = p.base + p.off;
        ctx.globalAlpha = Math.max(p.a, 0);
        ctx.fillStyle = p.bad ? "#FFB04A" : p.st === 2 ? "#CFEFFF" : "#7FD6FF";
        ctx.beginPath(); ctx.arc(p.x, py, p.st === 2 ? p.r + 0.6 : p.r, 0, 6.283); ctx.fill();
        if (p.st === 2 && !still) ctx.fillRect(p.x - p.v * 7, py - 0.5, p.v * 7, 1);
      }
      ctx.globalAlpha = 1;
      drawGate();
    };

    const loop = () => { frame(false); raf = requestAnimationFrame(loop); };
    const start = () => { if (running || reduce) return; running = true; loop(); };
    const stop = () => { running = false; cancelAnimationFrame(raf); };

    const resize = () => {
      const r = hero.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gateX = W * (W < 860 ? 0.84 : 0.72);
      const n = Math.round(Math.min(280, (W * H) / 3200));
      parts = Array.from({ length: n }, () => spawn(true));
      if (!running) frame(true);
    };

    const onMove = (e: PointerEvent) => { const r = hero.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    const onLeave = () => { mouse.x = mouse.y = -9999; };
    let t: ReturnType<typeof setTimeout>;
    const onResize = () => { clearTimeout(t); t = setTimeout(resize, 150); };
    const onVis = () => (document.hidden ? stop() : start());

    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);
    addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVis);
    resize();
    const io = new IntersectionObserver((es) => (es[0].isIntersecting ? start() : stop()));
    io.observe(hero);

    return () => {
      stop(); io.disconnect(); clearTimeout(t);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} className="flow" aria-hidden="true" />;
}
