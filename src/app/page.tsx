import { CommandPalette } from "@/components/command-palette";
import { Dock } from "@/components/dock";
import { GithubTile } from "@/components/github-tile";
import { Hero } from "@/components/hero";
import { Reveal } from "@/components/reveal";
import { AboutRow, ContactRow, Projects } from "@/components/sections";
import { getGithub } from "@/lib/github";

export const revalidate = 3600; // ISR

export default async function Home() {
  const gh = await getGithub();
  return (
    <>
      <main className="mx-auto max-w-6xl space-y-4 px-4 pb-40 pt-6 md:pt-10">
        <Hero />
        <AboutRow />
        <Projects repos={gh.repos} />
        <Reveal><div id="activity"><GithubTile data={gh} /></div></Reveal>
        <ContactRow />
      </main>
      <Dock />
      <CommandPalette />
    </>
  );
}
