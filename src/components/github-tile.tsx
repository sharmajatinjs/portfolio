import type { getGithub } from "@/lib/github";
import { timeAgo } from "@/lib/utils";
import { SpotlightCard } from "./spotlight-card";

type Data = Awaited<ReturnType<typeof getGithub>>;

export function GithubTile({ data }: { data: Data }) {
  return (
    <section className="mt-4 grid gap-4 md:grid-cols-5">
      <SpotlightCard className="md:col-span-3">
        <div className="p-6 font-mono text-sm md:p-8">
          <p className="mb-5 text-muted"><span className="text-live">~/jatin</span> $ git log --oneline</p>
          {!data.ok || data.commits.length === 0 ? (
            <p className="text-muted">No recent public commits. Push something and this updates within an hour.</p>
          ) : (
            <ul className="space-y-3">
              {data.commits.map((c) => (
                <li key={c.sha} className="flex flex-wrap items-baseline gap-x-3">
                  <span className="text-violet">{c.sha}</span>
                  <span className="min-w-0 flex-1 truncate">{c.msg}</span>
                  <span className="text-muted">{c.repo}, {timeAgo(c.at)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </SpotlightCard>

      <SpotlightCard className="md:col-span-2">
        <div className="p-6 md:p-8">
          <p className="font-mono text-sm text-muted">{data.repoCount} repos, {data.totalStars} stars</p>
          <ul className="mt-5 space-y-4">
            {data.repos.slice(0, 4).map((r) => (
              <li key={r.name}>
                <a href={r.html_url} target="_blank" rel="noreferrer" className="flex items-baseline justify-between gap-3 hover:text-cyan">
                  <span className="font-medium">{r.name}</span>
                  <span className="shrink-0 font-mono text-xs text-muted">{r.language ?? "n/a"}, {r.stargazers_count} stars</span>
                </a>
                {r.description && <p className="mt-1 line-clamp-2 text-sm text-muted">{r.description}</p>}
              </li>
            ))}
          </ul>
        </div>
      </SpotlightCard>
    </section>
  );
}
