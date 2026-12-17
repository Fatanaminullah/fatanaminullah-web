import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { LogoMark } from "@/components/icons";

export const alt = "Fatan Aminullah, Senior Fullstack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const paper = "#f6f1e5";
const ink = "#2a160e";
const soft = "#6e5a51";
const stone = "#c3bcb1";

export default async function Image() {
  const root = process.cwd();
  const [display, sans, portrait] = await Promise.all([
    readFile(join(root, "assets/FunnelDisplay-SemiBold.ttf")),
    readFile(join(root, "assets/FunnelSans-Medium.ttf")),
    readFile(join(root, "public/portrait.jpg")),
  ]);
  const photo = `data:image/jpeg;base64,${portrait.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: paper,
          color: ink,
          padding: 48,
          fontFamily: "Funnel Sans",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "16px 48px 16px 24px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26 }}>
            <div style={{ display: "flex", width: 36, height: 34, color: ink }}>
              <LogoMark size={36} />
            </div>
            fatanaminullah.com
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 30, color: soft }}>Senior Fullstack Developer</div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                marginTop: 18,
                fontFamily: "Funnel Display",
                fontSize: 116,
                lineHeight: 0.92,
                letterSpacing: "-0.045em",
              }}
            >
              <span>Fatan</span>
              <span>Aminullah</span>
            </div>
            <div style={{ marginTop: 30, fontSize: 28, color: soft, lineHeight: 1.35 }}>
              Loyalty platforms, SaaS, e-commerce and logistics, built end to end.
            </div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            width: 427,
            height: 534,
            background: stone,
            borderRadius: 8,
            overflow: "hidden",
          }}
        >
          <img src={photo} width={427} height={534} style={{ objectFit: "cover" }} alt="" />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Funnel Display", data: display, weight: 600, style: "normal" },
        { name: "Funnel Sans", data: sans, weight: 500, style: "normal" },
      ],
    },
  );
}
