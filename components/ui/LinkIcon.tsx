import { FaDiscord, FaGithub, FaLinkedin, FaMeta, FaSteam } from "react-icons/fa6";
import type { LinkKind } from "@/content/types";

const ICONS = {
  steam: FaSteam,
  meta: FaMeta,
  github: FaGithub,
  linkedin: FaLinkedin,
  discord: FaDiscord,
} as const;

/** Brand glyphs, rendered on the server as inline SVG (no client JS). Pico has no glyph, so it uses none. */
export function LinkIcon({ kind }: { kind: LinkKind | "linkedin" | "discord" }) {
  if (kind === "pico" || kind === "web") return null;
  const Icon = ICONS[kind];
  return <Icon aria-hidden focusable="false" className="size-[1.05em] shrink-0" />;
}
