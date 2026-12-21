import { ImageResponse } from "next/og";
import { countByTrack, projects } from "@/data/projects";

const pad = (n: number) => `${String(n).padStart(2, "0")}+`;

export const alt = "Khalid Gasmi — Inventor & Full-Stack AI Architect, Doha, Qatar";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const stats = [
    { value: pad(projects.length), label: "Projects & R&D Studies", color: "#00F0FF" },
    { value: pad(countByTrack("hardware")), label: "Hardware Inventions", color: "#FFB800" },
    { value: "AI", label: "Multi-Agent Platforms", color: "#C084FC" },
  ];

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
          backgroundColor: "#0A0E17",
          backgroundImage:
            "radial-gradient(circle at 12% 18%, rgba(0,240,255,0.18) 0%, transparent 45%), radial-gradient(circle at 88% 85%, rgba(255,184,0,0.16) 0%, transparent 45%)",
          color: "#F3F4F6",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              border: "2px solid #00F0FF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#00F0FF",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            KG
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#FFB800", letterSpacing: 2 }}>DOHA, QATAR</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              fontSize: 92,
              fontWeight: 800,
              letterSpacing: -2,
              backgroundImage: "linear-gradient(90deg, #00F0FF, #7DD3FC, #FFB800)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            KHALID GASMI
          </div>
          <div style={{ display: "flex", fontSize: 36, color: "#E2E8F0", maxWidth: 980, lineHeight: 1.3 }}>
            Inventor, Embedded Systems Engineer & Full-Stack AI Architect
          </div>
        </div>

        <div style={{ display: "flex", gap: 24 }}>
          {stats.map((s) => (
            <div
              key={s.label}
              style={{
                display: "flex",
                flexDirection: "column",
                padding: "18px 26px",
                borderRadius: 20,
                background: "rgba(15,23,42,0.8)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderLeft: `4px solid ${s.color}`,
              }}
            >
              <div style={{ display: "flex", fontSize: 40, fontWeight: 700, color: s.color }}>{s.value}</div>
              <div style={{ display: "flex", fontSize: 22, color: "#CBD5E1" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
