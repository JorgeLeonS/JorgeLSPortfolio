import localFont from "next/font/local";
import { Atkinson_Hyperlegible_Next, JetBrains_Mono } from "next/font/google";

/** Display: Terminal Grotesque by Raphaël Bastide (Velvetyne), SIL OFL 1.1. See app/fonts/. */
export const terminalGrotesque = localFont({
  src: "../app/fonts/terminal-grotesque.woff2",
  weight: "400",
  style: "normal",
  display: "swap",
  variable: "--font-terminal",
  fallback: ["Courier New", "monospace"],
});

/** UI, labels, HUD, bullets. */
export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-jetbrains",
});

/**
 * Long-form paragraphs only (design brief, Option B). `optional` + preload: Chrome waits briefly for
 * it, and if it's late the size-matched fallback stays for that page, so paragraphs never re-flow.
 */
export const atkinson = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "optional",
  variable: "--font-atkinson",
  // next/font has no metrics for this family; styles/globals.css defines a size-matched fallback.
  adjustFontFallback: false,
  fallback: ["Atkinson Fallback", "Arial", "sans-serif"],
});

export const fontVariables = [terminalGrotesque, jetbrainsMono, atkinson]
  .map((f) => f.variable)
  .join(" ");
