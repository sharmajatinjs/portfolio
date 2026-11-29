"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { Magnetic } from "./magnetic";
import { ParticleField } from "./particle-field";
import { SpotlightCard } from "./spotlight-card";

function useTyped(text: string, ms = 70) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(text.length);
    if (n >= text.length) return;
    const t = setTimeout(() => setN(n + 1), ms);
    return () => clearTimeout(t);
  }, [n, text, ms]);
  return { shown: text.slice(0, n), done: n >= text.length };
}

export function Hero() {
  const { shown, done } = useTyped("whoami");
  const [role, setRole] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setRole((r) => (r + 1) % profile.roles.length), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="top" className="grid gap-4 md:grid-cols-5">
      <SpotlightCard className="aspect-[4/5] md:col-span-2 md:aspect-auto md:min-h-[30rem]">
        <Image src={profile.photo} alt={`Portrait of ${profile.name}`} fill priority sizes="(min-width: 768px) 40vw, 100vw" className="object-cover object-top" />
        <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-black/80 to-transparent p-5 font-mono text-xs text-muted">
          <span className="size-2 rounded-full bg-live shadow-[0_0_8px_var(--color-live)]" /> open to work
        </div>
      </SpotlightCard>

      <SpotlightCard className="md:col-span-3">
        <ParticleField />
        <div className="relative flex h-full flex-col justify-between gap-10 p-6 md:p-10">
          <div className="font-mono text-sm text-muted">
            <span className="text-live">~/jatin</span> $ {shown}
            {!done && <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-ink" />}
          </div>

          {done && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
              <h1 className="text-5xl font-semibold tracking-tight md:text-7xl">{profile.name}</h1>
              <p className="mt-4 h-8 font-mono text-lg text-cyan">{profile.roles[role]}</p>
              <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted">{profile.tagline}</p>
            </motion.div>
          )}

          <div className="flex flex-wrap gap-3 text-sm">
            <Magnetic><a className="rounded-full bg-ink px-5 py-2.5 font-medium text-base transition hover:bg-white" href={`mailto:${profile.email}`}>Email me</a></Magnetic>
            <Magnetic><a className="rounded-full border border-white/15 px-5 py-2.5 transition hover:bg-white/5" href={profile.github.url} target="_blank" rel="noreferrer">GitHub</a></Magnetic>
            <Magnetic><a className="rounded-full border border-white/15 px-5 py-2.5 transition hover:bg-white/5" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></Magnetic>
          </div>
        </div>
      </SpotlightCard>
    </section>
  );
}
