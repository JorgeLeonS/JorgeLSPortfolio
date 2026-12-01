import type { Metadata } from "next";
import { Inline } from "@/components/ui/Inline";
import { LinkIcon } from "@/components/ui/LinkIcon";
import { about, site, skills } from "@/content/site";

export const metadata: Metadata = {
  title: "About me",
  description:
    "About Jorge León Salas: Unity developer and game director in Mexico City. Skills in gameplay, multiplayer, XR, tools and AI. Download the CV.",
  alternates: { canonical: "/me" },
  openGraph: { url: "/me", title: `About me | ${site.name}` },
};

function Heading({ id, children }: { id: string; children: string }) {
  return (
    <h2
      id={id}
      data-decode
      className="font-display text-xl text-phosphor sm:text-[3rem] sm:leading-none"
    >
      {children}
    </h2>
  );
}

function Prose({ body, print = false }: { body: string[]; print?: boolean }) {
  return (
    <div className="prose-copy">
      {body.map((text, i) => (
        <p key={i} data-print={print ? "" : undefined}>
          <Inline text={text} />
        </p>
      ))}
    </div>
  );
}

const contactLinkClass = "inline-flex min-h-11 items-center gap-2.5 text-text hover:text-phosphor";

export default function MePage() {
  return (
    <div className="shell">
      <header className="grid gap-5 pt-8 sm:pt-12">
        <h1 className="type-on font-display text-display text-phosphor">{about.title}</h1>
        <p className="max-w-[58ch] text-md">{site.tagline}</p>
      </header>

      <div className="mt-12 grid gap-14 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-20">
        <div className="grid content-start gap-14">
          <section aria-labelledby="bio" className="grid gap-5">
            <Heading id="bio">{about.bio.heading}</Heading>
            <Prose body={about.bio.body} />
          </section>
          <section aria-labelledby="experience" className="grid gap-5">
            <Heading id="experience">{about.experience.heading}</Heading>
            <Prose body={about.experience.body} />
          </section>
        </div>

        <aside
          aria-label="Contact"
          className="grid content-start gap-6 border border-rule bg-panel p-6"
        >
          <p className="flex items-center gap-2.5 text-sm text-phosphor">
            <span
              aria-hidden
              className="size-2 shrink-0 bg-signal shadow-[0_0_8px_var(--color-signal)]"
            />
            {site.availability}
          </p>
          <a href={site.cv} download className="prompt w-fit">
            <kbd aria-hidden>↓</kbd>
            Download CV
            <span className="sr-only"> (PDF)</span>
          </a>
          <ul className="grid gap-1 text-sm">
            <li>
              <a className={contactLinkClass} href={`mailto:${site.email}`}>
                <span aria-hidden className="w-[1.05em] text-center text-signal">
                  @
                </span>
                {site.email}
              </a>
            </li>
            <li>
              <a
                className={contactLinkClass}
                href={site.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkIcon kind="linkedin" /> LinkedIn
              </a>
            </li>
            <li>
              <a
                className={contactLinkClass}
                href={site.social.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkIcon kind="github" /> GitHub
              </a>
            </li>
            <li>
              <a
                className={contactLinkClass}
                href={site.social.discord}
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkIcon kind="discord" /> Discord
              </a>
            </li>
          </ul>
        </aside>
      </div>

      <section aria-labelledby="skills" className="mt-24 grid gap-8">
        <Heading id="skills">Skills</Heading>
        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
          {skills.map((group) => (
            <div key={group.group} className="grid content-start gap-4 border-t border-rule pt-5">
              <h3 className="font-bold text-phosphor">{group.group}</h3>
              <ul data-print className="term-list text-sm">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="approach" className="mt-24 grid gap-8">
        <Heading id="approach">{about.approach.heading}</Heading>
        <dl className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {about.approach.items.map((item) => (
            <div key={item.title} className="grid content-start gap-3 border-t border-rule pt-5">
              <dt className="font-bold text-phosphor">{item.title}:</dt>
              <dd className="prose-copy">{item.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mt-24 grid gap-20 lg:grid-cols-2 lg:gap-16">
        <section aria-labelledby="ai" className="grid content-start gap-5">
          <Heading id="ai">{about.ai.heading}</Heading>
          <Prose body={about.ai.body} print />
        </section>
        <section aria-labelledby="personal" className="grid content-start gap-5">
          <Heading id="personal">{about.personal.heading}</Heading>
          <Prose body={about.personal.body} print />
        </section>
      </div>

      <div className="mt-24 grid gap-20 lg:grid-cols-2 lg:gap-16">
        <section aria-labelledby="fun-facts" className="grid content-start gap-5">
          <Heading id="fun-facts">{about.funFacts.heading}</Heading>
          <ul data-print className="term-list">
            {about.funFacts.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="connect" className="grid content-start gap-5">
          <Heading id="connect">{about.connect.heading}</Heading>
          <Prose body={about.connect.body} />
          <div className="flex flex-wrap gap-2">
            <a href={`mailto:${site.email}`} className="prompt">
              <kbd aria-hidden>@</kbd>
              Email me
            </a>
            <a href={site.cv} download className="prompt">
              <kbd aria-hidden>↓</kbd>
              Download CV
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
