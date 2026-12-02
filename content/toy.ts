import { pok } from "./projects/pok";

/**
 * The POK toy: a small Unity Web build embedded on the home page and on /projects/pok.
 * Off until the build is in public/unity/pok-toy/. See docs/pok-toy.md for the Unity side.
 */
export const pokToy = {
  enabled: false,
  /** Folder Unity exported into (the "Build" folder). */
  buildUrl: "/unity/pok-toy/Build",
  /** File prefix Unity used, e.g. "pok-toy" for pok-toy.loader.js. */
  buildName: "pok-toy",
  /** Must match Player Settings > Publishing Settings > Compression Format. */
  compression: "br" as "br" | "gzip" | "none",
  /** Total compressed download in MB, shown before the visitor presses Play. */
  downloadMB: null as number | null,
  /** GameObject in the toy's scene that receives Restart / Pause / Resume. */
  bridgeObject: "ToyBridge",
  companyName: "Jolsom Games",
  productName: "POK toy",
  productVersion: "1.0.0",
  /** Shown before Play, and instead of the toy on devices that can't run it. */
  poster: pok.keyArt,
};
