"use client";

import { useGSAP } from "@gsap/react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { loadGsap, SCRAMBLE_CHARS, token } from "@/lib/motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/**
 * Site-wide motion, loaded after first paint and never with reduced motion:
 * - Lenis smooth scroll on the GSAP ticker (fine pointers only, never touch);
 * - section headings below the fold decode (ScrambleText) when they scroll into view;
 * - "what I built" lines print in one after another (SplitText), like a terminal log.
 * Content above the fold is never touched, so there's no flash after hydration.
 */
export default function MotionLayer() {
  const pathname = usePathname();

  // Smooth scroll, once.
  useGSAP(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;
    void loadGsap().then(() => {
      lenis = new Lenis({ lerp: 0.16, wheelMultiplier: 1 });
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      window.__lenis = lenis;
    });
    return () => {
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      window.__lenis = undefined;
    };
  }, []);

  // Per page: decode headings and print "built" lines as they enter the viewport.
  useGSAP(
    () => {
      window.__lenis?.scrollTo(0, { immediate: true });
      let cancelled = false;
      const cleanups: (() => void)[] = [];

      void loadGsap().then(() => {
        if (cancelled) return;
        const fold = window.innerHeight * 0.92;

        document.querySelectorAll<HTMLElement>("main [data-decode]").forEach((el) => {
          if (el.getBoundingClientRect().top < fold) return;
          const text = el.textContent ?? "";
          const st = ScrollTrigger.create({
            trigger: el,
            start: "top 88%",
            once: true,
            onEnter: () =>
              gsap.to(el, {
                duration: token("--dur-4"),
                ease: "none",
                scrambleText: { text, chars: SCRAMBLE_CHARS, speed: 1, revealDelay: 0.08 },
              }),
          });
          cleanups.push(() => st.kill());
        });

        document.querySelectorAll<HTMLElement>("main [data-print]").forEach((el) => {
          if (el.getBoundingClientRect().top < fold) return;
          // Lists print item by item; prose prints visual line by line.
          const isList = el.tagName === "UL" || el.tagName === "OL";
          const split = isList
            ? null
            : SplitText.create(el, { type: "lines", linesClass: "print-line", aria: "none" });
          // Copy: split.revert() empties split.lines.
          const lines = [...(split ? split.lines : el.children)] as HTMLElement[];
          if (!lines.length) {
            split?.revert();
            return;
          }
          gsap.set(lines, { autoAlpha: 0 });
          const each = Math.min(0.09, 0.5 / Math.max(lines.length, 1));
          const st = ScrollTrigger.create({
            trigger: el,
            start: "top 90%",
            once: true,
            onEnter: () =>
              gsap.to(lines, { autoAlpha: 1, duration: 0.01, stagger: each, ease: "none" }),
          });
          cleanups.push(() => {
            st.kill();
            gsap.set(lines, { clearProps: "opacity,visibility" });
            split?.revert();
          });
        });

        ScrollTrigger.refresh();
      });

      return () => {
        cancelled = true;
        cleanups.forEach((fn) => fn());
      };
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
