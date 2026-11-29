"use client";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import { Boxes, Command, Home, Mail, User, type LucideIcon } from "lucide-react";
import { useRef } from "react";
import { go } from "./command-palette";

const items = [
  { label: "Home", Icon: Home, run: go("top") },
  { label: "About", Icon: User, run: go("about") },
  { label: "Projects", Icon: Boxes, run: go("projects") },
  { label: "Contact", Icon: Mail, run: go("contact") },
  { label: "Command menu (Ctrl K)", Icon: Command, run: () => window.dispatchEvent(new Event("open-palette")) },
];

function Item({ mouseX, label, Icon, run }: { mouseX: MotionValue<number>; label: string; Icon: LucideIcon; run: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const dist = useTransform(mouseX, (v) => { const b = ref.current?.getBoundingClientRect(); return b ? v - (b.x + b.width / 2) : 1e4; });
  const size = useSpring(useTransform(dist, [-110, 0, 110], [44, 68, 44]), { stiffness: 320, damping: 24 });
  return (
    <motion.button ref={ref} style={{ width: size, height: size }} onClick={run} aria-label={label}
      className="group relative grid place-items-center rounded-2xl bg-white/5 transition-colors hover:bg-white/10">
      <Icon size={20} />
      <span className="pointer-events-none absolute -top-10 whitespace-nowrap rounded-md border border-white/10 bg-surface px-2 py-1 font-mono text-xs opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">{label}</span>
    </motion.button>
  );
}

export function Dock() {
  const mouseX = useMotionValue(1e4);
  return (
    <motion.nav aria-label="Sections"
      initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.2, type: "spring", damping: 20 }}
      onMouseMove={(e) => mouseX.set(e.clientX)} onMouseLeave={() => mouseX.set(1e4)}
      className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-end gap-2 rounded-3xl border border-white/10 bg-surface/80 p-2 backdrop-blur-md">
      {items.map((it) => <Item key={it.label} mouseX={mouseX} {...it} />)}
    </motion.nav>
  );
}
