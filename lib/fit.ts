/** Fill a 16:9 frame edge to edge, unless the image is far from 16:9 (then show it whole). */
export function fitFor(media: { width: number; height: number }): "cover" | "contain" {
  return Math.abs(media.width / media.height - 16 / 9) > 0.3 ? "contain" : "cover";
}
