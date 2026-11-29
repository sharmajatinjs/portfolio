"use client";
import { useEffect, useRef } from "react";

// Neural-net style constellation: nodes drift, link when close, and reach toward the cursor.
export function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, ctx = c.getContext("2d")!, host = c.parentElement!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const m = { x: -999, y: -999 };
    let w = 0, h = 0, raf = 0, visible = true;
    let ps: { x: number; y: number; vx: number; vy: number }[] = [];

    const line = (x1: number, y1: number, x2: number, y2: number, rgb: string, a: number) => {
      ctx.strokeStyle = `rgba(${rgb},${a})`; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    };
    const resize = () => {
      const d = Math.min(devicePixelRatio, 2);
      w = host.clientWidth; h = host.clientHeight; c.width = w * d; c.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      ps = Array.from({ length: Math.min(70, Math.floor((w * h) / 9000)) }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3 }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(124,92,255,.8)";
      for (const p of ps) {
        if (!reduce) { p.x += p.vx; p.y += p.vy; }
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.fillRect(p.x, p.y, 1.8, 1.8);
      }
      for (let i = 0; i < ps.length; i++) {
        const a = ps[i];
        for (let j = i + 1; j < ps.length; j++) {
          const d = Math.hypot(a.x - ps[j].x, a.y - ps[j].y);
          if (d < 100) line(a.x, a.y, ps[j].x, ps[j].y, "124,92,255", 0.28 * (1 - d / 100));
        }
        const dm = Math.hypot(a.x - m.x, a.y - m.y);
        if (dm < 170) line(a.x, a.y, m.x, m.y, "34,211,238", 0.65 * (1 - dm / 170));
      }
    };
    const loop = () => { draw(); if (visible && !reduce) raf = requestAnimationFrame(loop); };
    const onMove = (e: PointerEvent) => { const r = host.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top; };
    const onLeave = () => { m.x = m.y = -999; };

    resize(); loop();
    const ro = new ResizeObserver(resize); ro.observe(host);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; cancelAnimationFrame(raf); if (visible) loop(); }); io.observe(host); // pause off-screen
    host.addEventListener("pointermove", onMove); host.addEventListener("pointerleave", onLeave);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); host.removeEventListener("pointermove", onMove); host.removeEventListener("pointerleave", onLeave); };
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 size-full" />;
}
