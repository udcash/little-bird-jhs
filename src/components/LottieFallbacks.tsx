import { motion, useReducedMotion } from "framer-motion";
import { Blocks, BookOpen, GraduationCap, Mail, Music, Palette, PartyPopper, Pencil, Send } from "lucide-react";

export type FallbackKind = "bird" | "blocks" | "painting" | "music" | "reading" | "pencil" | "graduation" | "plane" | "success";

const iconFor = {
  blocks: { Cmp: Blocks, color: "text-pink-500", bg: "bg-pink-100" },
  painting: { Cmp: Palette, color: "text-orange-600", bg: "bg-orange-100" },
  music: { Cmp: Music, color: "text-sky-600", bg: "bg-sky-100" },
  reading: { Cmp: BookOpen, color: "text-emerald-600", bg: "bg-emerald-100" },
  pencil: { Cmp: Pencil, color: "text-pink-600", bg: "bg-pink-100" },
  graduation: { Cmp: GraduationCap, color: "text-orange-600", bg: "bg-orange-100" },
  plane: { Cmp: Send, color: "text-sky-600", bg: "bg-sky-100" },
  success: { Cmp: PartyPopper, color: "text-orange-600", bg: "bg-orange-100" },
} as const;

/** Small animated Lucide icon used as a fallback for program/contact Lottie slots. */
export function IconFallback({ kind }: { kind: Exclude<FallbackKind, "bird"> }) {
  const reduce = useReducedMotion();
  const { Cmp, color, bg } = iconFor[kind];
  const motionProps = reduce
    ? {}
    : kind === "plane"
      ? { animate: { x: [0, 8, 0], y: [0, -8, 0], rotate: [0, -6, 0] } }
      : kind === "music"
        ? { animate: { rotate: [0, -10, 10, 0] } }
        : { animate: { y: [0, -6, 0], scale: [1, 1.05, 1] } };
  return (
    <div className={`relative grid h-full w-full place-items-center rounded-full ${bg}`}>
      <motion.div className="h-1/2 w-1/2" {...motionProps} transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}>
        <Cmp className={`h-full w-full ${color}`} strokeWidth={1.8} aria-hidden="true" />
      </motion.div>
      {kind === "plane" && (
        <Mail className="absolute bottom-[18%] right-[18%] h-[22%] w-[22%] text-orange-500" aria-hidden="true" />
      )}
    </div>
  );
}
