"use client";

import { useSyncExternalStore } from "react";

/** Home project list layout: the level-select "menu" or a plain "grid". Stored per visitor. */
export type View = "menu" | "grid";

const KEY = "jols:view";
const EVENT = "jols:view";

/** Inline script for <head>: applies the stored view before first paint (no layout shift). */
export const viewBootScript = `try{if(localStorage.getItem("${KEY}")==="grid")document.documentElement.dataset.view="grid"}catch(e){}`;

export function setView(view: View) {
  if (view === "grid") document.documentElement.dataset.view = "grid";
  else delete document.documentElement.dataset.view;
  try {
    localStorage.setItem(KEY, view);
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new Event(EVENT));
}

export function useView(): View {
  return useSyncExternalStore(
    (onChange) => {
      window.addEventListener(EVENT, onChange);
      return () => window.removeEventListener(EVENT, onChange);
    },
    () => (document.documentElement.dataset.view === "grid" ? "grid" : "menu"),
    () => "menu",
  );
}
