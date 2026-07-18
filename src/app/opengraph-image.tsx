import { readFileSync } from "fs";
import { join } from "path";
import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const logoData = readFileSync(join(process.cwd(), "public/brand/duxos-mark.png"));
  const logoSrc = `data:image/png;base64,${logoData.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        background: "#0a0a12",
        backgroundImage:
          "radial-gradient(circle at 12% 10%, rgba(46,125,255,0.35), transparent 55%), radial-gradient(circle at 90% 90%, rgba(255,140,26,0.22), transparent 55%)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <img src={logoSrc} alt="" width={56} height={56} style={{ borderRadius: 12 }} />
        <span style={{ fontSize: 36, fontWeight: 600, color: "white" }}>{siteConfig.name}</span>
      </div>

      <div
        style={{
          display: "flex",
          marginTop: 56,
          fontSize: 56,
          fontWeight: 600,
          color: "white",
          lineHeight: 1.15,
          maxWidth: 900,
        }}
      >
        One Platform. Every Operation.
      </div>

      <div
        style={{
          display: "flex",
          marginTop: 28,
          fontSize: 26,
          color: "rgba(255,255,255,0.65)",
          maxWidth: 820,
        }}
      >
        The AI-powered business operating system for construction, fleet, manufacturing, and
        infrastructure companies.
      </div>
    </div>,
    { ...size }
  );
}
