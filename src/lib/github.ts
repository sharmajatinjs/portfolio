import { profile } from "@/data/profile";

const U = profile.github.username;
const headers: HeadersInit = {
  Accept: "application/vnd.github+json",
  ...(process.env.GITHUB_TOKEN && { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }),
};

async function get<T>(path: string): Promise<T> {
  const r = await fetch(`https://api.github.com${path}`, { headers, next: { revalidate: 3600 } });
  if (!r.ok) throw new Error(`GitHub ${r.status} on ${path}`);
  return r.json();
}

type Repo = { name: string; html_url: string; description: string | null; stargazers_count: number; language: string | null; fork: boolean; pushed_at: string };
type Commit = { sha: string; msg: string; repo: string; at: string };
type ApiCommit = { sha: string; commit: { message: string; author: { date: string } } };

export async function getGithub() {
  try {
    const repos = (await get<Repo[]>(`/users/${U}/repos?per_page=100&sort=pushed`)).filter((r) => !r.fork);
    // The public events feed no longer carries commit lists, so read commits from the 3 latest repos (in parallel).
    const recent = [...repos].sort((a, b) => +new Date(b.pushed_at) - +new Date(a.pushed_at)).slice(0, 3);
    const lists = await Promise.all(
      recent.map((r) =>
        get<ApiCommit[]>(`/repos/${U}/${r.name}/commits?per_page=4`)
          .then((cs): Commit[] => cs.map((c) => ({ sha: c.sha.slice(0, 7), msg: c.commit.message.split("\n")[0], repo: r.name, at: c.commit.author.date })))
          .catch((): Commit[] => []),
      ),
    );
    return {
      ok: true as const,
      commits: lists.flat().sort((a, b) => +new Date(b.at) - +new Date(a.at)).slice(0, 6),
      repos: [...repos].sort((a, b) => b.stargazers_count - a.stargazers_count || +new Date(b.pushed_at) - +new Date(a.pushed_at)).slice(0, 6),
      totalStars: repos.reduce((n, r) => n + r.stargazers_count, 0),
      repoCount: repos.length,
    };
  } catch {
    return { ok: false as const, commits: [] as Commit[], repos: [] as Repo[], totalStars: 0, repoCount: 0 };
  }
}
