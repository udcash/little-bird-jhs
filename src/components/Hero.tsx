import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CalendarCheck, Sparkles } from "lucide-react";
import { hero, lottie } from "../data/schoolData";
import { accent } from "./accents";
import { Icon } from "./Icon";
import { LottieSlot } from "./LottieSlot";

/* Badge positions around the mascot frame — kept inside the frame's box to avoid overflow. */
const badgePos = [
  "left-0 top-[6%] sm:-left-4",
  "right-0 bottom-[14%] sm:-right-6",
  "left-0 bottom-[2%] sm:left-2",
];

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section id="top" aria-labelledby="hero-title" className="relative pt-28 sm:pt-32 lg:pt-36">
      <div className="container-page grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
        {/* Copy */}
        <div className="text-center lg:text-left">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full bg-white/75 px-4 py-2 text-sm font-semibold text-emerald-700 ring-1 ring-emerald-200 backdrop-blur-sm"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            {hero.eyebrow}
          </motion.span>

          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, type: "spring", stiffness: 80, damping: 16 }}
            className="mt-5 text-[2.6rem] font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-[4rem] xl:text-7xl"
          >
            {hero.headline}{" "}
            <span className="relative inline-block bg-gradient-to-r from-orange-500 via-pink-500 to-violet-600 bg-clip-text pb-1 text-transparent">
              {hero.headlineAccent}
              <svg
                aria-hidden="true"
                viewBox="0 0 300 20"
                className="absolute -bottom-1 left-0 h-3 w-full text-sky-400 sm:h-4"
                preserveAspectRatio="none"
              >
                <path d="M4 14 C 80 2, 200 2, 296 12" stroke="currentColor" strokeWidth="6" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg lg:mx-0"
          >
            {hero.subcopy}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start"
          >
            <a href={hero.primaryCta.href} className="btn-primary w-full sm:w-auto">
              <CalendarCheck className="h-5 w-5" aria-hidden="true" /> {hero.primaryCta.label}
            </a>
            <a href={hero.secondaryCta.href} className="btn-ghost group w-full sm:w-auto">
              {hero.secondaryCta.label}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        {/* Mascot frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, type: "spring", stiffness: 70, damping: 16 }}
          className="relative mx-auto aspect-square w-full max-w-[22rem] sm:max-w-md lg:max-w-lg"
        >
          {/* organic backdrop */}
          <div
            aria-hidden="true"
            className="absolute inset-[6%] rounded-[46%_54%_42%_58%/55%_45%_55%_45%] bg-gradient-to-br from-orange-200/70 via-pink-100/60 to-sky-200/70"
          />
          <div className="glass absolute inset-[12%] grid place-items-center overflow-hidden rounded-[42%_58%_50%_50%/50%_44%_56%_50%]! p-[8%]">
            <LottieSlot src={lottie.heroBird} fallback="bird" className="h-full w-full" />
          </div>

          {hero.badges.map((b, i) => (
            <motion.div
              key={b.label}
              className={`glass-strong absolute ${badgePos[i]} flex items-center gap-2 rounded-2xl! px-3 py-2 sm:px-4 sm:py-2.5`}
              initial={{ opacity: 0, y: 10 }}
              animate={reduce ? { opacity: 1, y: 0 } : { opacity: 1, y: [0, -8, 0] }}
              transition={
                reduce
                  ? { delay: 0.4 + i * 0.12 }
                  : { opacity: { delay: 0.4 + i * 0.12 }, y: { duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.6 } }
              }
            >
              <span className={`grid h-8 w-8 place-items-center rounded-xl ${accent[b.accent].soft}`}>
                <Icon name={b.icon} className={`h-[18px] w-[18px] ${accent[b.accent].text}`} />
              </span>
              <span className="font-display text-sm font-semibold text-ink sm:text-base">{b.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
