"use client";

import type { MouseEvent, ReactNode } from "react";
import { cv } from "@/content/cv";

export const CV_EVENT = "jols:cv";

/**
 * Opens the CV viewer. It's a real link to the PDF, so it still works without JS and with
 * cmd/ctrl/middle-click (new tab); a plain click opens the modal instead of downloading.
 */
export function CvLink({ className, children }: { className?: string; children: ReactNode }) {
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    window.dispatchEvent(new Event(CV_EVENT));
  };
  return (
    <a href={cv.pdf} className={className} onClick={onClick} aria-haspopup="dialog">
      {children}
    </a>
  );
}
