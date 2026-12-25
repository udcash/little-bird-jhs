/**
 * Fixed pastel gradient blobs drifting behind the page.
 * Uses CSS transforms only (GPU-friendly) and a single fixed, clipped layer
 * so it never causes horizontal overflow.
 */
export function Blobs() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-sky-200/50 blur-3xl animate-drift sm:h-[28rem] sm:w-[28rem]" />
      <div className="absolute -right-24 top-1/4 h-72 w-72 rounded-full bg-orange-200/50 blur-3xl animate-drift [animation-delay:-6s] sm:h-[26rem] sm:w-[26rem]" />
      <div className="absolute -left-16 bottom-10 h-72 w-72 rounded-full bg-pink-200/40 blur-3xl animate-drift [animation-delay:-12s]" />
      <div className="absolute -bottom-20 right-0 h-80 w-80 rounded-full bg-emerald-200/40 blur-3xl animate-drift [animation-delay:-17s]" />
      <div className="absolute left-1/3 top-[55%] h-64 w-64 rounded-full bg-violet-200/35 blur-3xl animate-drift [animation-delay:-9s]" />
    </div>
  );
}
