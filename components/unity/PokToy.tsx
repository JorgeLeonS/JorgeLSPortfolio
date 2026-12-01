"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import { pokToy } from "@/content/toy";
import styles from "./PokToy.module.css";

// react-unity-webgl and the build itself load only after the visitor presses Play.
const UnityStage = dynamic(() => import("./UnityStage"), { ssr: false });

type Support = "ok" | "phone" | "unsupported";

function detectSupport(): Support {
  const gl = document.createElement("canvas").getContext("webgl2");
  if (!gl) return "unsupported";
  const nav = navigator as Navigator & { deviceMemory?: number };
  if ((nav.deviceMemory ?? 4) < 2) return "unsupported";
  const phone =
    window.matchMedia("(pointer: coarse)").matches && Math.min(screen.width, screen.height) < 768;
  return phone ? "phone" : "ok";
}

const ext = { br: ".br", gzip: ".gz", none: "" }[pokToy.compression];

/** The signature element: a playable POK arena behind a game-menu Play prompt. */
export function PokToy() {
  const [state, setState] = useState<"idle" | "phone" | "unsupported" | "playing">("idle");

  const play = (force = false) => {
    const support = detectSupport();
    if (support === "unsupported") return setState("unsupported");
    if (support === "phone" && !force) return setState("phone");
    setState("playing");
  };

  if (state === "playing") {
    return (
      <UnityStage
        config={{
          loaderUrl: `${pokToy.buildUrl}/${pokToy.buildName}.loader.js`,
          dataUrl: `${pokToy.buildUrl}/${pokToy.buildName}.data${ext}`,
          frameworkUrl: `${pokToy.buildUrl}/${pokToy.buildName}.framework.js${ext}`,
          codeUrl: `${pokToy.buildUrl}/${pokToy.buildName}.wasm${ext}`,
          companyName: pokToy.companyName,
          productName: pokToy.productName,
          productVersion: pokToy.productVersion,
        }}
        bridgeObject={pokToy.bridgeObject}
        downloadMB={pokToy.downloadMB}
      />
    );
  }

  const size = pokToy.downloadMB ? `About ${Math.round(pokToy.downloadMB)} MB download.` : null;

  return (
    <div className={styles.frame}>
      <Image
        src={pokToy.poster.src}
        alt={pokToy.poster.alt}
        fill
        sizes="(min-width: 64rem) 70vw, 100vw"
        className={styles.poster}
      />
      <div className={styles.overlay}>
        {state === "idle" && (
          <>
            <button type="button" className="prompt" onClick={() => play()}>
              <kbd aria-hidden>▶</kbd>
              Play the POK toy
            </button>
            {size && <p className={styles.note}>{size} Runs in your browser.</p>}
          </>
        )}
        {state === "phone" && (
          <>
            <p className={styles.note}>
              The toy is built for desktop: mouse or keyboard, and a bigger download than a phone
              should take on by surprise.
            </p>
            <button type="button" className="prompt" onClick={() => play(true)}>
              <kbd aria-hidden>▶</kbd>
              Try it anyway
            </button>
          </>
        )}
        {state === "unsupported" && (
          <p className={styles.note}>
            This browser can’t run the toy (it needs WebGL 2). Play on desktop to take a shot.
          </p>
        )}
      </div>
    </div>
  );
}
