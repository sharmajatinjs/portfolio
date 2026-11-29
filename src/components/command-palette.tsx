"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";

export const go = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
const open = (u: string) => () => window.open(u, "_blank", "noopener");

const cmds = [
  { label: "Go to top", hint: "section", run: go("top") },
  { label: "Go to about", hint: "section", run: go("about") },
  { label: "Go to projects", hint: "section", run: go("projects") },
  { label: "Go to git log", hint: "section", run: go("activity") },
  { label: "Go to contact", hint: "section", run: go("contact") },
  { label: "Copy email", hint: profile.email, run: () => navigator.clipboard.writeText(profile.email) },
  { label: "Open GitHub", hint: "link", run: open(profile.github.url) },
  { label: "Open LinkedIn", hint: "link", run: open(profile.linkedin) },
];

export function CommandPalette() {
  const [isOpen, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const prev = useRef<HTMLElement | null>(null);
  const list = cmds.filter((c) => c.label.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); }
      else if (e.key === "Escape") setOpen(false);
    };
    const show = () => setOpen(true);
    addEventListener("keydown", key); addEventListener("open-palette", show);
    return () => { removeEventListener("keydown", key); removeEventListener("open-palette", show); };
  }, []);

  useEffect(() => {
    if (isOpen) { prev.current = document.activeElement as HTMLElement; setQ(""); setI(0); }
    else prev.current?.focus(); // restore focus to what opened it
  }, [isOpen]);

  const run = (c?: (typeof cmds)[number]) => { if (!c) return; setOpen(false); c.run(); };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog" aria-modal="true" aria-label="Command palette"
          className="fixed inset-0 z-[60] flex items-start justify-center bg-black/60 p-4 pt-[18vh] backdrop-blur-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-2xl"
            initial={{ scale: 0.96, y: -10 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, y: -10 }}
            onClick={(e) => e.stopPropagation()}
          >
            <input
              autoFocus aria-label="Search commands" placeholder="Type a command"
              value={q}
              onChange={(e) => { setQ(e.target.value); setI(0); }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") { e.preventDefault(); setI((n) => Math.min(n + 1, list.length - 1)); }
                if (e.key === "ArrowUp") { e.preventDefault(); setI((n) => Math.max(n - 1, 0)); }
                if (e.key === "Enter") run(list[i]);
              }}
              className="w-full border-b border-white/10 bg-transparent px-5 py-4 font-mono text-sm outline-none placeholder:text-muted"
            />
            <ul className="max-h-72 overflow-auto p-2">
              {list.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">No command matches "{q}". Clear the search to see all.</li>}
              {list.map((c, n) => (
                <li key={c.label}>
                  <button tabIndex={-1} onMouseEnter={() => setI(n)} onClick={() => run(c)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm ${n === i ? "bg-white/10" : ""}`}>
                    {c.label}<span className="font-mono text-xs text-muted">{c.hint}</span>
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
