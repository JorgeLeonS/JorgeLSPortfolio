import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackLink } from "@/components/projects/BackLink";
import { ProjectHero } from "@/components/projects/ProjectHero";
import { ProjectSections } from "@/components/projects/ProjectSections";
import { Inline } from "@/components/ui/Inline";
import { JsonLd } from "@/components/ui/JsonLd";
import { LinkIcon } from "@/components/ui/LinkIcon";
import { StatSheet } from "@/components/ui/StatSheet";
import { PokToy } from "@/components/unity/PokToy";
import { getProject, nextProject, projects } from "@/content/projects";
import { site } from "@/content/site";
import { pokToy } from "@/content/toy";
import { fitFor } from "@/lib/fit";
import { projectJsonLd } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const url = `/projects/${project.slug}`;
  const title = `${project.title} | ${site.name}`;
  return {
    title: project.title,
    description: project.seoDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      siteName: site.name,
      url,
      title,
      description: project.seoDescription,
    },
    twitter: { card: "summary_large_image", title, description: project.seoDescription },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = nextProject(project.slug);

  const facts: [string, ReactNode][] = [
    ["Role", project.role],
    ...(project.studio ? [["Studio", project.studio] as [string, ReactNode]] : []),
    ["When", project.period],
    ["Platforms", project.platforms.join(", ")],
    ["Stack", project.stack.join(", ")],
  ];

  return (
    <article className="shell">
      <JsonLd data={projectJsonLd(project)} />

      <div className="pt-4 sm:pt-6">
        <BackLink />
      </div>

      <header className="mt-10 grid gap-5 sm:mt-14">
        <h1 className="type-on font-display text-display text-phosphor">{project.title}</h1>
        <p className="max-w-[58ch] text-md text-text">
          <Inline text={project.pitch} />
        </p>
      </header>

      <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-14">
        <ProjectHero media={project.hero} />
        <aside aria-label="Project facts" className="grid content-start gap-8">
          <StatSheet rows={facts} />
          {project.links.length > 0 && (
            <ul className="flex flex-wrap gap-2">
              {project.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="prompt prompt--plain"
                  >
                    <LinkIcon kind={link.kind} />
                    {link.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </aside>
      </div>

      <section aria-labelledby="built" className="mt-20 grid gap-6 sm:mt-24">
        <h2
          id="built"
          data-decode
          className="font-display text-xl text-phosphor sm:text-[3rem] sm:leading-none"
        >
          What I built
        </h2>
        <ul data-print className="term-list">
          {project.built.map((line, i) => (
            <li key={i}>
              <Inline text={line} />
            </li>
          ))}
        </ul>
      </section>

      {project.slug === "pok" && pokToy.enabled && (
        <section aria-labelledby="toy-heading" className="mt-20 grid gap-6 sm:mt-24">
          <h2
            id="toy-heading"
            data-decode
            className="font-display text-xl text-phosphor sm:text-[3rem] sm:leading-none"
          >
            Take a shot
          </h2>
          <PokToy />
        </section>
      )}

      <div className="mt-20 sm:mt-24">
        <ProjectSections sections={project.sections} />
      </div>

      <nav aria-label="Next project" className="mt-28 border-t border-rule pt-10">
        <Link
          href={`/projects/${next.slug}`}
          className="group grid items-center gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]"
        >
          <span className="grid gap-2">
            <span className="text-sm text-dim">Next project</span>
            <span className="font-display text-2xl text-phosphor transition-colors duration-(--dur-1) ease-snap group-hover:text-signal sm:text-3xl">
              {next.title}&nbsp;<span aria-hidden>▸</span>
            </span>
          </span>
          <span className="relative block aspect-video overflow-hidden border border-rule transition-colors duration-(--dur-1) ease-snap group-hover:border-signal">
            <Image
              src={next.keyArt.src}
              alt=""
              fill
              sizes="20rem"
              style={{ objectFit: fitFor(next.keyArt) }}
            />
          </span>
        </Link>
      </nav>
    </article>
  );
}
