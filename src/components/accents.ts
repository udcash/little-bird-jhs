import type { Accent } from "../data/schoolData";

/**
 * Brand accents — taken from the Little Birds logo.
 * The -500/-600 Tailwind shades are pinned to the exact logo colours in index.css.
 * Full class strings are listed so Tailwind can detect them statically.
 */
export const accent: Record<
  Accent,
  { bg: string; soft: string; text: string; ring: string; border: string; gradient: string; hex: string }
> = {
  orange: {
    bg: "bg-orange-500",
    soft: "bg-orange-100/80",
    text: "text-orange-700",
    ring: "ring-orange-300",
    border: "border-orange-200",
    gradient: "from-orange-100/90 via-white/60 to-amber-50/80",
    hex: "#FF6800",
  },
  blue: {
    bg: "bg-sky-500",
    soft: "bg-sky-100/80",
    text: "text-sky-700",
    ring: "ring-sky-300",
    border: "border-sky-200",
    gradient: "from-sky-100/90 via-white/60 to-cyan-50/80",
    hex: "#0FA3E6",
  },
  green: {
    bg: "bg-emerald-500",
    soft: "bg-emerald-100/80",
    text: "text-emerald-700",
    ring: "ring-emerald-300",
    border: "border-emerald-200",
    gradient: "from-emerald-100/90 via-white/60 to-teal-50/80",
    hex: "#13B37D",
  },
  purple: {
    bg: "bg-violet-600",
    soft: "bg-violet-100/80",
    text: "text-violet-700",
    ring: "ring-violet-300",
    border: "border-violet-200",
    gradient: "from-violet-100/90 via-white/60 to-fuchsia-50/80",
    hex: "#7837EC",
  },
  pink: {
    bg: "bg-pink-500",
    soft: "bg-pink-100/80",
    text: "text-pink-700",
    ring: "ring-pink-300",
    border: "border-pink-200",
    gradient: "from-pink-100/90 via-white/60 to-rose-50/80",
    hex: "#EB4595",
  },
};
