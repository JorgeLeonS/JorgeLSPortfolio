#!/usr/bin/env node
/**
 * Media pipeline for jols.dev.
 *
 *   node scripts/media.mjs convert [--force] [--only=<prefix>]
 *                                            GIF sources -> MP4 + WebM loops, poster, animated-WebP fallback
 *   node scripts/media.mjs manifest           scan public/media -> content/media.generated.json
 *   node scripts/media.mjs                    both
 *
 * Needs ffmpeg (with libx264, libvpx-vp9, libwebp) on PATH. `sharp` comes with Next.js.
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const PUBLIC = path.join(ROOT, "public");
const MEDIA = path.join(PUBLIC, "media");
const MANIFEST = path.join(ROOT, "content", "media.generated.json");

/** [source GIF relative to public/, loop id relative to public/media/] */
const LOOPS = [
  ["images/ShadowChambers/SpatialPuzzle.gif", "shadow-chambers/spatial-puzzle"],
  ["images/ShadowChambers/VRIK.gif", "shadow-chambers/vr-ik"],
  ["images/ShadowChambers/UI.gif", "shadow-chambers/ui"],
  ["images/Chronostrike/LaserAudioTracker.gif", "chronostrike/laser-audio-tracker"],
  ["images/Chronostrike/SpideySense.gif", "chronostrike/spidey-sense"],
  ["images/Chronostrike/OtherHighlights.gif", "chronostrike/other-highlights"],
  ["images/Swarm2/AimingTurrets.gif", "swarm-2/aiming-turrets"],
  ["images/Swarm2/TeleportingZoid.gif", "swarm-2/teleporting-zoid"],
  ["images/Swarm2/LaserCorridor.gif", "swarm-2/laser-corridor"],
  ["images/Dementia/Gifs/BlindsEffect.gif", "visions-of-yesterday/blinds-effect"],
  ["images/Dementia/Gifs/PillsEffect.gif", "visions-of-yesterday/pills-effect"],
  ["images/Gifs/CA_Robots2.gif", "cyber-attack/robots-action"],
  ["images/Gifs/CA_Robots1.gif", "cyber-attack/robots-gun"],
  ["images/Gifs/CA_Puzzle1.gif", "cyber-attack/memory-puzzle"],
  ["images/Gifs/CA_Puzzle2.gif", "cyber-attack/alignment-puzzle"],
  ["images/Gifs/Geometry1.gif", "other-projects/geometry-guars"],
  ["images/Gifs/Bows1.gif", "other-projects/bow-platformer"],
  ["images/Gifs/CadenaPer.gif", "other-projects/cadena-perpetua"],
  ["images/Gifs/EscapeVel.gif", "other-projects/escape-velocity"],
];

const IMAGE_EXT = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif", ".svg"]);
const EVEN = "scale=trunc(iw/2)*2:trunc(ih/2)*2";

function ffmpeg(args) {
  const r = spawnSync("ffmpeg", ["-y", "-v", "error", ...args], { encoding: "utf8" });
  if (r.status !== 0) throw new Error(`ffmpeg ${args.join(" ")}\n${r.stderr}`);
}

function kb(file) {
  return Math.round(statSync(file).size / 1024);
}

