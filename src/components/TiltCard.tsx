"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import type { CSSProperties, MouseEventHandler, PointerEvent, ReactNode } from "react";

export type GlowColor = "cyan" | "amber" | "emerald" | "purple" | "gold";

/** RGB triplets consumed by the .tilt-card glow CSS (globals.css). */
const GLOW_RGB: Record<GlowColor, string> = {
  cyan: "200, 169, 110",
  amber: "216, 188, 132",
  emerald: "16, 185, 129",
  purple: "203, 195, 174",
  gold: "200, 169, 110",
};

const ELEMENTS = { div: motion.div, article: motion.article, li: motion.li } as const;

interface TiltCardProps {
  as?: keyof typeof ELEMENTS;
  glow: GlowColor;
  /** Maximum tilt in degrees. */
  maxTilt?: number;
  className?: string;
  children: ReactNode;
  onClick?: MouseEventHandler<HTMLElement>;
}

const SPRING = { stiffness: 260, damping: 24, mass: 0.6 };

/**
 * Card with a subtle pointer-driven 3D tilt, a hover lift and a colour border-glow that follows the cursor.
 * Only reacts to a mouse/pen; touch scrolling and reduced-motion users get a static card.
 */
export default function TiltCard({ as = "div", glow, maxTilt = 6, className = "", children, onClick }: TiltCardProps) {
  const reduceMotion = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const hovered = useMotionValue(0);

  const rotateX = useSpring(useTransform(py, [0, 1], [maxTilt, -maxTilt]), SPRING);
  const rotateY = useSpring(useTransform(px, [0, 1], [-maxTilt, maxTilt]), SPRING);
  const y = useSpring(useTransform(hovered, [0, 1], [0, -4]), SPRING);

  const Element = ELEMENTS[as];

  const handleMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const yPos = (e.clientY - rect.top) / rect.height;
    // Glow position is set directly (no re-render).
    e.currentTarget.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    e.currentTarget.style.setProperty("--my", `${(yPos * 100).toFixed(1)}%`);
    if (reduceMotion) return;
    px.set(x);
    py.set(yPos);
    hovered.set(1);
  };

  const handleLeave = () => {
    px.set(0.5);
    py.set(0.5);
    hovered.set(0);
  };

  return (
    <Element
      onClick={onClick}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`tilt-card ${className}`}
      style={
        {
          rotateX,
          rotateY,
          y,
          transformPerspective: 1000,
          "--glow": GLOW_RGB[glow],
        } as unknown as CSSProperties
      }
    >
      {children}
    </Element>
  );
}
