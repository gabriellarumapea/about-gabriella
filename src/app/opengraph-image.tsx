import { ImageResponse } from "next/og";
import { profile } from "@/data/content";

export const alt = "Gabriella’s Desktop — Portfolio of Gabriella Natalya Rumapea";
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
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(circle at 18% 18%, #ffd6a5 0%, transparent 55%), radial-gradient(circle at 85% 22%, #a0d2eb 0%, transparent 55%), radial-gradient(circle at 75% 88%, #bcd4b8 0%, transparent 60%), linear-gradient(150deg, #efe8dc, #d9e0db)",
          fontFamily: "system-ui, -apple-system, sans-serif",
          padding: 48,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            borderRadius: 28,
            background: "rgba(252, 251, 248, 0.92)",
            border: "1px solid rgba(52, 50, 47, 0.14)",
            boxShadow: "0 30px 80px rgba(0, 0, 0, 0.18)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: 54,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 24px",
              borderBottom: "1px solid rgba(52, 50, 47, 0.1)",
              background: "rgba(245, 241, 234, 0.85)",
            }}
          >
            <div style={{ display: "flex", gap: 10 }}>
              <div style={{ width: 16, height: 16, borderRadius: 99, background: "#FF5F57" }} />
              <div style={{ width: 16, height: 16, borderRadius: 99, background: "#FEBC2E" }} />
              <div style={{ width: 16, height: 16, borderRadius: 99, background: "#28C840" }} />
            </div>
            <div style={{ fontSize: 18, fontWeight: 600, color: "#34322F" }}>Gabriella’s Desktop</div>
            <div style={{ width: 64 }} />
          </div>

          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "48px 64px",
              gap: 18,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontSize: 18,
                fontWeight: 600,
                color: "#0284C7",
                textTransform: "uppercase",
                letterSpacing: 1.8,
              }}
            >
              Informatics Graduate · ITERA
            </div>
            <div style={{ fontSize: 56, fontWeight: 700, color: "#242220", lineHeight: 1.1 }}>{profile.name}</div>
            <div style={{ fontSize: 26, color: "#686159", lineHeight: 1.35, maxWidth: 860 }}>{profile.headline}</div>
            <div style={{ display: "flex", gap: 12, marginTop: 14 }}>
              {["AI & RAG", "Machine Learning", "Python & SQL", "Software Dev"].map((tag) => (
                <div
                  key={tag}
                  style={{
                    padding: "8px 18px",
                    borderRadius: 99,
                    background: "#F5F1EA",
                    border: "1px solid rgba(52,50,47,0.14)",
                    fontSize: 18,
                    color: "#34322F",
                  }}
                >
                  {tag}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
    size
  );
}
