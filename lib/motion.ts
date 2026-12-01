/**
 * Client-only motion helpers. GSAP is loaded lazily (never in the first-paint bundle) and reads
 * its timing from the CSS tokens in styles/tokens.css, so there is one source of truth.
 */
import type { gsap as GSAP } from "gsap";

let loading: Promise<typeof GSAP> | null = null;

/** Loads GSAP + plugins once and registers the "snap" ease from --ease-snap. */
export function loadGsap(): Promise<typeof GSAP> {
  loading ??= Promise.all([
    import("gsap"),
    import("gsap/ScrambleTextPlugin"),
    import("gsap/SplitText"),
    import("gsap/ScrollTrigger"),
    import("gsap/CustomEase"),
  ]).then(
    ([{ gsap }, { ScrambleTextPlugin }, { SplitText }, { ScrollTrigger }, { CustomEase }]) => {
      gsap.registerPlugin(ScrambleTextPlugin, SplitText, ScrollTrigger, CustomEase);
      const [x1, y1, x2, y2] = cssEase("--ease-snap");
      CustomEase.create("snap", `M0,0 C${x1},${y1} ${x2},${y2} 1,1`);
      gsap.defaults({ ease: "snap", duration: token("--dur-3") });
      return gsap;
    },
  );
  return loading;
}

/** A duration token in seconds, e.g. token("--dur-2") -> 0.16. */
export function token(name: "--dur-1" | "--dur-2" | "--dur-3" | "--dur-4"): number {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return raw.endsWith("ms") ? parseFloat(raw) / 1000 : parseFloat(raw);
}

function cssEase(name: string): [number, number, number, number] {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name);
  const nums = raw.match(/-?[\d.]+/g)?.map(Number) ?? [];
  return nums.length === 4 ? (nums as [number, number, number, number]) : [0.22, 1, 0.36, 1];
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export const SCRAMBLE_CHARS = "01<>/#_[]";

/** Decodes `el` into `text` like a terminal. No-op with reduced motion. */
export async function scramble(el: HTMLElement | null, text: string, duration = token("--dur-3")) {
  if (!el || prefersReducedMotion()) return;
  const gsap = await loadGsap();
  gsap.killTweensOf(el);
  gsap.to(el, {
    duration,
    ease: "none",
    scrambleText: { text, chars: SCRAMBLE_CHARS, speed: 1, revealDelay: duration * 0.25 },
  });
}
