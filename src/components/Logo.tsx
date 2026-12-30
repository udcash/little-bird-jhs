import { asset } from "../data/asset";

/** Brand lock-up: the real logo image (optimised copies in /public/brand) + wordmark. */
export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="group flex items-center gap-2.5">
      <img
        src={asset("/brand/logo-96.webp")}
        srcSet={`${asset("/brand/logo-96.webp")} 1x, ${asset("/brand/logo-192.webp")} 2x`}
        alt=""
        width={44}
        height={44}
        className="h-11 w-11 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:-rotate-6 motion-reduce:transform-none"
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-semibold text-ink">
          Little <span className="text-brand-orange">Bird</span>
        </span>
        {!compact && <span className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-soft">Junior High School</span>}
      </span>
    </span>
  );
}
