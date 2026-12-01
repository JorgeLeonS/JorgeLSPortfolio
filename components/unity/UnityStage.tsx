"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Unity, useUnityContext, type UnityConfig } from "react-unity-webgl";
import styles from "./PokToy.module.css";

const BAR = 24;

/**
 * Loads and runs the Unity build. Mounted only after the visitor presses Play.
 * Unity -> React events (from a .jslib calling dispatchReactUnityEvent): ToyScore(n), ToyShot(power).
 * React -> Unity messages on `bridgeObject`: Restart(), Pause(), Resume().
 */
export default function UnityStage({
  config,
  bridgeObject,
  downloadMB,
}: {
  config: UnityConfig;
  bridgeObject: string;
  downloadMB: number | null;
}) {
  const {
    unityProvider,
    isLoaded,
    loadingProgression,
    initialisationError,
    sendMessage,
    addEventListener,
    removeEventListener,
    requestFullscreen,
  } = useUnityContext(config);

  const [score, setScore] = useState(0);
  const [shots, setShots] = useState(0);
  const [paused, setPaused] = useState(false);
  const userPaused = useRef(false);

  // Tell the background shader to stand down while the toy runs.
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("jols:toy", { detail: { running: true } }));
    return () => {
      window.dispatchEvent(new CustomEvent("jols:toy", { detail: { running: false } }));
    };
  }, []);

  // Unity -> React.
  useEffect(() => {
    const onScore = (value: unknown) => setScore(Number(value) || 0);
    const onShot = () => setShots((n) => n + 1);
    addEventListener("ToyScore", onScore);
    addEventListener("ToyShot", onShot);
    return () => {
      removeEventListener("ToyScore", onScore);
      removeEventListener("ToyShot", onShot);
    };
  }, [addEventListener, removeEventListener]);

  const setPausedState = useCallback(
    (next: boolean) => {
      if (!isLoaded) return;
      sendMessage(bridgeObject, next ? "Pause" : "Resume");
      setPaused(next);
    },
    [isLoaded, sendMessage, bridgeObject],
  );

  // Pause while the tab is hidden; resume only if the visitor hadn't paused it themselves.
  useEffect(() => {
    const onVis = () => {
      if (document.hidden) setPausedState(true);
      else if (!userPaused.current) setPausedState(false);
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [setPausedState]);

  const restart = () => {
    sendMessage(bridgeObject, "Restart");
    setScore(0);
    setShots(0);
    userPaused.current = false;
    setPaused(false);
  };

  const togglePause = () => {
    userPaused.current = !paused;
    setPausedState(!paused);
  };

  const pct = Math.round(loadingProgression * 100);
  const filled = Math.round(loadingProgression * BAR);

  return (
    <div className={styles.stage}>
      <div className={styles.frame}>
        <Unity
          unityProvider={unityProvider}
          className={styles.canvas}
          style={{ visibility: isLoaded ? "visible" : "hidden" }}
          tabIndex={0}
          devicePixelRatio={Math.min(window.devicePixelRatio, 2)}
        />
        {!isLoaded && (
          <div className={styles.loader} role="status" aria-live="polite">
            {initialisationError ? (
              <p className={styles.log}>
                {"> "}The toy couldn’t start: {initialisationError.message}. Try reloading the page.
              </p>
            ) : (
              <>
                <p className={styles.log}>{"> "}fetching pok-toy build</p>
                {downloadMB && (
                  <p className={styles.log}>
                    {"> "}
                    {(loadingProgression * downloadMB).toFixed(1)} / {downloadMB.toFixed(1)} MB
                  </p>
                )}
                {loadingProgression >= 0.9 && (
                  <p className={styles.log}>{"> "}booting Unity runtime</p>
                )}
                <p
                  className={styles.bar}
                  role="progressbar"
                  aria-label="Loading the POK toy"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={pct}
                >
                  <span aria-hidden>
                    [<span className={styles.barFill}>{"█".repeat(filled)}</span>
                    {"░".repeat(BAR - filled)}]
                  </span>{" "}
                  {pct}%
                </p>
              </>
            )}
          </div>
        )}
      </div>

      <div className={styles.hud}>
        <dl className={styles.stats}>
          <div>
            <dt>Score</dt>
            <dd>{score}</dd>
          </div>
          <div>
            <dt>Shots</dt>
            <dd>{shots}</dd>
          </div>
        </dl>
        <div className={styles.actions}>
          <button
            type="button"
            className="prompt prompt--plain"
            onClick={restart}
            disabled={!isLoaded}
          >
            Restart
          </button>
          <button
            type="button"
            className="prompt prompt--plain"
            onClick={togglePause}
            disabled={!isLoaded}
            aria-pressed={paused}
          >
            {paused ? "Resume" : "Pause"}
          </button>
          <button
            type="button"
            className="prompt prompt--plain"
            onClick={() => requestFullscreen(true)}
            disabled={!isLoaded}
          >
            Fullscreen
          </button>
        </div>
      </div>
    </div>
  );
}
