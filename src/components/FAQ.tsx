import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { faqs } from "../data/schoolData";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const spring = { type: "spring", stiffness: 260, damping: 28 } as const;

function Item({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <div className={`glass overflow-hidden transition-shadow ${open ? "shadow-xl" : ""}`}>
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-btn`}
          onClick={onToggle}
          className="flex min-h-[64px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-lg font-semibold text-ink sm:px-7"
        >
          {q}
          <motion.span
            animate={{ rotate: open ? 180 : 0 }}
            transition={spring}
            className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors ${open ? "bg-orange-400 text-white" : "bg-orange-100 text-orange-700"}`}
          >
            <ChevronDown className="h-5 w-5" aria-hidden="true" />
          </motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-btn`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={spring}
          >
            <p className="px-5 pb-5 text-base leading-relaxed text-ink-soft sm:px-7 sm:pb-6">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" aria-labelledby="faq-title" className="relative py-20 sm:py-28">
      <div className="container-page max-w-3xl">
        <SectionHeading id="faq-title" eyebrow="Questions parents ask" title="Good to know" />
        <div className="flex flex-col gap-3">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.05}>
              <Item q={f.q} a={f.a} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
