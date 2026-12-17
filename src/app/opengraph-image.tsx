import { ImageResponse } from "next/og";

export const alt = "Fatan Aminullah, Senior Fullstack Developer in Jakarta";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#2a160e",
          color: "#f6f1e5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#c9b8a8", fontWeight: 600 }}>
          fatanaminullah.com
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 132, fontWeight: 700, letterSpacing: "-0.05em", lineHeight: 0.9 }}>
            Fatan Aminullah
          </div>
          <div style={{ marginTop: 28, fontSize: 40, color: "#c9b8a8" }}>
            Senior Fullstack Developer, Jakarta
          </div>
        </div>
      </div>
    ),
    size,
  );
}
