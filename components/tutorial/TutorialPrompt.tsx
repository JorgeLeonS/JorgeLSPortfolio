"use client";

import { type ReactNode, useEffect, useState, useSyncExternalStore } from "react";
import { useCoarsePointer } from "@/lib/hooks";
import {
  completeTutorial,
  getVersion,
  isFinished,
  isPending,
  markShown,
  subscribe,
} from "@/lib/tutorial";
import styles from "./TutorialPrompt.module.css";

type Props = {
  id: string;
  /** Wording for touch screens. */
  touch: ReactNode;
  /** Wording for mouse and keyboard. */
  pointer: ReactNode;
  /** Only show once this other prompt is finished. */
  after?: string;
  /** Wait before appearing, so it never competes with the first paint. */
  delay?: number;
};

/**
 * A small game-style tutorial prompt. Fixed to the bottom edge (no layout shift), never covers
 * the main content, dismissible, and shown once per visitor.
 */
export function TutorialPrompt({ id, touch, pointer, after, delay = 1200 }: Props) {
  const version = useSyncExternalStore(subscribe, getVersion, () => -1);
  const coarse = useCoarsePointer();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), delay);
    return () => window.clearTimeout(t);
  }, [delay]);

  const show = version !== -1 && ready && isPending(id) && (!after || isFinished(after));

  useEffect(() => {
    if (show) markShown(id);
  }, [show, id]);

  if (!show) return null;

  return (
    <div className={styles.prompt} role="status">
      <p className={styles.text}>{coarse ? touch : pointer}</p>
      <button
        type="button"
        className={styles.close}
        onClick={() => completeTutorial(id)}
        aria-label="Dismiss tip"
      >
        <span aria-hidden>✕</span>
      </button>
    </div>
  );
}
