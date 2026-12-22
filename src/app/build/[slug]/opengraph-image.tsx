import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { LogoMark } from "@/components/icons";
import { getBuild } from "@/content/build";

// Share image per service page, in the same look as the home page's.

export const alt = "A service by Fatan Aminullah, Senior Fullstack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getBuild().capabilities.map((c) => ({ slug: c.slug }));
}

const paper = "#f6f1e5";
const sand = "#ece5d6";
const ink = "#2a160e";
const soft = "#6e5a51";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getBuild().capabilities.find((x) => x.slug === slug) ?? getBuild().capabilities[0];
  const root = process.cwd();
  const [display, sans] = await Promise.all([
    readFile(join(root, "assets/FunnelDisplay-SemiBold.ttf")),
    readFile(join(root, "assets/FunnelSans-Medium.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: paper,
          color: ink,
          padding: "64px 72px",
          fontFamily: "Funnel Sans",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26 }}>
          <div style={{ display: "flex", width: 36, height: 34, color: ink }}>
            <LogoMark size={36} />
          </div>
          fatanaminullah.com
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 30, color: soft }}>{c.name}</div>
          <div
            style={{
              marginTop: 18,
              fontFamily: "Funnel Display",
              fontSize: 84,
              lineHeight: 0.98,
              letterSpacing: "-0.04em",
              maxWidth: 980,
            }}
          >
            {c.promise}
          </div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 26 }}>
          <div style={{ display: "flex", padding: "10px 22px", borderRadius: 999, background: ink, color: paper }}>
            {c.timeline.from}
          </div>
          <div style={{ display: "flex", padding: "10px 22px", borderRadius: 999, background: sand }}>
            Fatan Aminullah, Senior Fullstack Developer
          </div>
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
