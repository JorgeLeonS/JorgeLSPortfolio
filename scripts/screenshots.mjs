#!/usr/bin/env node
/**
 * Full-page screenshots of key pages at phone and desktop widths, with and without reduced motion.
 *   node scripts/screenshots.mjs [baseUrl=http://localhost:3000] [outDir=.screenshots]
 */
import { mkdirSync } from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const base = process.argv[2] ?? "http://localhost:3000";
const out = path.resolve(process.argv[3] ?? ".screenshots");
mkdirSync(out, { recursive: true });

const pages = [
  ["home", "/"],
  ["project", "/projects/shadow-chambers"],
  ["me", "/me"],
];
const viewports = [
  ["390", { width: 390, height: 844 }, true],
  ["1440", { width: 1440, height: 900 }, false],
];
const motions = ["no-preference", "reduce"];

const browser = await chromium.launch();
for (const [vpName, viewport, mobile] of viewports) {
  for (const motion of motions) {
    const context = await browser.newContext({
      viewport,
      deviceScaleFactor: mobile ? 2 : 1,
      isMobile: mobile,
      hasTouch: mobile,
      reducedMotion: motion,
    });
    for (const [name, route] of pages) {
      const page = await context.newPage();
      await page.goto(base + route, { waitUntil: "networkidle" });
      await page.waitForTimeout(2200); // idle effects + tutorial prompt
      const file = path.join(
        out,
        `${name}-${vpName}-${motion === "reduce" ? "reduced" : "motion"}.png`,
      );
      await page.screenshot({ path: file, fullPage: false });
      // Scroll through so lazy media loads, then capture the full page.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 600) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 120));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(600);
      await page.screenshot({ path: file.replace(".png", "-full.png"), fullPage: true });
      console.log(path.relative(process.cwd(), file));
      await page.close();
    }
    await context.close();
  }
}
await browser.close();
