import type { CSSProperties, ReactNode } from "react";
import type { Block, ListItem, Section } from "@/content/types";
import { Gallery } from "@/components/media/Gallery";
import { MediaView } from "@/components/media/MediaView";
import { Inline } from "@/components/ui/Inline";
import { LinkIcon } from "@/components/ui/LinkIcon";

const HALF = "(min-width: 48rem) 45vw, 100vw";

function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function List({ items, ordered, start }: { items: ListItem[]; ordered?: boolean; start?: number }) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag
      className="term-list"
      style={ordered && start ? ({ "--start": start - 1 } as CSSProperties) : undefined}
      start={ordered ? start : undefined}
    >
      {items.map((item, i) =>
        typeof item === "string" ? (
          <li key={i}>
            <Inline text={item} />
          </li>
        ) : (
          <li key={i}>
            <Inline text={item.text} />
            <List items={item.items} ordered={item.ordered} />
          </li>
        ),
      )}
    </Tag>
  );
}

/** Renders blocks, grouping consecutive paragraphs into one prose column. */
function Blocks({ blocks }: { blocks: Block[] }) {
  const out: ReactNode[] = [];
  let prose: string[] = [];
  const flush = (key: string) => {
    if (prose.length) {
      out.push(
        <div key={key} className="prose-copy">
          {prose.map((t, i) => (
            <p key={i}>
              <Inline text={t} />
            </p>
          ))}
        </div>,
      );
      prose = [];
    }
  };

  blocks.forEach((block, i) => {
    if (block.type === "p") {
      prose.push(block.text);
      return;
    }
    flush(`p${i}`);
    switch (block.type) {
      case "h3":
        out.push(
          <h3 key={i} className="pt-2 text-base font-bold text-phosphor">
            {block.text}
          </h3>,
        );
        break;
      case "list":
        out.push(<List key={i} items={block.items} ordered={block.ordered} start={block.start} />);
        break;
      case "note":
        out.push(
          <p key={i} className="max-w-(--measure) text-sm text-dim">
            <Inline text={block.text} />
          </p>,
        );
        break;
      case "gallery":
        out.push(<Gallery key={i} label={block.label} items={block.items} />);
        break;
      case "row":
        out.push(
          <div key={i} className="grid items-center gap-6 md:grid-cols-2 md:gap-10">
            <div className="order-2 border border-rule md:order-1">
              <MediaView media={block.media} sizes={HALF} />
            </div>
            <div className="order-1 grid gap-4 md:order-2">
              <Blocks blocks={block.blocks} />
            </div>
          </div>,
        );
        break;
    }
  });
  flush("end");
  return <>{out}</>;
}

export function ProjectSections({ sections }: { sections: Section[] }) {
  return (
    <div className="grid gap-20 sm:gap-24">
      {sections.map((section) => {
        const id = slugify(section.heading);
        const heading = (
          <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
            <h2
              id={id}
              data-decode
              className="font-display text-xl text-phosphor sm:text-[3rem] sm:leading-none"
            >
              {section.heading}
            </h2>
            {section.links?.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 text-sm text-dim hover:text-phosphor"
              >
                <LinkIcon kind={link.kind} />
                {link.label}
                <span className="sr-only"> for {section.heading}</span>
              </a>
            ))}
          </div>
        );

        return (
          <section key={id} aria-labelledby={id} className="grid gap-6">
            {section.media ? (
              <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
                <div className="order-2 border border-rule md:order-1">
                  <MediaView media={section.media} sizes={HALF} />
                </div>
                <div className="order-1 grid gap-5 md:order-2">
                  {heading}
                  <Blocks blocks={section.blocks} />
                </div>
              </div>
            ) : (
              <>
                {heading}
                <div className="grid gap-6">
                  <Blocks blocks={section.blocks} />
                </div>
              </>
            )}
          </section>
        );
      })}
    </div>
  );
}
