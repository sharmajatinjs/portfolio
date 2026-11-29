"use client";
import { motion, useReducedMotion, useSpring } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import "./glow.css";

// Spotlight + glowing border for every card; `tilt` adds a subtle 3D tilt (mouse only).
export function SpotlightCard({ className, children, tilt = false }: { className?: string; children: React.ReactNode; tilt?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const calm = useReducedMotion();
  const rx = useSpring(0, { stiffness: 180, damping: 18 });
  const ry = useSpring(0, { stiffness: 180, damping: 18 });

  const move = (e: React.PointerEvent) => {
    const el = ref.current!, r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
    if (tilt && !calm && e.pointerType === "mouse") {
      ry.set(((e.clientX - r.left) / r.width - 0.5) * 8);
      rx.set((0.5 - (e.clientY - r.top) / r.height) * 8);
    }
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={move}
      onPointerLeave={() => { rx.set(0); ry.set(0); }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      className={cn("glow group relative overflow-hidden rounded-3xl border border-white/10 bg-surface", className)}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(420px circle at var(--x) var(--y), rgba(124,92,255,.16), transparent 60%)" }}
      />
      <div className="relative h-full">{children}</div>
    </motion.div>
  );
}
