import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { asset } from "../data/asset";
import { gallery, galleryCategories, type GalleryCategory, type GalleryPhoto } from "../data/schoolData";
import { useSnapCarousel } from "../hooks/useSnapCarousel";
import { accent } from "./accents";
import { CarouselControls } from "./CarouselControls";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const src = (slug: string, w: 480 | 960) => asset(`/images/gallery/${slug}-${w}.webp`);

type Filter = "All" | GalleryCategory;

function Lightbox({ photos, index, onClose, onGo }: { photos: GalleryPhoto[]; index: number; onClose: () => void; onGo: (i: number) => void }) {
  const p = photos[index];
  const go = (d: number) => onGo((index + d + photos.length) % photos.length);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  });

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60) go(1);
    else if (info.offset.x > 60) go(-1);
    else if (info.offset.y > 120) onClose();
  };

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex flex-col bg-slate-950/90 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${photos.length}: ${p.caption}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="flex items-center justify-between p-3 text-white sm:p-5">
        <span className="pl-2 text-sm font-semibold text-white/80">
          {index + 1} / {photos.length}
        </span>
        <button type="button" onClick={onClose} aria-label="Close photo" autoFocus className="grid h-12 w-12 place-items-center rounded-full bg-white/15 hover:bg-white/25">
          <X className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 sm:px-20">
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={p.slug}
            src={src(p.slug, 960)}
            alt={p.alt}
            className="max-h-full max-w-full touch-pan-y rounded-2xl object-contain shadow-2xl"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            drag
            dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
            dragElastic={0.4}
            onDragEnd={onDragEnd}
            onClick={(e) => e.stopPropagation()}
          />
        </AnimatePresence>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            go(-1);
          }}
          aria-label="Previous photo"
          className="absolute left-4 hidden h-12 w-12 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25 sm:grid"
        >
          <ChevronLeft className="h-7 w-7" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            go(1);
          }}
          aria-label="Next photo"
          className="absolute right-4 hidden h-12 w-12 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25 sm:grid"
        >
          <ChevronRight className="h-7 w-7" aria-hidden="true" />
        </button>
      </div>

      <div className="px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 text-center text-white" onClick={(e) => e.stopPropagation()}>
        <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold text-white ${accent[p.accent].bg}`}>{p.category}</span>
        <p className="mt-2 font-display text-lg font-semibold">{p.caption}</p>
        <p className="mt-1 text-sm text-white/60 sm:hidden">Swipe for more · swipe down to close</p>
      </div>
    </motion.div>
  );
}

export function Gallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<number | null>(null);
  const photos = useMemo(() => (filter === "All" ? gallery : gallery.filter((g) => g.category === filter)), [filter]);
  const { ref, index, scrollTo } = useSnapCarousel(photos.length);

  // Reset the strip to the start whenever the filter changes.
  useEffect(() => {
    ref.current?.scrollTo({ left: 0 });
  }, [filter, ref]);

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="relative py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          id="gallery-title"
          eyebrow="Peek inside"
          title="Moments from our nest"
          body="Festivals, stage days, proud results and everyday joy — tap any photo to see it big."
        />

        <div role="group" aria-label="Filter photos" className="no-scrollbar -mx-5 mb-6 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
          {(["All", ...galleryCategories] as Filter[]).map((c) => {
            const sel = c === filter;
            const count = c === "All" ? gallery.length : gallery.filter((g) => g.category === c).length;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={sel}
                onClick={() => setFilter(c)}
                className={`flex min-h-[44px] shrink-0 items-center gap-2 rounded-full px-4 text-sm font-semibold transition ${
                  sel ? "bg-ink text-white shadow-md" : "bg-white/75 text-ink-soft ring-1 ring-white hover:bg-white"
                }`}
              >
                {c}
                <span className={`rounded-full px-1.5 text-xs ${sel ? "bg-white/20" : "bg-slate-100"}`}>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <Reveal>
        <div
          ref={ref}
          role="region"
          aria-roledescription="carousel"
          aria-label="School photos"
          tabIndex={0}
          className="no-scrollbar relative flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 sm:gap-6 sm:px-[max(1.5rem,calc((100vw-72rem)/2+2rem))]"
        >
          {photos.map((g, i) => (
            <figure key={g.slug} className="glass w-[78vw] max-w-sm shrink-0 snap-center p-2.5 sm:w-80 lg:w-96">
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Open photo: ${g.caption}`}
                className="group relative block aspect-[4/5] w-full overflow-hidden rounded-[1.4rem] bg-orange-50"
              >
                <img
                  src={src(g.slug, 480)}
                  srcSet={`${src(g.slug, 480)} 480w, ${src(g.slug, 960)} 960w`}
                  sizes="(min-width: 1024px) 384px, (min-width: 640px) 320px, 78vw"
                  alt={g.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/80 text-ink opacity-90 backdrop-blur-sm transition group-hover:scale-110">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold text-white ${accent[g.accent].bg}`}>{g.category}</span>
              </button>
              <figcaption className="flex items-center gap-2 px-2 pb-1.5 pt-3 font-display text-base font-semibold text-ink">
                <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${accent[g.accent].bg}`} aria-hidden="true" />
                {g.caption}
              </figcaption>
            </figure>
          ))}
        </div>
        <CarouselControls count={photos.length} index={index} onGo={scrollTo} label="photo" />
      </Reveal>

      <AnimatePresence>
        {open !== null && <Lightbox photos={photos} index={open} onClose={() => setOpen(null)} onGo={setOpen} />}
      </AnimatePresence>
    </section>
  );
}
