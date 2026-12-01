import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";

/** Shared Open Graph / Twitter card renderer (build time only). */
export const OG_SIZE = { width: 1200, height: 630 };

/** Local key art lives at public/media/<slug>/key-art.<ext>; remote art is fetched. */
async function keyArtUri(slug: string, src: string) {
  const ext = path.extname(src).slice(1) || "png";
  const input = src.startsWith("http")
    ? Buffer.from(await (await fetch(src)).arrayBuffer())
    : await readFile(path.join(process.cwd(), "public/media", slug, `key-art.${ext}`));
  const meta = await sharp(input).metadata();
  const square = Math.abs((meta.width ?? 16) / (meta.height ?? 9) - 16 / 9) > 0.3;
  const jpg = await sharp(input)
    .resize(960, 540, { fit: square ? "contain" : "cover", background: "#0d1210" })
    .jpeg({ quality: 80 })
    .toBuffer();
  return `data:image/jpeg;base64,${jpg.toString("base64")}`;
}

export async function renderOgImage({
  title,
  subtitle,
  keyArt,
}: {
  title: string;
  subtitle: string;
  keyArt?: { slug: string; src: string };
}) {
  const [font, grid, art] = await Promise.all([
    readFile(path.join(process.cwd(), "app/fonts/terminal-grotesque.otf")),
    readFile(path.join(process.cwd(), "public/media/grid.svg")).then(
      (svg) => `data:image/svg+xml;base64,${svg.toString("base64")}`,
    ),
    keyArt ? keyArtUri(keyArt.slug, keyArt.src) : Promise.resolve(null),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: "#080a09",
        fontFamily: "Terminal Grotesque",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img> */}
      <img
        src={grid}
        width={1200}
        height={630}
        alt=""
        style={{ position: "absolute", top: 0, left: 0 }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px 72px",
          width: art ? 640 : 1200,
          height: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 34,
            color: "#dcfce7",
            textShadow: "0 0 14px rgba(74,222,128,0.6)",
          }}
        >
          JORGE LS
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: art ? 96 : 132,
              lineHeight: 0.9,
              color: "#dcfce7",
              textShadow: "0 0 24px rgba(74,222,128,0.35)",
            }}
          >
            {title}
          </div>
          <div style={{ display: "flex", marginTop: 26, fontSize: 36, color: "#4ade80" }}>
            {subtitle}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#8b958f" }}>jols.dev</div>
      </div>
      {art && (
        <div
          style={{
            display: "flex",
            position: "absolute",
            right: 64,
            top: 150,
            width: 484,
            height: 276,
            padding: 2,
            background: "#4ade80",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img> */}
          <img src={art} width={480} height={272} alt="" style={{ objectFit: "cover" }} />
        </div>
      )}
    </div>,
    {
      ...OG_SIZE,
      fonts: [{ name: "Terminal Grotesque", data: font, weight: 400, style: "normal" }],
    },
  );
}
