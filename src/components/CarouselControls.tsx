import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = { count: number; index: number; onGo: (i: number) => void; label: string };

const arrow =
  "grid h-12 w-12 place-items-center rounded-full bg-white/80 text-ink ring-1 ring-white transition hover:bg-white active:scale-95 disabled:opacity-40";

export function CarouselControls({ count, index, onGo, label }: Props) {
  return (
    <div className="mt-6 flex items-center justify-center gap-4">
      <button type="button" onClick={() => onGo(index - 1)} disabled={index === 0} aria-label={`Previous ${label}`} className={arrow}>
        <ChevronLeft className="h-6 w-6" aria-hidden="true" />
      </button>

      {count > 7 ? (
        // Many slides: a compact counter instead of a long row of dots.
        <span className="min-w-16 text-center font-display text-sm font-semibold tabular-nums text-ink-soft" aria-live="polite">
          {index + 1} / {count}
        </span>
      ) : (
        <div className="flex items-center gap-1">
          {Array.from({ length: count }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => onGo(i)}
              aria-label={`Go to ${label} ${i + 1}`}
              aria-current={i === index}
              className="grid h-8 w-8 place-items-center"
            >
              <span className={`block h-2.5 rounded-full transition-all duration-300 ${i === index ? "w-7 bg-orange-500" : "w-2.5 bg-orange-900/20"}`} />
            </button>
          ))}
        </div>
      )}

      <button type="button" onClick={() => onGo(index + 1)} disabled={index === count - 1} aria-label={`Next ${label}`} className={arrow}>
        <ChevronRight className="h-6 w-6" aria-hidden="true" />
      </button>
    </div>
  );
}
