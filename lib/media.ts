import manifest from "@/content/media.generated.json";
import type { MediaImage, MediaLoop } from "@/content/types";

type ImageEntry = { type: "image"; width: number; height: number; bytes: number };
type LoopEntry = {
  type: "loop";
  width: number;
  height: number;
  mp4: string;
  webm: string | null;
  poster: string;
  fallback: string | null;
  bytes: number;
};

const entries = manifest as unknown as Record<string, ImageEntry | LoopEntry | undefined>;

/** A local image from public/media. Fails the build if the file is missing from the manifest. */
export function image(src: string, alt: string): MediaImage {
  const entry = entries[src];
  if (!entry || entry.type !== "image") {
    throw new Error(`Unknown image "${src}". Add it under public/media and run \`npm run media\`.`);
  }
  return { kind: "image", src, alt, width: entry.width, height: entry.height };
}

/** A looping clip produced by scripts/media.mjs, referenced by id (path without extension). */
export function loop(id: string, alt: string): MediaLoop {
  const entry = entries[id];
  if (!entry || entry.type !== "loop") {
    throw new Error(`Unknown loop "${id}". Run \`npm run media\`.`);
  }
  return {
    kind: "loop",
    id,
    alt,
    width: entry.width,
    height: entry.height,
    mp4: entry.mp4,
    webm: entry.webm,
    poster: entry.poster,
    fallback: entry.fallback,
  };
}

/** A remote image (must match images.remotePatterns in next.config.ts). */
export function remoteImage(src: string, alt: string, width: number, height: number): MediaImage {
  return { kind: "image", src, alt, width, height };
}