function convertOne(srcRel, id, force) {
  const src = path.join(PUBLIC, srcRel);
  const base = path.join(MEDIA, id);
  const out = {
    mp4: `${base}.mp4`,
    webm: `${base}.webm`,
    poster: `${base}.poster.webp`,
    fallback: `${base}.anim.webp`,
  };
  if (!existsSync(src)) {
    if (Object.values(out).every(existsSync)) return null; // source already removed, outputs kept
    throw new Error(`Missing source ${srcRel}`);
  }
  if (!force && Object.values(out).every(existsSync)) return null;
  mkdirSync(path.dirname(base), { recursive: true });

  // H.264 MP4: plays everywhere, faststart so the first frame shows immediately.
  ffmpeg([
    "-i",
    src,
    "-an",
    "-vf",
    `${EVEN},format=yuv420p`,
    "-c:v",
    "libx264",
    "-preset",
    "slow",
    "-crf",
    "24",
    "-profile:v",
    "high",
    "-movflags",
    "+faststart",
    out.mp4,
  ]);
  // VP9 WebM: ~30% smaller where supported.
  ffmpeg([
    "-i",
    src,
    "-an",
    "-vf",
    `${EVEN},format=yuv420p`,
    "-c:v",
    "libvpx-vp9",
    "-crf",
    "36",
    "-b:v",
    "0",
    "-row-mt",
    "1",
    "-deadline",
    "good",
    "-cpu-used",
    "2",
    out.webm,
  ]);
  // Poster: a frame ~0.6 s in (first frames are often black or a fade).
  ffmpeg([
    "-i",
    src,
    "-vf",
    "select=eq(n\\,12)",
    "-frames:v",
    "1",
    "-c:v",
    "libwebp",
    "-quality",
    "82",
    out.poster,
  ]);
  // Animated WebP fallback for browsers that refuse to autoplay video (e.g. iOS Low Power Mode).
  // Plays like a GIF, at half the frame rate to keep it light.
  ffmpeg([
    "-i",
    src,
    "-an",
    "-vf",
    "fps=12",
    "-c:v",
    "libwebp_anim",
    "-lossless",
    "0",
    "-q:v",
    "55",
    "-compression_level",
    "6",
    "-loop",
    "0",
    out.fallback,
  ]);

  return { id, gif: kb(src), mp4: kb(out.mp4), webm: kb(out.webm), fallback: kb(out.fallback) };
}

function convert(force, only) {
  const rows = [];
  for (const [src, id] of LOOPS.filter(([, id]) => !only || id.startsWith(only))) {
    const r = convertOne(src, id, force);
    if (r) {
      rows.push(r);
      console.log(
        `${id.padEnd(40)} gif ${r.gif} KB -> mp4 ${r.mp4} KB / webm ${r.webm} KB / fallback ${r.fallback} KB`,
      );
    }
  }
  if (rows.length) {
    const sum = (k) => rows.reduce((a, r) => a + r[k], 0);
    console.log(
      `\nTotal: gif ${(sum("gif") / 1024).toFixed(1)} MB -> mp4 ${(sum("mp4") / 1024).toFixed(1)} MB, webm ${(sum("webm") / 1024).toFixed(1)} MB, fallback ${(sum("fallback") / 1024).toFixed(1)} MB`,
    );
  } else {
    console.log("Loops up to date.");
  }
}

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
    d.isDirectory() ? walk(path.join(dir, d.name)) : [path.join(dir, d.name)],
  );
}

async function manifest() {
  const entries = {};
  const files = walk(MEDIA).filter((f) => !path.basename(f).startsWith("."));
  for (const file of files) {
    const rel = "/" + path.relative(PUBLIC, file).split(path.sep).join("/");
    const ext = path.extname(file).toLowerCase();
    if (file.endsWith(".mp4")) {
      const id = rel.slice(0, -4);
      const poster = `${id}.poster.webp`;
      const meta = await sharp(path.join(PUBLIC, poster)).metadata();
      entries[id] = {
        type: "loop",
        width: meta.width,
        height: meta.height,
        mp4: `${id}.mp4`,
        webm: existsSync(path.join(PUBLIC, `${id}.webm`)) ? `${id}.webm` : null,
        poster,
        fallback: existsSync(path.join(PUBLIC, `${id}.anim.webp`)) ? `${id}.anim.webp` : null,
        bytes: statSync(file).size,
      };
    } else if (IMAGE_EXT.has(ext) && !/\.(poster|anim)\.webp$/.test(file)) {
      const meta = await sharp(file).metadata();
      entries[rel] = {
        type: "image",
        width: meta.width,
        height: meta.height,
        bytes: statSync(file).size,
      };
    }
  }
  const sorted = Object.fromEntries(Object.entries(entries).sort(([a], [b]) => a.localeCompare(b)));
  mkdirSync(path.dirname(MANIFEST), { recursive: true });
  writeFileSync(MANIFEST, JSON.stringify(sorted, null, 2) + "\n");
  console.log(`Wrote ${path.relative(ROOT, MANIFEST)} (${Object.keys(sorted).length} entries)`);
}

const [cmd = "all", ...flags] = process.argv.slice(2);
const only = flags.find((f) => f.startsWith("--only="))?.slice("--only=".length);
if (cmd === "convert" || cmd === "all") convert(flags.includes("--force"), only);
if (cmd === "manifest" || cmd === "all") await manifest();
