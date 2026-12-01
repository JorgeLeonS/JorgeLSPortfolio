import { site } from "@/content/site";
import { LinkIcon } from "@/components/ui/LinkIcon";

export function SiteFooter() {
  return (
    <footer className="shell mt-24 border-t border-rule pt-10 pb-10 text-sm">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="grid gap-3">
          <p className="font-display text-2xl leading-none text-phosphor sm:text-[2.75rem]">
            Say hi
          </p>
          <a href={`mailto:${site.email}`} className="text-link w-fit text-base">
            {site.email}
          </a>
          <p className="text-dim">{site.availability}</p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-3">
          <li>
            <a
              className="inline-flex min-h-11 items-center gap-2 text-dim hover:text-phosphor"
              href={site.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkIcon kind="linkedin" /> LinkedIn
            </a>
          </li>
          <li>
            <a
              className="inline-flex min-h-11 items-center gap-2 text-dim hover:text-phosphor"
              href={site.social.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkIcon kind="github" /> GitHub
            </a>
          </li>
          <li>
            <a
              className="inline-flex min-h-11 items-center gap-2 text-dim hover:text-phosphor"
              href={site.cv}
              download
            >
              Download CV <span aria-hidden>↓</span>
            </a>
          </li>
        </ul>
      </div>
      <p className="mt-10 text-xs text-dim">
        Display type:{" "}
        <a
          className="underline underline-offset-2 hover:text-phosphor"
          href={site.fontCredit.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {site.fontCredit.text}
        </a>
        .
      </p>
    </footer>
  );
}
