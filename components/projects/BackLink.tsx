"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useCoarsePointer } from "@/lib/hooks";

/** "Back to projects", also bound to Esc like backing out of a game menu. */
export function BackLink() {
  const router = useRouter();
  const coarse = useCoarsePointer();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      const t = e.target as HTMLElement | null;
      if (t?.closest("input, textarea, select, [contenteditable], iframe, dialog")) return;
      router.push("/");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);

  return (
    <Link href="/" className="prompt">
      <kbd aria-hidden>{coarse ? "◂" : "Esc"}</kbd>
      Back to projects
    </Link>
  );
}
