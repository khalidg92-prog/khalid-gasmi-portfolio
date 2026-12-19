"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import { useState, type PointerEvent } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";

/** Bezel light channels. Each one is "on" for its third of the cycle, like a live prototype board. */
const LIGHTS = [
  { name: "CYAN", hex: "#06b6d4", rgb: "6, 182, 212" },
  { name: "EMERALD", hex: "#10b981", rgb: "16, 185, 129" },
  { name: "GOLD", hex: "#f59e0b", rgb: "245, 158, 11" },
] as const;
const CYCLE_S = 4.8;
const MAX_TILT = 7;
const SPRING = { stiffness: 220, damping: 22, mass: 0.6 };

const copy = {
  en: {
    pulse: "Pulse Lights",
    respect: "Respect reduced motion",
    systemReduce: "System setting: reduce motion",
    systemFull: "System setting: full motion",
    lightsPaused: "Lights paused by your reduced-motion setting",
    png: "Download PNG",
    pngHint: "2048 × 2048 · print-ready",
    svg: "Download SVG",
    svgHint: "Vector · any size",
    scanHint: "Point your phone camera at the code to open the portfolio.",
    plateAlt: "QR code linking to https://khalid-gasmi.vercel.app",
    open: "Open portfolio",
    back: "Back to portfolio",
    eyebrow: "// PORTFOLIO_QR_CARD",
    title: "Scan, save or print my portfolio",
    sub: "A genuine QR code generated from the live URL with high (H) error correction and a wide quiet zone, so any phone camera opens it.",
  },
  ar: {
    pulse: "أضواء نابضة",
    respect: "احترام تقليل الحركة",
    systemReduce: "إعداد النظام: تقليل الحركة",
    systemFull: "إعداد النظام: حركة كاملة",
    lightsPaused: "الأضواء متوقفة بسبب إعداد تقليل الحركة",
    png: "تحميل PNG",
    pngHint: "2048 × 2048 · جاهز للطباعة",
    svg: "تحميل SVG",
    svgHint: "متجه · أي مقاس",
    scanHint: "وجّه كاميرا هاتفك نحو الرمز لفتح المعرض.",
    plateAlt: "رمز QR يفتح https://khalid-gasmi.vercel.app",
    open: "فتح المعرض",
    back: "العودة إلى المعرض",
    eyebrow: "// PORTFOLIO_QR_CARD",
    title: "امسح أو احفظ أو اطبع رمز معرضي",
    sub: "رمز QR حقيقي مولَّد من الرابط المباشر بمستوى تصحيح أخطاء عالٍ (H) وهامش هادئ واسع، لتفتحه أي كاميرا هاتف.",
  },
} as const;

/** Page header for /qr: back link, language toggle and title (client, for the EN/AR switch). */
export function QrPageHeader() {
  const { lang, t, toggleLang } = useLanguage();
  const c = copy[lang];
  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-sm font-bold text-slate-200 transition-colors hover:text-cyber-cyan"
        >
          <i aria-hidden className="fa-solid fa-arrow-left rtl:rotate-180" />
          <span>{c.back}</span>
        </Link>
        <button
          type="button"
          onClick={toggleLang}
          aria-label={t.toggleAria}
          lang={lang === "ar" ? "en" : "ar"}
          className="flex items-center gap-2 rounded-xl border border-cyber-cyan/50 bg-linear-to-r from-cyber-cyan/15 to-amber-gold/15 px-4 py-2 text-sm font-bold text-cyber-cyan transition-all hover:from-cyber-cyan hover:to-cyber-cyan hover:text-obsidian"
        >
          <i aria-hidden className="fa-solid fa-globe" />
          <span className={lang === "ar" ? "tech-mono font-bold" : "font-bold"}>{t.toggleBtn}</span>
        </button>
      </div>
      <div className="mt-10 max-w-2xl">
        <span className="tech-mono text-xs font-semibold text-cyber-cyan">{c.eyebrow}</span>
        <h1 className="mt-2 text-3xl font-black text-white sm:text-4xl">{c.title}</h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">{c.sub}</p>
      </div>
    </>
  );
}

interface QrCardProps {
  /** Dark-module path in module units (src/lib/qr.ts). */
  pathData: string;
  /** Side length in modules, quiet zone included. */
  modules: number;
  dark: string;
  light: string;
  url: string;
  projectCount: number;
  pngHref: string;
  svgHref: string;
}

