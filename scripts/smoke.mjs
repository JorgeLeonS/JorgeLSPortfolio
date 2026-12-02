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
  page.on("console", (m) => {
    const t = m.text();
    // Headless Chrome's software GL prints driver notices; they aren't from the site.
    if (
      (m.type() === "error" || (m.type() === "warning" && /GSAP|React|Next/.test(t))) &&
      !/GL Driver/.test(t)
    )
      errors.push(`${page.url()}: ${t}`);
  });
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

  // Enter opens the selected level even when nothing has focus (the prompt promises it).
  await page.locator("ol a[href='/projects/swarm-2']").first().hover();
  await page.mouse.move(5, 5);
  await page.evaluate(() => document.activeElement?.blur?.());
  await page.keyboard.press("Enter");
  await page.waitForURL(/swarm-2/, { timeout: 5000 }).catch(() => {});
  check(
    "hover + Enter opens the selected level",
    page.url().endsWith("/projects/swarm-2"),
    page.url(),
  );

  // CV: opens a viewer instead of downloading; Esc closes it and focus returns.
  let downloads = 0;
  page.on("download", () => downloads++);
  await page.goto(base + "/me", { waitUntil: "networkidle" });
  await page.getByRole("link", { name: "CV", exact: true }).click();
  await page.waitForTimeout(800);
  const cvOpen = await page.locator("dialog[open]").count();
  const dl = await page.locator("dialog[open] a[download]").getAttribute("download");
  check(
    "CV opens a viewer, not a download",
    cvOpen === 1 && downloads === 0 && dl === "Jorge-Leon-Salas-CV.pdf",
    `${cvOpen} open, ${downloads} downloads`,
  );
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  const focusBack = await page.evaluate(() => document.activeElement?.textContent?.trim());
  check(
    "Esc closes the CV viewer and returns focus",
    (await page.locator("dialog[open]").count()) === 0 && focusBack === "CV",
    focusBack,
  );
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

// Mobile: swipe and buttons change the selection, and the selected card always ends up centred.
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
  const selected = () =>
    page.evaluate(() => {
      const track = document.querySelector("ol");
      const li = track.querySelector("li[data-active]");
      const t = track.getBoundingClientRect();
      const r = li.getBoundingClientRect();
      return {
        href: li.querySelector("a").getAttribute("href"),
        off: Math.round(r.left + r.width / 2 - (t.left + t.width / 2)),
      };
    });
  await page
    .locator("ol")
    .first()
    .evaluate((el) => el.scrollBy({ left: 180 }));
  await page.waitForTimeout(900);
  let s = await selected();
  check("mobile swipe moves the selection", s.href === "/projects/shadow-chambers", s.href);
  check("swiped card is centred", Math.abs(s.off) <= 1, `${s.off}px`);
  await page.getByRole("button", { name: "Show Other Projects" }).click();
  await page.waitForTimeout(900);
  s = await selected();
  check(
    "last card can be centred",
    s.href === "/projects/other-projects" && Math.abs(s.off) <= 1,
    `${s.href} ${s.off}px`,
  );
  await page.getByRole("button", { name: "Next project" }).click();
  await page.waitForTimeout(900);
  s = await selected();
  check(
    "next wraps to the first card, centred",
    s.href === "/projects/pok" && Math.abs(s.off) <= 1,
    `${s.href} ${s.off}px`,
  );
  await ctx.close();
}

// Client-side navigation: no errors while moving between pages with effects running.
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  watch(page);
  await page.goto(base + "/", { waitUntil: "networkidle" });
  await page.mouse.move(700, 500);
  await page.waitForTimeout(3000);
  const steps = [
    () => page.locator("ol a[href='/projects/shadow-chambers']").first().click(),
    () => page.getByRole("link", { name: /Back to projects/ }).click(),
    () => page.getByRole("link", { name: "Me", exact: true }).click(),
    () => page.getByRole("link", { name: "Projects", exact: true }).click(),
    () => page.goBack(),
    () => page.goForward(),
  ];
  for (const step of steps) {
    await step();
    await page.waitForTimeout(1200);
    await page.mouse.wheel(0, 1500);
    await page.waitForTimeout(600);
  }
  check("client-side navigation runs clean", true);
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
