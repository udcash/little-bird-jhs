import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Play } from "lucide-react";
import { asset } from "../data/asset";
import { videos } from "../data/schoolData";
import { useSnapCarousel } from "../hooks/useSnapCarousel";
import { accent } from "./accents";
import { CarouselControls } from "./CarouselControls";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

type Video = (typeof videos)[number];

/** A vertical reel card: poster until tapped, then plays inline with sound. Pauses when scrolled away. */
function ReelCard({ v, active, onPlay }: { v: Video; active: boolean; onPlay: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const inView = useInView(wrap, { amount: 0.4 });
  const a = accent[v.accent];
  const poster = asset(`/videos/${v.slug}-poster.webp`);

  // Pause only once the card has been on screen and is then scrolled away.
  // (inView starts false on mount; pausing then would cancel autoplay.)
  const seen = useRef(false);
  useEffect(() => {
    if (inView) seen.current = true;
    else if (active && seen.current) video.current?.pause();
  }, [active, inView]);

  return (
    <article className="glass w-[68vw] max-w-[17rem] shrink-0 snap-center p-2.5 sm:w-64 lg:w-[17rem]">
      <div ref={wrap} className="relative aspect-[9/16] overflow-hidden rounded-[1.4rem] bg-slate-900">
        {active ? (
          <video
            ref={video}
            src={asset(`/videos/${v.slug}.mp4`)}
            poster={poster}
            controls
            autoPlay
            playsInline
            preload="metadata"
            className="h-full w-full object-cover"
            aria-label={`${v.title} video`}
          />
        ) : (
          <button type="button" onClick={onPlay} aria-label={`Play video: ${v.title}`} className="group absolute inset-0 block h-full w-full">
            <img src={poster} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
            <span
              aria-hidden="true"
              className={`absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-white shadow-xl ring-4 ring-white/50 transition-transform group-hover:scale-110 group-active:scale-95 ${a.bg}`}
            >
              <Play className="ml-1 h-7 w-7 fill-white" />
            </span>
          </button>
        )}
      </div>
      <div className="px-2 pb-1.5 pt-3">
        <h3 className="flex items-center gap-2 text-lg font-semibold text-ink">
          <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${a.bg}`} aria-hidden="true" />
          {v.title}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-ink-soft">{v.blurb}</p>
      </div>
    </article>
  );
}

export function Videos() {
  const [active, setActive] = useState<string | null>(null);
  const { ref, index, scrollTo } = useSnapCarousel(videos.length);

  return (
    <section id="videos" aria-labelledby="videos-title" className="relative py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          id="videos-title"
          eyebrow="Watch us grow"
          title="Our school in action"
          body="Short clips from celebrations, events and everyday school life. Tap to play — sound on."
        />
      </div>
      <Reveal>
        <div
          ref={ref}
          role="region"
          aria-roledescription="carousel"
          aria-label="School videos"
          tabIndex={0}
          className="no-scrollbar relative flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 sm:gap-6 sm:px-[max(1.5rem,calc((100vw-72rem)/2+2rem))]"
        >
          {videos.map((v) => (
            <ReelCard key={v.slug} v={v} active={active === v.slug} onPlay={() => setActive(v.slug)} />
          ))}
        </div>
        <CarouselControls count={videos.length} index={index} onGo={scrollTo} label="video" />
      </Reveal>
    </section>
  );
}
