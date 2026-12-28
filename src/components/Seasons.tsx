import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { seasons, type Episode } from '../data/portfolio';
import { useScrollLock } from '../hooks/smoothScroll';
import { EASE, SectionHeading } from './fx';
import EpisodeCard from './EpisodeCard';
import MilestoneTimeline from './MilestoneTimeline';
import { RailButtons } from './Rail';

export default function Seasons() {
  const [active, setActive] = useState(Math.max(0, seasons.length - 2));
  const [zoom, setZoom] = useState<Episode | null>(null);
  const season = seasons[active];
  const rail = useRef<HTMLDivElement>(null);

  return (
    <div className="relative overflow-hidden">
      {/* Subtle monumental year watermark (inspired by editorial magazine layout) */}
      <span
        aria-hidden
        className="text-outline pointer-events-none absolute -top-6 right-[3vw] hidden select-none font-display text-[clamp(7rem,16vw,15rem)] leading-none opacity-45 lg:block"
      >
        2026
      </span>
      <SectionHeading
        kicker={`${seasons.length} Seasons`}
        title="My Journey"
        aside={<p className="relative max-w-xs text-sm text-mist">From school topper to shipping live software in year one of B.Tech — click any photo card to enlarge.</p>}
      />

      {/* season selector */}
      <div className="rail gutter mb-8 flex gap-2 overflow-x-auto" role="tablist" aria-label="Seasons">
        {seasons.map((s, i) => (
          <button
            key={s.number}
            role="tab"
            aria-selected={i === active}
            type="button"
            onClick={() => {
              setActive(i);
              rail.current?.scrollTo({ left: 0, behavior: 'smooth' });
            }}
            className={`relative shrink-0 rounded-full px-4 py-2.5 text-left transition-colors ${i === active ? 'text-ink' : 'text-mist hover:text-bone'}`}
          >
            {i === active && <motion.span layoutId="season-pill" className="absolute inset-0 rounded-full bg-bone" transition={{ duration: 0.4, ease: EASE }} />}
            <span className="relative block text-[10px] font-bold tracking-[0.24em]">SEASON {String(s.number).padStart(2, '0')}</span>
            <span className="relative block whitespace-nowrap text-sm font-semibold">{s.title}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={season.number}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          <div className="gutter mb-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h3 className="font-display text-4xl tracking-wide text-bone sm:text-5xl">
              <span className="text-outline mr-3">S{String(season.number).padStart(2, '0')}</span>
              {season.title}
            </h3>
            <span className="text-sm text-mist">
              {season.period} · {season.episodes.length} {season.episodes.length === 1 ? 'Episode' : 'Episodes'}
            </span>
          </div>
          <p className="gutter max-w-3xl text-[15px] leading-relaxed text-bone/75">{season.synopsis}</p>

          <div className="group/rail relative">
            <div ref={rail} className="rail gutter flex snap-x snap-mandatory gap-4 overflow-x-auto py-8">
              {season.episodes.map((e, i) => (
                <EpisodeCard key={e.code} episode={e} index={i} onInspect={setZoom} />
              ))}
            </div>
            <RailButtons rail={rail} />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Animated photo lightbox for Journey episodes */}
      <AnimatePresence>
        {zoom && <EpisodeLightbox episode={zoom} onClose={() => setZoom(null)} />}
      </AnimatePresence>

      {/* Vertical scroll-driven burnished-brass timeline */}
      <MilestoneTimeline />
    </div>
  );
}

function EpisodeLightbox({ episode, onClose }: { episode: Episode; onClose: () => void }) {
  useScrollLock(true);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[150] flex items-center justify-center bg-black/92 p-4 backdrop-blur-md sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={episode.title}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close photo"
        data-cursor="close"
        className="fixed right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-lg text-bone transition-colors hover:bg-white/25 sm:right-6 sm:top-6"
      >
        ✕
      </button>

      <motion.figure
        className="max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-white/15"
        initial={{ scale: 0.94, opacity: 0, y: 14 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.96, opacity: 0 }}
        transition={{ duration: 0.28, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-center bg-[#0d0d10] p-3 sm:p-5">
          <img
            src={episode.image}
            alt={episode.imageAlt ?? episode.title}
            className="max-h-[68vh] w-auto max-w-full rounded-lg object-contain shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
          />
        </div>
        <figcaption className="border-t border-white/10 bg-ink px-5 py-4 sm:px-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-crimson-2">
            {episode.code} · {episode.runtime}
          </p>
          <p className="mt-1 font-display text-2xl tracking-wide text-bone">{episode.title}</p>
          <p className="mt-1 text-xs leading-relaxed text-mist">{episode.description}</p>
        </figcaption>
      </motion.figure>
    </motion.div>
  );
}
