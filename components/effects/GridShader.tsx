"use client";

import { Mesh, Program, Renderer, Triangle } from "ogl";
import { useEffect, useRef } from "react";

/**
 * The background line grid, redrawn in WebGL. Same geometry as public/media/grid.svg (a 1000×500
 * tile repeated down the page), but the lines brighten toward the cursor and drift slightly with
 * scroll. Renders on demand only (pointer, scroll, resize), and pauses while the tab is hidden
 * or the POK toy is running. Effects.tsx decides whether it loads at all.
 */

// x1, y1, x2, y2 in tile units, copied from grid.svg.
const LINES = [
  [1100, 500, -1000, 250],
  [1100, 500, -1000, -100],
  [1100, 500, -1000, -500],
  [1100, 500, -250, -500],
  [1100, 500, 300, -500],
  [1100, 500, 750, -500],
  [1750, 0, 750, 500],
  [1500, 0, 500, 500],
  [1150, 0, 150, 500],
  [700, 0, -300, 500],
  [150, 0, -850, 500],
] as const;

const vertex = /* glsl */ `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

const fragment = /* glsl */ `
precision highp float;
uniform vec2 uRes;      // drawing buffer size (device px)
uniform vec2 uMouse;    // device px, y down
uniform float uScroll;  // device px
uniform float uGlow;    // 0..1 eased cursor presence
uniform float uDpr;
uniform vec4 uLines[${LINES.length}];

float lineDist(vec2 p, vec4 l) {
  vec2 d = normalize(l.zw - l.xy);
  return abs(dot(p - l.xy, vec2(-d.y, d.x)));
}

void main() {
  vec2 frag = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float scale = uRes.x / 1000.0;
  float tileH = 500.0 * scale;
  vec2 p = vec2(frag.x, mod(frag.y + uScroll, tileH)) / scale;

  float near = uGlow * (1.0 - smoothstep(0.0, 280.0, length(frag - uMouse) / uDpr));
  float line = 0.0;
  float halo = 0.0;
  for (int i = 0; i < ${LINES.length}; i++) {
    float d = lineDist(p, uLines[i]) * scale / uDpr; // css px
    line = max(line, 1.0 - smoothstep(0.0, 1.0, d));
    halo = max(halo, (1.0 - smoothstep(0.0, 7.0, d)) * 0.35);
  }

  vec3 signal = vec3(0.290, 0.871, 0.502);
  vec3 col = mix(vec3(1.0), signal, clamp(near * 1.6, 0.0, 1.0));
  float alpha = line * 0.05 + max(line, halo) * near * 0.5;
  gl_FragColor = vec4(col * alpha, alpha);
}
`;

export default function GridShader() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    // A fresh canvas per mount: a canvas whose context was released can't be drawn into again
    // (React mounts effects twice in development, and the layer can remount).
    const canvas = document.createElement("canvas");
    canvas.style.cssText = "display:block;width:100%;height:100%";
    host.appendChild(canvas);
    const teardown = () => {
      document.documentElement.classList.remove("has-shader");
      canvas.remove();
    };

    let renderer: Renderer;
    try {
      renderer = new Renderer({
        canvas,
        dpr: Math.min(window.devicePixelRatio, 2),
        alpha: true,
        premultipliedAlpha: true,
        antialias: false,
        depth: false,
        powerPreference: "low-power",
      });
    } catch {
      teardown();
      return; // no WebGL: the static SVG grid stays
    }
    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);

    const dpr = renderer.dpr;
    const uniforms = {
      uRes: { value: [1, 1] },
      uMouse: { value: [-9999, -9999] },
      uScroll: { value: 0 },
      uGlow: { value: 0 },
      uDpr: { value: dpr },
      uLines: { value: LINES.map((l) => [...l]) },
    };
    const program = new Program(gl, { vertex, fragment, uniforms, transparent: true });
    if (gl.isContextLost() || !gl.getProgramParameter(program.program, gl.LINK_STATUS)) {
      teardown();
      return; // shader didn't compile: keep the static grid rather than throw every frame
    }
    const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });

    let glowTarget = 0;
    let frame = 0;
    let paused = false;
    let lost = false;

    const render = () => {
      frame = 0;
      if (paused || lost || document.hidden) return;
      const g = uniforms.uGlow.value;
      uniforms.uGlow.value = g + (glowTarget - g) * 0.2;
      uniforms.uScroll.value = window.scrollY * 0.85 * dpr;
      renderer.render({ scene: mesh });
      // Keep easing the cursor glow until it settles, then stop drawing.
      if (Math.abs(glowTarget - uniforms.uGlow.value) > 0.01) request();
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };

    const resize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      uniforms.uRes.value = [gl.drawingBufferWidth, gl.drawingBufferHeight];
      request();
    };
    const onPointer = (e: PointerEvent) => {
      uniforms.uMouse.value = [e.clientX * dpr, e.clientY * dpr];
      glowTarget = 1;
      request();
    };
    const onLeave = () => {
      glowTarget = 0;
      request();
    };
    const onToy = (e: Event) => {
      paused = (e as CustomEvent<{ running: boolean }>).detail.running;
      canvas.style.visibility = paused ? "hidden" : "";
      if (paused) document.documentElement.classList.remove("has-shader");
      else {
        document.documentElement.classList.add("has-shader");
        request();
      }
    };

    // If the GPU drops the context, fall back to the static grid instead of erroring.
    const onLost = (e: Event) => {
      e.preventDefault();
      lost = true;
      document.documentElement.classList.remove("has-shader");
    };
    canvas.addEventListener("webglcontextlost", onLost);

    resize();
    document.documentElement.classList.add("has-shader");
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", request);
    window.addEventListener("jols:toy", onToy);

    return () => {
      cancelAnimationFrame(frame);
      canvas.removeEventListener("webglcontextlost", onLost);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", request);
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", request);
      window.removeEventListener("jols:toy", onToy);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      teardown();
    };
  }, []);

  return <div ref={hostRef} aria-hidden className="pointer-events-none fixed inset-0 -z-10" />;
}
