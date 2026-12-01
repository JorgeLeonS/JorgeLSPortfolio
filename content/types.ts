/**
 * Content model. Copy lives in content/, never inside components.
 *
 * Inline text (`Inline`) supports two bits of markup:
 *   **bold**            -> <strong>
 *   [label](https://…)  -> link (external links open in a new tab)
 */
export type Inline = string;

export type MediaImage = {
  kind: "image";
  src: string;
  alt: string;
  width: number;
  height: number;
};

/** A muted looping clip (converted from a GIF by scripts/media.mjs). */
export type MediaLoop = {
  kind: "loop";
  id: string;
  alt: string;
  width: number;
  height: number;
  mp4: string;
  webm: string | null;
  poster: string;
  fallback: string | null;
};

/** Click-to-load players. Nothing third-party loads until the visitor presses play. */
export type MediaVideo =
  | { kind: "youtube"; id: string; title: string; poster: MediaImage }
  | { kind: "embed"; src: string; title: string; poster: MediaImage };

export type Media = MediaImage | MediaLoop;
export type HeroMedia = Media | MediaVideo;

export type ListItem = Inline | { text: Inline; items: ListItem[]; ordered?: boolean };

export type Block =
  | { type: "p"; text: Inline }
  | { type: "h3"; text: string }
  | { type: "list"; items: ListItem[]; ordered?: boolean; start?: number }
  /** Media next to text (media left on desktop, below the text on mobile). */
  | { type: "row"; media: Media; blocks: Block[] }
  /** Step-through gallery; every item and caption is in the HTML. */
  | { type: "gallery"; label: string; items: { media: Media; caption: Inline }[] }
  /** Quieter small print, e.g. credits. */
  | { type: "note"; text: Inline };

export type LinkKind = "steam" | "meta" | "pico" | "github" | "web";

export type ProjectLink = { label: string; href: string; kind: LinkKind };

export type Section = {
  heading: string;
  links?: ProjectLink[];
  media?: Media;
  blocks: Block[];
};

export type Project = {
  slug: string;
  title: string;
  /** Short year label for the level list, e.g. "2025–". */
  year: string;
  /** Human period for the stat sheet, e.g. "Aug 2025 – present". */
  period: string;
  studio?: string;
  role: string;
  /** One-line pitch under the title on the project page. */
  pitch: Inline;
  /** Card copy on the home level select. */
  summary: Inline;
  platforms: string[];
  stack: string[];
  /** 3–5 "what I built" bullets. */
  built: Inline[];
  links: ProjectLink[];
  keyArt: MediaImage;
  logo?: MediaImage;
  hero: HeroMedia;
  /** Deep-dive sections (the long copy). */
  sections: Section[];
  /** Meta description, ~155 characters. */
  seoDescription: string;
};
