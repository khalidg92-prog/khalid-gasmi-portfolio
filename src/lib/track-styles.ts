import type { ProjectTrack } from "@/lib/types";

/** Full class strings per track (kept literal so Tailwind can detect them). */
export const TRACK_STYLES: Record<
  ProjectTrack,
  {
    hover: string;
    text: string;
    bg: string;
    groupHoverText: string;
    groupHoverButton: string;
    cardBadge: string;
    modalBadge: string;
    stackBorder: string;
    modalBorder: string;
  }
> = {
  hardware: {
    hover: "amber-hover",
    text: "text-amber-gold",
    bg: "bg-amber-gold",
    groupHoverText: "group-hover:text-amber-gold",
    groupHoverButton: "group-hover:bg-amber-gold group-hover:border-amber-gold group-hover:text-obsidian",
    cardBadge: "bg-amber-gold/10 text-amber-gold border-amber-gold/30",
    modalBadge: "bg-amber-gold/15 text-amber-gold border-amber-gold/40",
    stackBorder: "border-amber-gold/35",
    modalBorder: "border-amber-gold/40",
  },
  software: {
    hover: "",
    text: "text-cyber-cyan",
    bg: "bg-cyber-cyan",
    groupHoverText: "group-hover:text-cyber-cyan",
    groupHoverButton: "group-hover:bg-cyber-cyan group-hover:border-cyber-cyan group-hover:text-obsidian",
    cardBadge: "bg-cyber-cyan/10 text-cyber-cyan border-cyber-cyan/30",
    modalBadge: "bg-cyber-cyan/15 text-cyber-cyan border-cyber-cyan/40",
    stackBorder: "border-cyber-cyan/35",
    modalBorder: "border-cyber-cyan/40",
  },
  future: {
    hover: "purple-hover",
    text: "text-purple-400",
    bg: "bg-purple-400",
    groupHoverText: "group-hover:text-purple-400",
    groupHoverButton: "group-hover:bg-purple-400 group-hover:border-purple-400 group-hover:text-obsidian",
    cardBadge: "bg-purple-500/15 text-purple-300 border-purple-500/35",
    modalBadge: "bg-purple-500/20 text-purple-300 border-purple-500/40",
    stackBorder: "border-purple-400/35",
    modalBorder: "border-purple-400/40",
  },
};
