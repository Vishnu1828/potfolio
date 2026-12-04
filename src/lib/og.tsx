import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const ogSize = { width: 1200, height: 630 };

/** Shared Open Graph card: dark, editorial, one violet light. */
export function renderOgImage({ eyebrow, title }: { eyebrow: string; title: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#172A3F",
          backgroundImage:
            "linear-gradient(160deg, #172A3F 0%, #0F1E2E 100%)",
          color: "#FAFAF9",
          borderBottom: "14px solid #FF6123",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 800, color: "#FF6123" }}>{site.wordmark}</div>
          <div style={{ display: "flex", fontSize: 20, letterSpacing: 4, color: "#FF6123" }}>
            {eyebrow.toUpperCase()}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 600, lineHeight: 1.05, letterSpacing: -2.5, maxWidth: 980 }}>
            {title}
          </div>
          <div style={{ display: "flex", marginTop: 32, fontSize: 28, color: "#B7C4D1" }}>
            {site.name} · {site.title}
          </div>
        </div>
      </div>
    ),
    ogSize,
  );
}
