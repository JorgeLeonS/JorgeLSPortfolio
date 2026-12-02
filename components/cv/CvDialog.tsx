"use client";

import Image from "next/image";
import { type MouseEvent, useEffect, useRef, useState } from "react";
import { cv } from "@/content/cv";
import { site } from "@/content/site";
import { CV_EVENT } from "./CvLink";
import styles from "./CvDialog.module.css";

type Mode = "pdf" | "image";

/** Native PDF view where the browser has one and there's room; otherwise the rendered page. */
function pickMode(): Mode {
  const nav = navigator as Navigator & { pdfViewerEnabled?: boolean };
  const wide = window.matchMedia("(min-width: 48rem)").matches;
  return wide && nav.pdfViewerEnabled !== false ? "pdf" : "image";
}

/**
 * The CV viewer: one native <dialog> for the whole site (mounted in the root layout), opened by
 * any <CvLink>. Esc, the Close button or a click on the backdrop closes it, and focus returns
 * to the link that opened it. Nothing is fetched until it opens.
 */
export function CvDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [mode, setMode] = useState<Mode | null>(null);

  useEffect(() => {
    const open = () => setMode(pickMode());
    window.addEventListener(CV_EVENT, open);
    return () => window.removeEventListener(CV_EVENT, open);
  }, []);

  // Show/close the dialog and lock page scroll (including Lenis) while it's open.
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !mode || dialog.open) return;
    dialog.showModal();
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    window.__lenis?.stop();
    return () => {
      root.style.overflow = prevOverflow;
      window.__lenis?.start();
    };
  }, [mode]);

  const close = () => ref.current?.close();
  const onBackdrop = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) close();
  };

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby="cv-title"
      onClose={() => setMode(null)}
      onClick={onBackdrop}
      data-lenis-prevent
    >
      {mode && (
        <>
          <div className={styles.bar}>
            <h2 id="cv-title" className={styles.title}>
              CV <span className={styles.file}>{cv.fileName}</span>
            </h2>
            <div className={styles.actions}>
              <a href={cv.pdf} download={cv.fileName} className="prompt">
                <kbd aria-hidden>↓</kbd>
                Download PDF
              </a>
              <button type="button" className="prompt prompt--plain" onClick={close}>
                <kbd aria-hidden className={styles.escKey}>
                  Esc
                </kbd>
                Close
              </button>
            </div>
          </div>
          <div className={styles.body}>
            {mode === "pdf" ? (
              <iframe
                src={`${cv.pdf}#view=FitH&toolbar=0&navpanes=0`}
                title={`${site.name}, CV (PDF)`}
                className={styles.pdf}
              />
            ) : (
              <Image
                src={cv.preview.src}
                width={cv.preview.width}
                height={cv.preview.height}
                alt={`${site.name}, CV. Download the PDF for selectable text and links.`}
                sizes="(min-width: 48rem) 60rem, 100vw"
                className={styles.page}
              />
            )}
          </div>
        </>
      )}
    </dialog>
  );
}
