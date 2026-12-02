"use client";

import Image from "next/image";
import { useState } from "react";
import type { MediaVideo } from "@/content/types";

/** A poster with a Play prompt. The third-party player only loads after the click. */
export function VideoFacade({
  media,
  sizes,
  preload = false,
}: {
  media: MediaVideo;
  sizes: string;
  preload?: boolean;
}) {
  const [on, setOn] = useState(false);
  const src =
    media.kind === "youtube"
      ? `https://www.youtube-nocookie.com/embed/${media.id}?autoplay=1&rel=0`
      : media.src;

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-panel">
      {on ? (
        <iframe
          src={src}
          title={media.title}
          className="absolute inset-0 size-full"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setOn(true)}
          className="group absolute inset-0 block size-full cursor-pointer text-left"
        >
          <Image
            src={media.poster.src}
            alt={media.poster.alt}
            fill
            sizes={sizes}
            preload={preload}
            fetchPriority={preload ? "high" : undefined}
            className="object-cover"
          />
          <span className="prompt absolute bottom-4 left-4 group-hover:border-signal group-focus-visible:border-signal">
            <kbd aria-hidden>▶</kbd>
            Play video
            <span className="sr-only">: {media.title}</span>
          </span>
        </button>
      )}
    </div>
  );
}
