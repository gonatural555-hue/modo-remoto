import { ImageResponse } from "next/og";
import { modeRemoteConfig, MODE_REMOTE_SEO } from "@/data/modeRemoteContent";

export const runtime = "edge";
export const alt = MODE_REMOTE_SEO.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#F7F3EC",
          color: "#11110F",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              background: "#79C7E8",
            }}
          />
          <span style={{ fontSize: 22, letterSpacing: 4, textTransform: "uppercase" }}>
            Curso online
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 900 }}>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 0.95, letterSpacing: -3 }}>
            Modo Remoto
          </div>
          <div style={{ fontSize: 34, lineHeight: 1.25, color: "#11110FCC" }}>
            Aprendé a trabajar online y viví viajando
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              fontSize: 28,
              padding: "14px 28px",
              borderRadius: 999,
              background: "#11110F",
              color: "#F7F3EC",
            }}
          >
            Desde {modeRemoteConfig.currency} {modeRemoteConfig.currentPrice.toFixed(2)}
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <div style={{ width: 72, height: 10, borderRadius: 999, background: "#FF7648" }} />
            <div style={{ width: 72, height: 10, borderRadius: 999, background: "#356B55" }} />
            <div style={{ width: 72, height: 10, borderRadius: 999, background: "#79C7E8" }} />
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
