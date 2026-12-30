import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, Clock, RotateCcw, Sparkles } from "lucide-react";
import { programs, type Program } from "../data/schoolData";
import type { FallbackKind } from "./LottieFallbacks";
import { accent } from "./accents";
import { LottieSlot } from "./LottieSlot";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const fallbackFor: Record<string, FallbackKind> = {
  playgroup: "blocks",
  nursery: "painting",
  "jr-kg": "music",
  "sr-kg": "reading",
  primary: "pencil",
  middle: "graduation",
};

function useCanHover() {
  const [canHover, setCanHover] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCanHover(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return canHover;
}

function ProgramCard({ p, canHover }: { p: Program; canHover: boolean }) {
  const [flipped, setFlipped] = useState(false);
  const a = accent[p.accent];

  return (
    <div
      className="h-[30rem] [perspective:1400px]"
      onMouseEnter={() => canHover && setFlipped(true)}
      onMouseLeave={() => canHover && setFlipped(false)}
    >
      <motion.div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${p.name}, ${p.age}. ${flipped ? "Showing details. Activate to go back." : "Activate to see daily rhythm and milestones."}`}
        // Touch: tap toggles. Mouse: hover flips. Keyboard: Enter / Space toggles.
        onClick={() => !canHover && setFlipped((f) => !f)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setFlipped((f) => !f);
          }
        }}
        className="preserve-3d relative h-full w-full cursor-pointer rounded-3xl text-left"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 140, damping: 18 }}
      >
        {/* Front */}
        <div
          aria-hidden={flipped}
          className={`backface-hidden absolute inset-0 flex flex-col overflow-hidden bg-gradient-to-br p-6 rounded-3xl border border-white/80 shadow-lg shadow-orange-900/5 ${a.gradient}`}
        >
          <span className={`self-start rounded-full px-3 py-1 text-sm font-semibold ${a.soft} ${a.text}`}>{p.age}</span>
          <LottieSlot src={p.lottie} fallback={fallbackFor[p.id] ?? "blocks"} className="mx-auto my-6 h-36 w-36 sm:h-40 sm:w-40" />
          <h3 className="text-3xl font-semibold text-ink">{p.name}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{p.blurb}</p>
          <span className={`mt-auto inline-flex items-center gap-1.5 pt-4 font-display text-sm font-semibold ${a.text}`}>
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            {canHover ? "Hover to explore" : "Tap to explore"}
          </span>
        </div>

        {/* Back */}
        <div
          aria-hidden={!flipped}
          className="backface-hidden absolute inset-0 flex flex-col overflow-hidden bg-white/90 p-6 rounded-3xl border border-white/80 shadow-lg shadow-orange-900/5 [transform:rotateY(180deg)]"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-semibold text-ink">{p.name}</h3>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${a.soft} ${a.text}`}>{p.age}</span>
          </div>
          <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-ink-soft">
            <Clock className="h-4 w-4" aria-hidden="true" /> {p.timing}
          </p>

          <h4 className="mt-5 text-sm font-semibold uppercase tracking-wider text-ink-soft">Daily rhythm</h4>
          <ol className="mt-2 space-y-1.5">
            {p.rhythm.map((r, i) => (
              <li key={r} className="flex items-center gap-2.5 text-[15px] text-ink">
                <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-bold text-white ${a.bg}`}>
                  {i + 1}
                </span>
                {r}
              </li>
            ))}
          </ol>

          <h4 className="mt-5 text-sm font-semibold uppercase tracking-wider text-ink-soft">Key milestones</h4>
          <ul className="mt-2 space-y-1.5">
            {p.milestones.map((m) => (
              <li key={m} className="flex items-start gap-2.5 text-[15px] text-ink">
                <Check className={`mt-0.5 h-4 w-4 shrink-0 ${a.text}`} strokeWidth={3} aria-hidden="true" />
                {m}
              </li>
            ))}
          </ul>

          {!canHover && (
            <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-semibold text-ink-soft">
              <RotateCcw className="h-4 w-4" aria-hidden="true" /> Tap to flip back
            </span>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export function Programs() {
  const canHover = useCanHover();
  return (
    <section id="programs" aria-labelledby="programs-title" className="relative py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          id="programs-title"
          eyebrow="Play to 8th Class"
          title="A class for every stage"
          body={`From first rhymes in Playgroup to confident learners in Class 8 — ${canHover ? "hover over" : "tap"} a card to see the daily rhythm and the milestones we nurture.`}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08}>
              <ProgramCard p={p} canHover={canHover} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
