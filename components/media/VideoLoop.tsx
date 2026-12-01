"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { MediaLoop } from "@/content/types";
import { useReducedMotion } from "@/lib/hooks";
import styles from "./VideoLoop.module.css";

type Mode = "idle" | "playing" | "paused" | "fallback";

/**
 * A muted, looping clip that behaves like a GIF:
 * - nothing downloads until it's near the viewport, and it only plays while visible;
 * - if the browser refuses to autoplay (iOS Low Power Mode, data saver), it swaps to an
 *   animated WebP, which plays like a GIF everywhere;
 * - with prefers-reduced-motion it shows the poster and waits for the Play button;
 * - a Pause/Play toggle is always available (WCAG 2.2.2).
 */
export function VideoLoop({ media, sizes }: { media: MediaLoop; sizes: string }) {
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const visible = useRef(false);
  const userPaused = useRef(false);
  const userStarted = useRef(false);
  const [armed, setArmed] = useState(false);
  const [mode, setMode] = useState<Mode>("idle");
  const reduced = useReducedMotion();

  // Autoplay only while visible, not paused by the visitor, and (with reduced motion) only after they pressed Play.
  const shouldPlay = () =>
    visible.current && !userPaused.current && (!reduced || userStarted.current);

  const tryPlay = () => {
    const v = video.current;
    if (!v) return;
    v.muted = true;
    v.play()
      .then(() => setMode("playing"))
      .catch((err: unknown) => {
        const name = err instanceof DOMException ? err.name : "";
        if (name === "AbortError") return; // a pause() interrupted play(); harmless
        setMode(media.fallback ? "fallback" : "paused");
      });
  };

  // Arm (attach sources) when the clip gets near the viewport; play/pause on visibility.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const near = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && !reduced) {
          setArmed(true);
          near.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );
    const seen = new IntersectionObserver(
      ([entry]) => {
        visible.current = !!entry?.isIntersecting;
        const v = video.current;
        if (!v) return;
        if (shouldPlay()) tryPlay();
        else if (!visible.current) v.pause();
      },
      { threshold: 0.2 },
    );
    near.observe(el);
    seen.observe(el);
    return () => {
      near.disconnect();
      seen.disconnect();
    };
    // tryPlay only reads refs and stable props
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  // Pause when the tab is hidden.
  useEffect(() => {
    const onVis = () => {
      const v = video.current;
      if (!v) return;
      if (document.hidden) v.pause();
      else if (shouldPlay() && mode !== "fallback") tryPlay();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, mode]);

  const onCanPlay = () => {
    if (shouldPlay()) tryPlay();
  };

  const toggle = () => {
    if (mode === "playing") {
      userPaused.current = true;
      video.current?.pause();
      setMode("paused");
    } else if (mode === "fallback") {
      userPaused.current = true;
      setMode("paused");
    } else {
      userPaused.current = false;
      userStarted.current = true;
      if (!armed) setArmed(true);
      else tryPlay();
    }
  };

  const playing = mode === "playing" || mode === "fallback";

  return (
    <div
      ref={root}
      className={styles.root}
      data-mode={mode}
      style={{ aspectRatio: `${media.width} / ${media.height}` }}
    >
      <Image src={media.poster} alt="" fill sizes={sizes} className={styles.layer} />
      {armed && mode !== "fallback" && (
        <video
          ref={video}
          className={`${styles.layer} ${styles.video}`}
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          disableRemotePlayback
          aria-hidden
          onCanPlay={onCanPlay}
        >
          {media.webm && <source src={media.webm} type='video/webm; codecs="vp9"' />}
          <source src={media.mp4} type="video/mp4" />
        </video>
      )}
      {mode === "fallback" && media.fallback && (
        // eslint-disable-next-line @next/next/no-img-element -- animated WebP must not be re-encoded
        <img src={media.fallback} alt="" className={styles.layer} decoding="async" />
      )}
      <span className="sr-only">{media.alt}</span>
      <button
        type="button"
        className={styles.toggle}
        data-prominent={reduced && !playing ? "" : undefined}
        onClick={toggle}
        aria-label={playing ? "Pause clip" : "Play clip"}
      >
        <span aria-hidden>{playing ? "❚❚" : "▶"}</span>
        {reduced && !playing && <span>Play clip</span>}
      </button>
    </div>
  );
}
