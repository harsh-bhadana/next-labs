import { ImageResponse } from "next/og";

export const alt = "Next-Labs Dynamic OG Image Preview";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "linear-gradient(135deg, #09090b 0%, #18181b 55%, #1e1b4b 100%)",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "24px",
            color: "#818cf8",
            fontWeight: 700,
          }}
        >
          <span>Next-Labs</span>
          <span style={{ color: "#52525b" }}>/</span>
          <span>DevX &amp; Tooling Lab</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "64px", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05 }}>
            Dynamic OpenGraph Images
          </div>
          <div style={{ fontSize: "28px", color: "#a1a1aa" }}>
            Generated on demand via next/og ImageResponse &amp; App Router metadata routes
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "20px",
            color: "#71717a",
          }}
        >
          <span>Next.js 16.5 · React 19.3</span>
          <span>1200 × 630 PNG</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
