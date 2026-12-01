"use client";

import { useRef, useState } from "react";
import type { Media } from "@/content/types";
import { Inline } from "@/components/ui/Inline";
import { useReducedMotion } from "@/lib/hooks";
import { MediaView } from "./MediaView";
import styles from "./Gallery.module.css";

type Item = { media: Media; caption: string };

/**
 * Step-through gallery. Every slide and caption is in the HTML (a scroll-snap track that works
 * without JS); the buttons add wrap-around stepping.
 */
export function Gallery({ label, items }: { label: string; items: Item[] }) {
  const track = useRef<HTMLOListElement>(null);
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const n = items.length;

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const next = ((i % n) + n) % n;
    el.scrollTo({ left: next * el.clientWidth, behavior: reduced ? "auto" : "smooth" });
    setIndex(next);
  };

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    if (i !== index) setIndex(i);
  };

  return (
    <section aria-roledescription="carousel" aria-label={label} className={styles.root}>
      <ol ref={track} className={styles.track} onScroll={onScroll}>
        {items.map((item, i) => (
          <li
            key={i}
            className={styles.slide}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${n}`}
          >
            <div className={styles.media}>
              <MediaView media={item.media} sizes="(min-width: 64rem) 46rem, 100vw" frame />
            </div>
            <p className={`${styles.caption} prose-copy`}>
              <Inline text={item.caption} />
            </p>
          </li>
        ))}
      </ol>
      {n > 1 && (
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.step}
            onClick={() => go(index - 1)}
            aria-label="Previous slide"
          >
            <span aria-hidden>◂</span>
          </button>
          <span className={styles.count} aria-live="polite">
            {index + 1} / {n}
          </span>
          <button
            type="button"
            className={styles.step}
            onClick={() => go(index + 1)}
            aria-label="Next slide"
          >
            <span aria-hidden>▸</span>
          </button>
        </div>
      )}
    </section>
  );
}
