import Link from "next/link";
import { LevelSelect, type LevelItem } from "@/components/projects/LevelSelect";
import { PokToy } from "@/components/unity/PokToy";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { pokToy } from "@/content/toy";

export default function HomePage() {
  const items: LevelItem[] = projects.map((p) => ({
    slug: p.slug,
    title: p.title,
    year: p.year,
    role: p.role,
    platforms: p.platforms,
    summary: p.summary,
    keyArt: p.keyArt,
  }));

  return (
    <div className="shell">
      <section aria-labelledby="projects-heading" className="pt-8 sm:pt-14 lg:pt-16">
        <h2 id="projects-heading" className="sr-only">
          Projects
        </h2>
        <LevelSelect items={items} />
      </section>

      {pokToy.enabled && (
        <section aria-labelledby="toy-heading" className="mt-24 grid gap-6 sm:mt-32">
          <div className="grid gap-3">
            <h2
              id="toy-heading"
              data-decode
              className="font-display text-xl text-phosphor sm:text-[3rem] sm:leading-none"
            >
              Take a shot
            </h2>
            <p className="max-w-[58ch] text-text">
              A small arena from POK, built in Unity and running right here in your browser.
            </p>
          </div>
          <PokToy />
        </section>
      )}

      {/* Who's behind the projects: below the level select, so the menu gets the first screen. */}
      <section
        aria-labelledby="intro-name"
        className="mt-24 grid gap-6 border-t border-rule pt-12 sm:mt-32 lg:grid-cols-[minmax(0,auto)_minmax(20rem,1fr)] lg:items-end lg:gap-14"
      >
        <h1
          id="intro-name"
          data-decode
          className="font-display text-[clamp(3rem,8vw,5.25rem)] leading-[0.95] text-phosphor"
        >
          {site.name}
        </h1>
        <div className="grid max-w-[58ch] gap-4 lg:pb-1.5">
          <p className="text-base text-text sm:text-md">
            {site.tagline} {site.intro}
          </p>
          <p className="flex items-center gap-2.5 text-sm text-dim">
            <span
              aria-hidden
              className="size-2 shrink-0 bg-signal shadow-[0_0_8px_var(--color-signal)]"
            />
            {site.availability}
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <Link href="/me" className="prompt prompt--plain">
              More about me
            </Link>
            <a href={site.cv} download className="prompt">
              <kbd aria-hidden>↓</kbd>
              Download CV
              <span className="sr-only"> (PDF)</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
