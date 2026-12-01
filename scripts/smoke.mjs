#!/usr/bin/env node
/**
 * Behavior smoke test against a running server (npm run build && npm start).
 *   node scripts/smoke.mjs [baseUrl=http://localhost:3000]
 */
import { chromium } from "playwright";

const base = process.argv[2] ?? "http://localhost:3000";
const results = [];
const check = (name, ok, detail = "") => results.push({ name, ok: !!ok, detail });

const browser = await chromium.launch();
const errors = [];
const watch = (page) => {
  page.on("pageerror", (e) => errors.push(`${page.url()}: ${e.message}`));
  page.on("console", (m) => m.type() === "error" && errors.push(`${page.url()}: ${m.text()}`));
};

// Desktop: keyboard menu, wrap-around, grid view persistence, tutorial once, Esc back.
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  watch(page);
  await page.goto(base + "/", { waitUntil: "networkidle" });
  const links = page.locator("ol > li > a[href^='/projects/']:not([tabindex='-1'])");
  const n = await links.count();
  check("home renders every project once", n === 7, `${n} links`);

  await links.first().focus();
  await page.keyboard.press("ArrowDown");
  let current = await page.locator("a[aria-current='true']").getAttribute("href");
  check("ArrowDown selects the next level", current === "/projects/shadow-chambers", current);
  await page.keyboard.press("End");
  await page.keyboard.press("ArrowDown");
  current = await page.locator("a[aria-current='true']").getAttribute("href");
  check("menu wraps from last to first", current === "/projects/pok", current);
  const focused = await page.evaluate(() => document.activeElement?.getAttribute("href"));
  check("focus follows the cursor", focused === "/projects/pok", focused);

  await page.waitForTimeout(1600);
  // Using the menu completes the "browse" tip, so the follow-up "open" tip should be the one showing.
  const tipText = (await page.locator("[role='status']").allTextContents()).join(" ");
  await page.getByRole("button", { name: "Grid view" }).click();
  const view = await page.evaluate(() => document.documentElement.dataset.view);
  check("grid view toggles", view === "grid", view);
  await page.reload({ waitUntil: "networkidle" });
  const viewAfter = await page.evaluate(() => document.documentElement.dataset.view);
  check("grid view persists across reloads", viewAfter === "grid", viewAfter);
  await page.getByRole("button", { name: "Grid view" }).click();
  await page.waitForTimeout(1800);
  const tipAfter = await page.locator("[role='status']").count();
  check(
    "using the menu completes the browse tip; the open tip follows",
    /project details/.test(tipText) && !/more projects/.test(tipText),
    tipText.trim(),
  );
  check("tips show once per visitor", tipAfter === 0, `${tipAfter} after reload`);

  await page.goto(base + "/projects/chronostrike", { waitUntil: "networkidle" });
  await page.keyboard.press("Escape");
  await page.waitForURL(base + "/", { timeout: 5000 }).catch(() => {});
  check("Esc backs out to the level select", page.url() === base + "/", page.url());
  await ctx.close();
}

// Clips: autoplay while visible, and the animated-WebP fallback when autoplay is refused.
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  watch(page);
  await page.goto(base + "/projects/chronostrike", { waitUntil: "networkidle" });
  const clip = page.locator("[data-mode]").first();
  await clip.scrollIntoViewIfNeeded();
  await page.waitForTimeout(2500);
  check(
    "clip autoplays when visible",
    (await clip.getAttribute("data-mode")) === "playing",
    await clip.getAttribute("data-mode"),
  );
  await ctx.close();

  const ctx2 = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx2.addInitScript(() => {
    HTMLMediaElement.prototype.play = () =>
      Promise.reject(new DOMException("blocked", "NotAllowedError"));
  });
  const page2 = await ctx2.newPage();
  await page2.goto(base + "/projects/chronostrike", { waitUntil: "networkidle" });
  const clip2 = page2.locator("[data-mode]").first();
  await clip2.scrollIntoViewIfNeeded();
  await page2.waitForTimeout(2500);
  const fallbackShown = await clip2.locator("img[src$='.anim.webp']").count();
  check(
    "refused autoplay falls back to animated WebP",
    (await clip2.getAttribute("data-mode")) === "fallback" && fallbackShown === 1,
  );
  await ctx2.close();
}

// Mobile: swipe track changes the selection.
{
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 2,
  });
  const page = await ctx.newPage();
  watch(page);
  await page.goto(base + "/", { waitUntil: "networkidle" });
  await page
    .locator("ol")
    .first()
    .evaluate((el) => el.scrollTo({ left: el.clientWidth * 0.86 + 16 }));
  await page.waitForTimeout(600);
  const active = await page.locator("li[data-active] a").first().getAttribute("href");
  check("mobile swipe moves the selection", active === "/projects/shadow-chambers", active);
  await ctx.close();
}

// Reduced motion: no smooth scroll / shader; clips wait for Play.
{
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  });
  const page = await ctx.newPage();
  watch(page);
  await page.goto(base + "/projects/chronostrike", { waitUntil: "networkidle" });
  await page.waitForTimeout(2500);
  const shader = await page.evaluate(() =>
    document.documentElement.classList.contains("has-shader"),
  );
  check("reduced motion: no WebGL grid", !shader);
  const clip = page.locator("[data-mode]").first();
  await clip.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1200);
  check(
    "reduced motion: clips wait for Play",
    (await clip.getAttribute("data-mode")) === "idle",
    await clip.getAttribute("data-mode"),
  );
  await ctx.close();
}

await browser.close();
for (const r of results)
  console.log(`${r.ok ? "PASS" : "FAIL"}  ${r.name}${r.detail ? `  (${r.detail})` : ""}`);
console.log(errors.length ? `\nConsole errors:\n${errors.join("\n")}` : "\nNo console errors.");
process.exit(results.every((r) => r.ok) && !errors.length ? 0 : 1);