function Switch({ checked, onChange, label, hint }: { checked: boolean; onChange: (v: boolean) => void; label: string; hint?: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0A0E17]/85 px-4 py-3 text-start transition-colors hover:border-cyber-cyan/40"
    >
      <span className="min-w-0">
        <span className="block text-sm font-bold text-white">{label}</span>
        {hint && <span className="mt-0.5 block text-xs text-slate-400">{hint}</span>}
      </span>
      <span
        aria-hidden
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${checked ? "bg-[#06b6d4]" : "bg-white/15"}`}
      >
        <span
          className={`absolute top-0.5 size-5 rounded-full bg-white shadow transition-[inset-inline-start] ${checked ? "start-[1.375rem]" : "start-0.5"}`}
        />
      </span>
    </button>
  );
}

export default function QrCard({ pathData, modules, dark, light, url, projectCount, pngHref, svgHref }: QrCardProps) {
  const { lang } = useLanguage();
  const c = copy[lang];
  const systemReduced = useReducedMotion() ?? false;
  const [pulseOn, setPulseOn] = useState(true);
  const [respectReduced, setRespectReduced] = useState(true);

  const motionAllowed = !(respectReduced && systemReduced);
  const pulsing = pulseOn && motionAllowed;

  // Tilt applies to the frame layer only; the QR plate above it never rotates or moves.
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [MAX_TILT, -MAX_TILT]), SPRING);
  const rotateY = useSpring(useTransform(px, [0, 1], [-MAX_TILT, MAX_TILT]), SPRING);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    // Desktop pointers only: touch devices keep a clean, static frame.
    if (e.pointerType !== "mouse" || !motionAllowed) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-14">
      {/* ── The card ─────────────────────────────────────────────── */}
      <div
        dir="ltr"
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="relative mx-auto w-full max-w-[22.5rem] sm:max-w-[26rem]"
        data-testid="qr-card"
        data-pulsing={pulsing ? "on" : "off"}
      >
        {/* Frame layer: tilts in 3D and carries the illuminated bezel. */}
        <motion.div
          aria-hidden
          style={{ rotateX, rotateY, transformPerspective: 900 }}
          className="absolute inset-0 rounded-[1.75rem] bg-[#070b16]"
        >
          {/* Static tri-colour bezel, visible when the lights are paused. */}
          <div
            className="absolute -inset-px rounded-[1.8rem] p-[2px] transition-opacity duration-500"
            style={{
              opacity: pulsing ? 0.25 : 0.7,
              background: `conic-gradient(from 210deg, ${LIGHTS.map((l) => l.hex).join(", ")}, ${LIGHTS[0].hex})`,
              WebkitMask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
              mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
            }}
          />
          {/* Pulsing light channels: opacity only, on the outer bezel. */}
          {LIGHTS.map((l, i) => (
            <motion.div
              key={l.name}
              data-light={l.name}
              className="absolute -inset-px rounded-[1.8rem] border-2 will-change-[opacity]"
              style={{
                borderColor: l.hex,
                boxShadow: `0 0 18px 2px rgba(${l.rgb}, 0.75), 0 0 54px 6px rgba(${l.rgb}, 0.35), inset 0 0 12px rgba(${l.rgb}, 0.35)`,
              }}
              initial={{ opacity: 0 }}
              animate={pulsing ? { opacity: [0.06, 1, 1, 0.06, 0.06] } : { opacity: 0 }}
              transition={
                pulsing
                  ? {
                      duration: CYCLE_S,
                      times: [0, 0.12, 0.28, 0.42, 1],
                      ease: "easeInOut",
                      repeat: Infinity,
                      delay: (i * CYCLE_S) / LIGHTS.length,
                    }
                  : { duration: 0.4 }
              }
            />
          ))}
          {/* Circuit texture + corner brackets (frame only, never over the plate). */}
          <div className="circuit-grid absolute inset-0 rounded-[1.75rem] opacity-40" />
          {(["top-3 left-3 border-t-2 border-l-2", "top-3 right-3 border-t-2 border-r-2", "bottom-3 left-3 border-b-2 border-l-2", "bottom-3 right-3 border-b-2 border-r-2"] as const).map(
            (pos) => (
              <span key={pos} className={`absolute size-5 rounded-sm border-cyber-cyan/60 ${pos}`} />
            ),
          )}
        </motion.div>

        {/* Content layer: flat, so the QR plate is always square-on and sharp. */}
        <div className="relative flex flex-col items-center px-6 pt-7 pb-6 sm:px-8 sm:pt-8">
          <div className="flex items-center gap-1.5" aria-hidden>
            {LIGHTS.map((l, i) => (
              <motion.span
                key={l.name}
                className="size-1.5 rounded-full"
                style={{ backgroundColor: l.hex, boxShadow: `0 0 6px ${l.hex}` }}
                animate={pulsing ? { opacity: [0.25, 1, 1, 0.25, 0.25] } : { opacity: 0.85 }}
                transition={
                  pulsing
                    ? { duration: CYCLE_S, times: [0, 0.12, 0.28, 0.42, 1], repeat: Infinity, delay: (i * CYCLE_S) / LIGHTS.length }
                    : { duration: 0.4 }
                }
              />
            ))}
            <span className="tech-mono ms-1.5 text-[0.625rem] tracking-[0.2em] text-slate-500">SCAN_LINK // ECC-H</span>
          </div>

          <h2 className="font-heading mt-3 text-center text-lg leading-tight font-black tracking-wide text-white sm:text-xl">
            KHALID GASMI <span className="text-slate-500">—</span>{" "}
            <span className="bg-linear-to-r from-[#06b6d4] via-[#10b981] to-[#f59e0b] bg-clip-text text-transparent">
              INNOVATION LAB
            </span>
          </h2>
          <p className="tech-mono mt-1.5 text-center text-[0.6875rem] tracking-wide text-slate-400 sm:text-xs">
            3D Invention Lab • {projectCount} Projects • Qatar
          </p>

          {/* The scannable plate: opaque, high contrast, no overlays. 45 modules × 5/6 px = whole pixels. */}
          <div className="mt-5 rounded-2xl bg-[#f8fafc] shadow-[0_10px_40px_-8px_rgba(0,0,0,0.8)] ring-1 ring-white/20">
            <svg
              role="img"
              aria-label={c.plateAlt}
              viewBox={`0 0 ${modules} ${modules}`}
              shapeRendering="crispEdges"
              className="block size-[225px] rounded-2xl sm:size-[270px]"
              data-testid="qr-plate"
            >
              <rect width={modules} height={modules} fill={light} />
              <path fill={dark} d={pathData} />
            </svg>
          </div>

          <a
            href={url}
            className="tech-mono mt-4 text-xs text-[#06b6d4] underline-offset-4 hover:underline"
          >
            {url.replace(/^https:\/\//, "")}
          </a>
        </div>
      </div>

      {/* ── Controls ──────────────────────────────────────────────── */}
      <div className="mx-auto w-full max-w-md space-y-5 lg:mx-0">
        <p className="text-sm leading-relaxed text-slate-300 sm:text-base">{c.scanHint}</p>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <a
            href={pngHref}
            download="khalid-gasmi-portfolio-qr.png"
            className="font-heading flex items-center gap-3 rounded-2xl bg-linear-to-r from-[#06b6d4] to-[#0891b2] px-5 py-3.5 text-obsidian shadow-lg shadow-cyan-500/20 transition-all hover:brightness-110"
          >
            <i aria-hidden className="fa-solid fa-file-image text-lg" />
            <span className="min-w-0">
              <span className="block text-sm font-extrabold">{c.png}</span>
              <span className="block text-xs font-semibold opacity-80">{c.pngHint}</span>
            </span>
          </a>
          <a
            href={svgHref}
            download="khalid-gasmi-portfolio-qr.svg"
            className="font-heading flex items-center gap-3 rounded-2xl border border-[#10b981]/50 bg-[#10b981]/10 px-5 py-3.5 text-[#34d399] transition-all hover:bg-[#10b981] hover:text-obsidian"
          >
            <i aria-hidden className="fa-solid fa-bezier-curve text-lg" />
            <span className="min-w-0">
              <span className="block text-sm font-extrabold">{c.svg}</span>
              <span className="block text-xs font-semibold opacity-80">{c.svgHint}</span>
            </span>
          </a>
        </div>

        <div className="space-y-3">
          <Switch checked={pulseOn} onChange={setPulseOn} label={c.pulse} />
          <Switch
            checked={respectReduced}
            onChange={setRespectReduced}
            label={c.respect}
            hint={systemReduced ? c.systemReduce : c.systemFull}
          />
          {pulseOn && !motionAllowed && <p className="text-xs text-amber-gold">{c.lightsPaused}</p>}
        </div>

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-300 transition-colors hover:text-cyber-cyan"
        >
          <i aria-hidden className="fa-solid fa-arrow-left rtl:rotate-180" />
          {c.open}
        </Link>
      </div>
    </div>
  );
}
