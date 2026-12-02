import { site } from "@/content/site";
import { OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = `${site.name}, Unity developer and game director`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function TwitterImage() {
  return renderOgImage({ title: site.name, subtitle: "Unity developer & game director" });
}
