import { useRef, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { schedule } from "../data/schoolData";
import { accent } from "./accents";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function DailySchedule() {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const step = schedule[active];
  const a = accent[step.accent];

  const go = (i: number, focus = false) => {
    const next = (i + schedule.length) % schedule.length;
    setDir(next > active ? 1 : -1);
    setActive(next);
    const el = tabRefs.current[next];
    // Keep the active pill visible in the horizontal strip on phones.
    el?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    if (focus) el?.focus();
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60) go(active + 1);
    else if (info.offset.x > 60) go(active - 1);
  };

  return (
    <section id="our-day" aria-labelledby="day-title" className="relative py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          id="day-title"
          eyebrow="A day in our early years"
          title="Gentle rhythms, joyful days"
          body="Predictable routines help little ones feel secure. Tap through a typical Playgroup to Sr. KG morning."
        />

        <Reveal>
          {/* Stepper */}
          <div className="relative">
            <div aria-hidden="true" className="absolute left-8 right-8 top-7 hidden h-1 rounded-full bg-white/80 sm:block">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-orange-500 via-pink-500 via-violet-600 to-sky-500"
                animate={{ width: `${(active / (schedule.length - 1)) * 100}%` }}
                transition={{ type: "spring", stiffness: 120, damping: 20 }}
              />
            </div>
            <div
              role="tablist"
              aria-label="Daily schedule"
              className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:justify-between sm:overflow-visible sm:px-0"
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") go(active + 1, true);
                if (e.key === "ArrowLeft") go(active - 1, true);
              }}
            >
              {schedule.map((s, i) => {
                const sel = i === active;
                const done = i < active;
                const sa = accent[s.accent];
                return (
                  <button
                    key={s.title}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    role="tab"
                    id={`day-tab-${i}`}
                    aria-selected={sel}
                    aria-controls="day-panel"
                    tabIndex={sel ? 0 : -1}
                    onClick={() => go(i)}
                    className={`relative flex min-h-[48px] shrink-0 snap-center items-center gap-3 rounded-full py-1.5 pl-1.5 pr-4 transition-colors sm:flex-col sm:gap-2 sm:rounded-3xl sm:bg-transparent sm:p-0 ${
                      sel ? "bg-white shadow-md shadow-orange-900/5 sm:bg-transparent sm:shadow-none" : "bg-white/55 sm:bg-transparent"
                    }`}
                  >
                    <motion.span
                      animate={{ scale: sel ? 1.08 : 1 }}
                      className={`relative z-10 grid h-11 w-11 place-items-center rounded-full ring-4 ring-cream transition-colors sm:h-14 sm:w-14 ${
                        sel ? `${sa.bg} text-white` : done ? "bg-white text-emerald-600" : "bg-white text-ink-soft"
                      }`}
                    >
                      {done ? <Check className="h-5 w-5" strokeWidth={3} aria-hidden="true" /> : <Icon name={s.icon} className="h-5 w-5 sm:h-6 sm:w-6" />}
                    </motion.span>
                    <span className="flex flex-col text-left sm:items-center sm:text-center">
                      <span className="text-xs font-semibold text-ink-soft">{s.time}</span>
                      <span className={`font-display text-[15px] font-semibold ${sel ? "text-ink" : "text-ink-soft"}`}>{s.title}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detail panel */}
          <div className="relative mt-6 overflow-hidden sm:mt-10">
            <AnimatePresence mode="wait" custom={dir} initial={false}>
              <motion.div
                key={active}
                id="day-panel"
                role="tabpanel"
                aria-labelledby={`day-tab-${active}`}
                custom={dir}
                initial={{ opacity: 0, x: dir * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -40 }}
                transition={{ type: "spring", stiffness: 200, damping: 24 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={onDragEnd}
                className={`glass touch-pan-y bg-gradient-to-br p-6 sm:p-10 ${a.gradient}`}
              >
                <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
                  <span className={`grid h-20 w-20 shrink-0 place-items-center rounded-[2rem] ${a.bg} shadow-lg sm:h-28 sm:w-28`}>
                    <Icon name={step.icon} className="h-10 w-10 text-white sm:h-14 sm:w-14" />
                  </span>
                  <div className="flex-1">
                    <span className={`font-display text-sm font-semibold ${a.text}`}>
                      Step {active + 1} of {schedule.length} · {step.time}
                    </span>
                    <h3 className="mt-1 text-3xl font-semibold text-ink sm:text-4xl">{step.title}</h3>
                    <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">{step.body}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {step.points.map((pt) => (
                        <li key={pt} className="rounded-full bg-white/80 px-3.5 py-1.5 text-sm font-semibold text-ink">
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-5 flex items-center justify-center gap-3">
            <button type="button" onClick={() => go(active - 1)} aria-label="Previous activity" className="grid h-12 w-12 place-items-center rounded-full bg-white/80 text-ink ring-1 ring-white transition hover:bg-white active:scale-95">
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>
            <span className="min-w-24 text-center text-sm font-semibold text-ink-soft sm:hidden">Swipe or tap</span>
            <button type="button" onClick={() => go(active + 1)} aria-label="Next activity" className="grid h-12 w-12 place-items-center rounded-full bg-white/80 text-ink ring-1 ring-white transition hover:bg-white active:scale-95">
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
