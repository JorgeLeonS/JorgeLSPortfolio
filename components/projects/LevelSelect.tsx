"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type CSSProperties, type KeyboardEvent, useEffect, useRef, useState } from "react";
import type { MediaImage } from "@/content/types";
import { Inline } from "@/components/ui/Inline";
import { TutorialPrompt } from "@/components/tutorial/TutorialPrompt";
import { useMediaQuery, useReducedMotion } from "@/lib/hooks";
import { fitFor } from "@/lib/fit";
import { scramble } from "@/lib/motion";
import { completeTutorial } from "@/lib/tutorial";
import { setView, useView } from "@/lib/view";
import styles from "./LevelSelect.module.css";

export type LevelItem = {
  slug: string;
  title: string;
  year: string;
  role: string;
  platforms: string[];
  summary: string;
  keyArt: MediaImage;
};

const DESKTOP = "(min-width: 64rem)";

/**
 * The home "level select". One <ol> of real links; each project is rendered exactly once.
 * - Desktop: a menu on the left, the selected level's key art and stats on the right.
 *   Hover, focus or ↑/↓ moves the cursor; it wraps from the last level to the first.
 * - Mobile: a native swipe track (scroll-snap) with wrap-around buttons.
 * - "Grid view" lays every project out as a plain grid, remembered per visitor.
 * Without JS it's still a complete, crawlable list of links.
 */
