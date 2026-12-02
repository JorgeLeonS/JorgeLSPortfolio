#!/usr/bin/env node
/**
 * Renders page 1 of the CV PDF to a WebP preview for the CV viewer on phones and browsers
 * without a built-in PDF viewer. macOS only (uses QuickLook). Run after replacing the PDF:
 *   npm run cv
 * Then update `preview.width/height` in content/cv.ts if the script reports new dimensions.
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const PDF = path.join(ROOT, "public/cv/Jorge-Leon-Salas-CV.pdf");
const OUT = path.join(ROOT, "public/cv/Jorge-Leon-Salas-CV.webp");

const dir = mkdtempSync(path.join(tmpdir(), "cv-preview-"));
try {
  execFileSync("qlmanage", ["-t", "-s", "2000", "-o", dir, PDF], { stdio: "ignore" });
  const png = readdirSync(dir).find((f) => f.endsWith(".png"));
  if (!png) throw new Error("QuickLook produced no image (macOS only).");
  const info = await sharp(path.join(dir, png)).webp({ quality: 86 }).toFile(OUT);
  console.log(
    `Wrote public/cv/Jorge-Leon-Salas-CV.webp ${info.width}x${info.height} (${Math.round(info.size / 1024)} KB)`,
  );
} finally {
  rmSync(dir, { recursive: true, force: true });
}
