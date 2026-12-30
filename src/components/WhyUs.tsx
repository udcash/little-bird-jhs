import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { asset } from "../data/asset";
import { features, stats } from "../data/schoolData";
import { accent } from "./accents";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const sizeClass = {
  lg: "sm:col-span-2 lg:col-span-2 lg:row-span-2",
  md: "sm:col-span-2 lg:col-span-2",
  sm: "",
} as const;

function Counter({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setN(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden="true">
        {prefix}
        {n.toLocaleString()}
        {suffix}
      </span>
      <span className="sr-only">
        {prefix}
        {value}
        {suffix}
      </span>
    </span>
  );
}

export function WhyUs() {
  return (
    <section id="why-us" aria-labelledby="why-title" className="relative py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          id="why-title"
          eyebrow="Why parents love us"
          title="A safe, happy nest for growing minds"
          body="Every detail — from rounded furniture to daily photo updates — is designed so your child feels at home and you feel at ease."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:auto-rows-fr lg:grid-cols-4 lg:gap-5">
          {features.map((f, i) => {
            const a = accent[f.accent];
            const big = f.size === "lg";
            return (
              <Reveal
                key={f.title}
                delay={i * 0.06}
                className={`glass group relative overflow-hidden p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7 ${sizeClass[f.size]}`}
              >
                <div
                  aria-hidden="true"
                  className={`absolute -right-10 -top-10 h-36 w-36 rounded-full opacity-60 blur-2xl transition-transform duration-500 group-hover:scale-125 ${a.soft}`}
                />
                <div className={`relative flex h-full flex-col ${big ? "justify-between gap-6" : "gap-4"}`}>
                  {f.image ? (
                    <div className="relative -mx-2 -mt-2 overflow-hidden rounded-[1.4rem] sm:-mx-3 sm:-mt-3">
                      <img
                        src={asset(f.image.src)}
                        alt={f.image.alt}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/3] w-full object-cover object-top lg:aspect-[16/11]"
                      />
                      <span className={`absolute bottom-3 left-3 grid h-12 w-12 place-items-center rounded-2xl bg-white/90 shadow-md backdrop-blur-sm`}>
                        <Icon name={f.icon} className={`h-6 w-6 ${a.text}`} />
                      </span>
                    </div>
                  ) : (
                    <span className={`grid place-items-center rounded-2xl ${a.soft} ${big ? "h-16 w-16" : "h-12 w-12"}`}>
                      <Icon name={f.icon} className={`${a.text} ${big ? "h-8 w-8" : "h-6 w-6"}`} />
                    </span>
                  )}
                  <div>
                    <h3 className={`font-semibold text-ink ${big ? "text-2xl sm:text-3xl" : "text-xl"}`}>{f.title}</h3>
                    <p className={`mt-2 leading-relaxed text-ink-soft ${big ? "text-base sm:text-lg" : "text-[15px]"}`}>{f.body}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Trust counters */}
        <Reveal className="glass mt-6 grid grid-cols-2 gap-y-6 p-6 sm:p-8 lg:mt-8 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center text-center">
              <span className={`font-display text-4xl font-semibold sm:text-5xl ${accent[s.accent].text}`}>
                <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
              </span>
              <span className="mt-1 text-sm font-medium text-ink-soft sm:text-base">{s.label}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
