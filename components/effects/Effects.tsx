"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useMediaQuery, useReducedMotion } from "@/lib/hooks";

const MotionLayer = dynamic(() => import("./MotionLayer"), { ssr: false });
const GridShader = dynamic(() => import("./GridShader"), { ssr: false });

/** True on devices that can afford the shader: not low-power, not data-saving. */
function capableDevice(): boolean {
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean };
    deviceMemory?: number;
  };
  if (nav.connection?.saveData) return false;
  if ((nav.hardwareConcurrency ?? 4) < 4) return false;
  if (nav.deviceMemory !== undefined && nav.deviceMemory < 4) return false;
  return true;
}

/**
 * Loads the heavy, optional layers only after the page is idle: GSAP + Lenis motion, and the WebGL
 * grid. Nothing here is needed to read the site; with reduced motion none of it loads.
 */
export function Effects() {
  const [idle, setIdle] = useState(false);
  const [capable, setCapable] = useState(false);
  const reduced = useReducedMotion();
  const finePointer = useMediaQuery("(pointer: fine)");

  useEffect(() => {
    const done = () => {
      setCapable(capableDevice());
      setIdle(true);
    };
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(done, { timeout: 2500 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(done, 1200);
    return () => clearTimeout(t);
  }, []);

  if (!idle || reduced) return null;
  return (
    <>
      <MotionLayer />
      {finePointer && capable && <GridShader />}
    </>
  );
}
