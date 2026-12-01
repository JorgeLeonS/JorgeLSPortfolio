import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Pin the workspace root (a stray lockfile higher up the tree confuses root detection).
  turbopack: { root: process.cwd() },
  // Inline the (small) CSS into the HTML: one less render-blocking round trip before the hero.
  experimental: { inlineCss: true },
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      // POK store art, served from Steam's CDN until local key art is added.
      {
        protocol: "https",
        hostname: "shared.akamai.steamstatic.com",
        pathname: "/store_item_assets/steam/apps/4513280/**",
      },
    ],
  },
  async redirects() {
    return [
      // Old query-string URLs from the previous single-page version of the site.
      {
        source: "/",
        has: [{ type: "query", key: "section", value: "about" }],
        destination: "/me",
        permanent: true,
      },
      {
        source: "/",
        has: [{ type: "query", key: "project", value: "(?<slug>[a-z0-9-]+)" }],
        destination: "/projects/:slug",
        permanent: true,
      },
      { source: "/CV.pdf", destination: "/cv/Jorge-Leon-Salas-CV.pdf", permanent: true },
    ];
  },
  async headers() {
    // Pre-compressed Unity Web build files (Publishing Settings > Compression Format). The browser
    // decompresses them natively because of the Content-Encoding header.
    const unity = (ext: string, type: string, encoding: "br" | "gzip") => ({
      source: `/unity/:file(.*\\.${ext})`,
      headers: [
        { key: "Content-Encoding", value: encoding },
        { key: "Content-Type", value: type },
        { key: "Cache-Control", value: "public, max-age=604800" },
      ],
    });
    return [
      unity("wasm\\.br", "application/wasm", "br"),
      unity("js\\.br", "application/javascript", "br"),
      unity("data\\.br", "application/octet-stream", "br"),
      unity("wasm\\.gz", "application/wasm", "gzip"),
      unity("js\\.gz", "application/javascript", "gzip"),
      unity("data\\.gz", "application/octet-stream", "gzip"),
      {
        source: "/media/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" },
        ],
      },
    ];
  },
};

export default nextConfig;
