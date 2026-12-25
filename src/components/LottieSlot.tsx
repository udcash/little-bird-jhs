import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { asset } from "../data/asset";
import { AnimatedLogo } from "./AnimatedLogo";
import { IconFallback, type FallbackKind } from "./LottieFallbacks";

/* Players are code-split so they only download when a slot actually needs them. */
const LottiePlayer = lazy(() => import("lottie-react").then((m) => ({ default: m.LottieSvg })));
const DotLottiePlayer = lazy(() =>
  import("@lottiefiles/dotlottie-react").then((m) => ({ default: m.DotLottieReact })),
);

type Loaded = { kind: "json"; data: object } | { kind: "dotlottie" } | { kind: "missing" };

/** Shared cache so the same file is fetched once even if used in several places. */
const cache = new Map<string, Promise<Loaded>>();

function load(src: string): Promise<Loaded> {
  const hit = cache.get(src);
  if (hit) return hit;
  const isDot = src.toLowerCase().endsWith(".lottie");
  const p = fetch(asset(src))
    .then(async (res): Promise<Loaded> => {
      const type = res.headers.get("content-type") ?? "";
      // Dev servers return index.html for missing files — treat HTML as "missing".
      if (!res.ok || type.includes("text/html")) return { kind: "missing" };
      if (isDot) return { kind: "dotlottie" };
      const data = (await res.json()) as object;
      return data && typeof data === "object" && "layers" in data ? { kind: "json", data } : { kind: "missing" };
    })
    .catch((): Loaded => ({ kind: "missing" }));
  cache.set(src, p);
  return p;
}

type Props = {
  /** Path to a Lottie .json or .lottie file, e.g. "/animations/hero-bird.json" */
  src: string;
  /** Which friendly fallback to show while loading or when the file is missing. */
  fallback: FallbackKind;
  className?: string;
  loop?: boolean;
  /** Accessible description of the animation. */
  label?: string;
};

/**
 * Reusable, lazy Lottie slot.
 * - Only fetches once scrolled near the viewport.
 * - Shows an animated SVG/Lucide fallback until a real file exists.
 * - Respects prefers-reduced-motion (renders a still first frame).
 */
export function LottieSlot({ src, fallback, className = "", loop = true, label }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "200px 0px" });
  const reduce = useReducedMotion();
  const [state, setState] = useState<Loaded | null>(null);

  useEffect(() => {
    if (!inView) return;
    let alive = true;
    load(src).then((r) => alive && setState(r));
    return () => {
      alive = false;
    };
  }, [inView, src]);

  const fallbackEl = fallback === "bird" ? <AnimatedLogo className="h-full w-full" /> : <IconFallback kind={fallback} />;
  const play = !reduce;

  return (
    <div ref={ref} className={`relative ${className}`} role={label ? "img" : undefined} aria-label={label}>
      {!state || state.kind === "missing" ? (
        fallbackEl
      ) : (
        <Suspense fallback={fallbackEl}>
          {state.kind === "json" ? (
            <LottiePlayer
              src={state.data}
              loop={loop && play}
              autoplay={play}
              className="h-full w-full"
              rendererSettings={{ preserveAspectRatio: "xMidYMid meet" }}
            />
          ) : (
            <DotLottiePlayer src={asset(src)} loop={loop && play} autoplay={play} className="h-full w-full" />
          )}
        </Suspense>
      )}
    </div>
  );
}
