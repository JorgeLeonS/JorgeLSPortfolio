import Image from "next/image";
import type { HeroMedia } from "@/content/types";
import { VideoFacade } from "@/components/media/VideoFacade";
import { VideoLoop } from "@/components/media/VideoLoop";
import { fitFor } from "@/lib/fit";

const SIZES = "(min-width: 64rem) calc(100vw - 21rem - 12rem), 100vw";

/** The project's hero, in the selected-item frame (signal border, cut corner). */
export function ProjectHero({ media }: { media: HeroMedia }) {
  let inner;
  if (media.kind === "youtube" || media.kind === "embed") {
    inner = <VideoFacade media={media} sizes={SIZES} preload />;
  } else if (media.kind === "loop") {
    inner = <VideoLoop media={media} sizes={SIZES} />;
  } else {
    inner = (
      <div className="relative aspect-video">
        <Image
          src={media.src}
          alt={media.alt}
          fill
          sizes={SIZES}
          preload
          fetchPriority="high"
          style={{ objectFit: fitFor(media) }}
        />
      </div>
    );
  }
  return (
    <div className="chamfer bg-signal p-px [--c:var(--chamfer)]">
      <div className="chamfer bg-panel [--c:calc(var(--chamfer)-0.586px)]">{inner}</div>
    </div>
  );
}