export function LevelSelect({ items }: { items: LevelItem[] }) {
  const n = items.length;
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const nameRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const shownActive = useRef(0);
  const scrollFrame = useRef(0);
  const desktop = useMediaQuery(DESKTOP);
  const reduced = useReducedMotion();
  const view = useView();
  const menu = view === "menu";
  const router = useRouter();

  const wrap = (i: number) => ((i % n) + n) % n;

  // When the cursor moves: the browse tutorial is done, and the selected name decodes (desktop menu).
  useEffect(() => {
    if (shownActive.current === active) return;
    shownActive.current = active;
    completeTutorial("browse");
    const item = items[active];
    if (desktop && menu && item) void scramble(nameRefs.current[active] ?? null, item.title);
  }, [active, desktop, menu, items]);

  // Centre card i in the track. Measured with rects: offsetLeft is relative to the wrong box here.
  const scrollTrackTo = (i: number) => {
    const track = listRef.current;
    const li = track?.children[i] as HTMLElement | undefined;
    if (!track || !li) return;
    const t = track.getBoundingClientRect();
    const r = li.getBoundingClientRect();
    track.scrollTo({
      left: track.scrollLeft + (r.left - t.left) - (t.width - r.width) / 2,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const select = (i: number, { focus = false } = {}) => {
    const next = wrap(i);
    setActive(next);
    if (focus) linkRefs.current[next]?.focus({ preventScroll: !desktop });
    if (!desktop && menu) scrollTrackTo(next);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLOListElement>) => {
    if (!menu) return;
    const keys: Record<string, number> = {
      ArrowDown: active + 1,
      ArrowRight: active + 1,
      ArrowUp: active - 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: n - 1,
    };
    const target = keys[e.key];
    if (target === undefined) return;
    e.preventDefault();
    select(target, { focus: true });
  };

  // Mobile: the card closest to the centre of the track is the selected one.
  const onScroll = () => {
    if (desktop || !menu) return;
    cancelAnimationFrame(scrollFrame.current);
    scrollFrame.current = requestAnimationFrame(() => {
      const track = listRef.current;
      if (!track) return;
      const t = track.getBoundingClientRect();
      const centre = t.left + t.width / 2;
      let best = 0;
      let bestDist = Infinity;
      Array.from(track.children).forEach((child, i) => {
        const r = child.getBoundingClientRect();
        const d = Math.abs(r.left + r.width / 2 - centre);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      if (best !== active) setActive(best);
    });
  };

  // Game-menu keys when nothing else has focus and the menu is on screen: Enter opens the selected
  // level (as the prompt says), ↑/↓ move the cursor. Focused links/buttons keep their own keys.
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const target = e.target as HTMLElement | null;
      if (target && target !== document.body && target !== document.documentElement) return;
      const list = listRef.current;
      if (!list) return;
      const r = list.getBoundingClientRect();
      if (r.bottom < window.innerHeight * 0.35 || r.top > window.innerHeight * 0.65) return;
      const item = items[active];
      if (e.key === "Enter" && item) {
        e.preventDefault();
        completeTutorial("open");
        router.push(`/projects/${item.slug}`);
      } else if (desktop && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
        e.preventDefault();
        const next = (active + (e.key === "ArrowDown" ? 1 : -1) + n) % n;
        setActive(next);
        linkRefs.current[next]?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu, desktop, active, items, n, router]);

  return (
    <div className={styles.root}>
      <ol
        ref={listRef}
        className={styles.list}
        style={{ "--count": n } as CSSProperties}
        onKeyDown={onKeyDown}
        onScroll={onScroll}
      >
        {items.map((item, i) => {
          const isActive = i === active;
          const href = `/projects/${item.slug}`;
          return (
            <li
              key={item.slug}
              className={styles.item}
              data-active={isActive ? "" : undefined}
              style={{ "--row": i + 1 } as CSSProperties}
            >
              <Link
                ref={(el) => {
                  linkRefs.current[i] = el;
                }}
                href={href}
                className={styles.link}
                aria-current={menu && isActive ? "true" : undefined}
                onFocus={() => setActive(i)}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse" && desktop && menu) setActive(i);
                }}
                onClick={() => completeTutorial("open")}
              >
                <span className={styles.year}>{item.year}</span>
                <span className={styles.title}>{item.title}</span>
              </Link>
              <div className={styles.detail}>
                <Link
                  href={href}
                  className={`${styles.art} chamfer`}
                  tabIndex={-1}
                  aria-hidden
                  onClick={() => completeTutorial("open")}
                >
                  <span className={`${styles.artInner}`}>
                    <Image
                      src={item.keyArt.src}
                      alt={item.keyArt.alt}
                      fill
                      sizes="(min-width: 64rem) 62vw, 86vw"
                      preload={i === 0}
                      fetchPriority={i === 0 ? "high" : "low"}
                      loading={i === 0 ? "eager" : "lazy"}
                      style={{ objectFit: fitFor(item.keyArt) }}
                    />
                  </span>
                </Link>
                <div className={styles.meta}>
                  <span
                    className={styles.bigName}
                    aria-hidden
                    ref={(el) => {
                      nameRefs.current[i] = el;
                    }}
                  >
                    {item.title}
                  </span>
                  <p className={styles.role}>{item.role}</p>
                  <p className={styles.platforms}>{item.platforms.join(" · ")}</p>
                  <p className={styles.summary}>
                    <Inline text={item.summary} />
                  </p>
                  <p className={styles.promptRow} aria-hidden>
                    <Link
                      href={href}
                      className="prompt"
                      tabIndex={-1}
                      onClick={() => completeTutorial("open")}
                    >
                      <kbd>Enter</kbd>
                      Open project
                    </Link>
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className={styles.controls}>
        <div className={styles.stepper}>
          <button
            type="button"
            className={styles.step}
            onClick={() => select(active - 1)}
            aria-label="Previous project"
          >
            <span aria-hidden>◂</span>
          </button>
          <div className={styles.pips}>
            {items.map((item, i) => (
              <button
                key={item.slug}
                type="button"
                className={styles.pip}
                aria-label={`Show ${item.title}`}
                aria-current={i === active ? "true" : undefined}
                onClick={() => select(i)}
              />
            ))}
          </div>
          <button
            type="button"
            className={styles.step}
            onClick={() => select(active + 1)}
            aria-label="Next project"
          >
            <span aria-hidden>▸</span>
          </button>
        </div>
        <button
          type="button"
          className={styles.viewToggle}
          aria-pressed={!menu}
          onClick={() => setView(menu ? "grid" : "menu")}
        >
          <span aria-hidden className={styles.viewIcon} />
          Grid view
        </button>
      </div>

      {menu && (
        <>
          <TutorialPrompt
            id="browse"
            touch="Swipe to see more projects"
            pointer={
              <>
                <kbd>↑</kbd>
                <kbd>↓</kbd> or hover to see more projects
              </>
            }
          />
          <TutorialPrompt
            id="open"
            after="browse"
            delay={400}
            touch="Touch to see project details"
            pointer={
              <>
                <kbd>Enter</kbd> or click to see project details
              </>
            }
          />
        </>
      )}
    </div>
  );
}
