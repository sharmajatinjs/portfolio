import type { getGithub } from "@/lib/github";
import { profile } from "@/data/profile";
import { Magnetic } from "./magnetic";
import { Reveal } from "./reveal";
import { SpotlightCard } from "./spotlight-card";

type Repos = Awaited<ReturnType<typeof getGithub>>["repos"];
const h2 = "text-2xl font-semibold tracking-tight";

export function AboutRow() {
  return (
    <section id="about" className="grid gap-4 md:grid-cols-5">
      <Reveal className="md:col-span-3">
        <SpotlightCard tilt className="h-full">
          <div className="p-6 md:p-8">
            <h2 className={h2}>About</h2>
            <p className="mt-4 max-w-[60ch] leading-relaxed text-muted">{profile.bio}</p>
          </div>
        </SpotlightCard>
      </Reveal>
      <Reveal className="md:col-span-2" delay={0.08}>
        <SpotlightCard tilt className="h-full">
          <div className="p-6 md:p-8">
            <h2 className={h2}>Skills</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {profile.skills.map((s) => <li key={s} className="rounded-full border border-white/10 px-3 py-1 font-mono text-xs">{s}</li>)}
            </ul>
          </div>
        </SpotlightCard>
      </Reveal>
    </section>
  );
}

const spans = ["md:col-span-2 md:row-span-2", "md:col-span-2", "md:col-span-1", "md:col-span-1"];

export function Projects({ repos }: { repos: Repos }) {
  return (
    <section id="projects">
      <Reveal><h2 className={`${h2} mb-4 px-1`}>Projects</h2></Reveal>
      {repos.length === 0 ? (
        <p className="px-1 text-sm text-muted">Projects load from GitHub. They could not be fetched right now, so reload in a minute.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-4">
          {repos.slice(0, 4).map((r, n) => (
            <Reveal key={r.name} className={spans[n]} delay={n * 0.07}>
              <SpotlightCard tilt className="h-full">
                <a href={r.html_url} target="_blank" rel="noreferrer" className="flex h-full min-h-44 flex-col justify-between gap-6 p-6 md:p-8">
                  <div>
                    <h3 className={n === 0 ? "text-3xl font-semibold tracking-tight" : "text-lg font-semibold"}>{r.name}</h3>
                    <p className={`mt-3 text-muted ${n === 0 ? "line-clamp-6" : "line-clamp-3 text-sm"}`}>{r.description ?? "No description yet."}</p>
                  </div>
                  <p className="font-mono text-xs text-muted">{r.language ?? "n/a"}, {r.stargazers_count} stars</p>
                </a>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}

export function ContactRow() {
  const certs = profile.certifications;
  return (
    <section id="contact" className="grid gap-4 md:grid-cols-5">
      {certs.length > 0 && (
        <Reveal className="md:col-span-2">
          <SpotlightCard tilt className="h-full">
            <div className="p-6 md:p-8">
              <h2 className={h2}>Certifications</h2>
              <ul className="mt-4 space-y-3 text-sm">
                {certs.map((c) => <li key={c.name}><span className="font-medium">{c.name}</span><span className="block font-mono text-xs text-muted">{c.issuer}, {c.year}</span></li>)}
              </ul>
            </div>
          </SpotlightCard>
        </Reveal>
      )}
      <Reveal className={certs.length ? "md:col-span-3" : "md:col-span-5"} delay={0.08}>
        <SpotlightCard className="h-full">
          <div className="p-8 md:p-12">
            <h2 className="max-w-[16ch] text-4xl font-semibold tracking-tight md:text-6xl">Got something to ship?</h2>
            <p className="mt-4 max-w-[50ch] text-muted">A product, a model, or both. Send me a short note about it.</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Magnetic><a href={`mailto:${profile.email}`} className="inline-block rounded-full bg-ink px-6 py-3 font-medium text-base">{profile.email}</a></Magnetic>
              <Magnetic><a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-block rounded-full border border-white/15 px-6 py-3 text-sm">LinkedIn</a></Magnetic>
            </div>
          </div>
        </SpotlightCard>
      </Reveal>
    </section>
  );
}
