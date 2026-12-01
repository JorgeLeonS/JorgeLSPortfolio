import Image from "next/image";
import type { Media } from "@/content/types";
import { VideoLoop } from "./VideoLoop";

/** Renders an image or a looping clip with its intrinsic aspect ratio (no layout shift). */
export function MediaView({
  media,
  sizes,
  className = "",
  frame = false,
}: {
  media: Media;
  sizes: string;
  className?: string;
  /** Show images whole inside a fixed 16:9 frame (keeps galleries from jumping in height). */
  frame?: boolean;
}) {
  if (media.kind === "loop") {
    return (
      <div className={className}>
        <VideoLoop media={media} sizes={sizes} />
      </div>
    );
  }
  if (frame) {
    return (
      <div className={`relative aspect-video bg-panel ${className}`}>
        <Image src={media.src} alt={media.alt} fill sizes={sizes} className="object-contain" />
      </div>
    );
  }
  return (
    <Image
      src={media.src}
      alt={media.alt}
      width={media.width}
      height={media.height}
      sizes={sizes}
      className={`h-auto w-full bg-panel ${className}`}
    />
  );
}
