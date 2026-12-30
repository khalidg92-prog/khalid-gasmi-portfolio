import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { countByTrack, projects } from "@/data/projects";

const pad = (n: number) => `${String(n).padStart(2, "0")}+`;

export const alt = "KHALID GASMI | خاليد كاسمي — Inventor & Full-Stack AI Architect, Doha, Qatar";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Editorial palette (same as globals.css).
const INK = "#0c0e11";
const SURFACE = "#12151a";
const GOLD = "#c8a96e";
const PAPER = "#f4f3ef";
const MUTED = "rgba(244,243,239,0.68)";
const HAIRLINE = "rgba(255,255,255,0.10)";

const AR_NAME = "خاليد كاسمي";

const cairo = readFile(join(process.cwd(), "assets/fonts/Cairo-Bold.ttf"));
const playfair = readFile(join(process.cwd(), "assets/fonts/PlayfairDisplay-SemiBold.ttf"));

/**
 * The image renderer shapes Arabic letters but does not reorder words right-to-left,
 * so each word is its own box, laid out from the right.
 */
function ArabicLine({ text, fontSize, color }: { text: string; fontSize: number; color: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "row-reverse", gap: fontSize * 0.2, fontFamily: "Cairo", fontSize, color }}>
      {text.split(" ").map((word) => (
        <div key={word} style={{ display: "flex" }}>
          {word}
        </div>
      ))}
    </div>
  );
}

export default async function OpengraphImage() {
  const stats = [
    { value: pad(projects.length), label: "Projects & R&D Studies" },
    { value: pad(countByTrack("hardware")), label: "Hardware Inventions" },
    { value: "AI", label: "Multi-Agent Platforms" },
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
          padding: "56px 72px 0",
          backgroundColor: INK,
          backgroundImage: "radial-gradient(ellipse 70% 60% at 50% -10%, rgba(200,169,110,0.14), transparent 70%)",
          color: PAPER,
          fontFamily: "Cairo",
        }}
      >
        {/* Masthead */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div
              style={{
                width: 60,
                height: 60,
                border: `2px solid ${GOLD}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: GOLD,
                fontFamily: "Playfair",
                fontSize: 26,
              }}
            >
              KG
            </div>
            <div style={{ display: "flex", fontSize: 22, color: GOLD, letterSpacing: 4 }}>DOHA, QATAR</div>
          </div>
          <div style={{ display: "flex", fontSize: 22, color: MUTED, letterSpacing: 1 }}>gasmi-ai.com</div>
        </div>

        {/* Name + tagline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
            <div
              style={{
                display: "flex",
                flexShrink: 0,
                whiteSpace: "nowrap",
                fontFamily: "Playfair",
                fontSize: 76,
                letterSpacing: -1,
                color: PAPER,
              }}
            >
              KHALID GASMI
            </div>
            <div style={{ display: "flex", flexShrink: 0, width: 2, height: 64, backgroundColor: GOLD }} />
            <ArabicLine text={AR_NAME} fontSize={68} color={GOLD} />
          </div>
          <div style={{ display: "flex", width: 120, height: 2, backgroundColor: GOLD }} />
          <div style={{ display: "flex", fontSize: 32, color: MUTED, maxWidth: 1000, lineHeight: 1.35 }}>
            Inventor, Embedded Systems Engineer & Full-Stack AI Architect
          </div>
        </div>

        {/* Statistics band */}
        <div
          style={{
            display: "flex",
            margin: "0 -72px",
            padding: "26px 72px 30px",
            backgroundColor: SURFACE,
            borderTop: `1px solid ${HAIRLINE}`,
          }}
        >
          {stats.map((s, i) => (
            <div
              key={s.label}
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                paddingLeft: i === 0 ? 0 : 36,
                borderLeft: i === 0 ? "none" : `1px solid ${HAIRLINE}`,
              }}
            >
              {/* Cairo: lining figures (Playfair's default figures are old-style). */}
              <div style={{ display: "flex", fontSize: 50, color: GOLD, lineHeight: 1.2 }}>{s.value}</div>
              <div style={{ display: "flex", fontSize: 22, color: MUTED }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Cairo", data: await cairo, weight: 700, style: "normal" },
        { name: "Playfair", data: await playfair, weight: 600, style: "normal" },
      ],
    },
  );
}
