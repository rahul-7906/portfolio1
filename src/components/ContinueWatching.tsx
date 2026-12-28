import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { sectionMeta, type SectionId } from '../data/portfolio';
import { useWatchProgress } from '../hooks/sectionProgress';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { EASE, RevealText } from './fx';

const ICONS: Record<SectionId, ReactNode> = {
  about: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4" />
      <path d="M5 20c0-3.8 3.1-6.5 7-6.5s7 2.7 7 6.5" />
    </svg>
  ),
  originals: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="8 6 2 12 8 18" />
      <polyline points="16 6 22 12 16 18" />
      <line x1="14" y1="4" x2="10" y2="20" />
    </svg>
  ),
  journey: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="18" r="2.5" />
      <circle cx="18" cy="6" r="2.5" />
      <path d="M8.5 18H12a4 4 0 0 0 4-4v-4a2 2 0 0 1 2-2" />
    </svg>
  ),
  picks: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2.5 15.1 8.8 22 9.8 17 14.7 18.2 21.5 12 18.2 5.8 21.5 7 14.7 2 9.8 8.9 8.8 12 2.5" />
    </svg>
  ),
  skills: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <polyline points="7 10 10 12.5 7 15" />
      <line x1="12.5" y1="15" x2="16.5" y2="15" />
    </svg>
  ),
  moments: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="9" r="5" />
      <path d="M8.5 13.5 7 21l5-2.5L17 21l-1.5-7.5" />
    </svg>
  ),
  story: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="8" y1="13" x2="16" y2="13" />
      <line x1="8" y1="17" x2="13" y2="17" />
    </svg>
  ),
};

export default function ContinueWatching({ order }: { order: SectionId[] }) {
  const progress = useWatchProgress();
  const { scrollTo } = useSmoothScroll();
  const rail = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const update = () => {
      setCanLeft(el.scrollLeft > 8);
      setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const page = (dir: 1 | -1) => {
    const el = rail.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.78, behavior: 'smooth' });
  };

  return (
    <section aria-label="Explore Chapters" className="relative z-10 border-b border-white/[0.06] py-12 sm:py-16">
      <div className="gutter mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="mb-1.5 flex items-center gap-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-crimson-2">
            <span className="h-px w-6 bg-crimson" aria-hidden />
            Quick Navigation
          </p>
          <RevealText as="h2" text="Explore Chapters" className="font-display text-[clamp(2rem,4.2vw,3.1rem)] leading-[0.94] tracking-wide text-bone" />
        </div>
        <div className="hidden items-center gap-3 sm:flex">
          <span className="text-xs text-smoke">Scroll progress updates each chapter</span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Scroll chapters left"
              disabled={!canLeft}
              onClick={() => page(-1)}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-sm text-bone transition hover:border-crimson/60 hover:bg-crimson/15 disabled:cursor-default disabled:opacity-30"
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="Scroll chapters right"
              disabled={!canRight}
              onClick={() => page(1)}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-sm text-bone transition hover:border-crimson/60 hover:bg-crimson/15 disabled:cursor-default disabled:opacity-30"
            >
              ›
            </button>
          </div>
        </div>
      </div>

      <div className="relative">
        <div ref={rail} className="rail gutter flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-3 pt-1 sm:gap-4">
          {order.map((id, i) => {
            const meta = sectionMeta[id];
            const p = progress[id] ?? 0;
            const pct = Math.round(p * 100);
            const accent = meta.palette.accent;

            return (
              <motion.button
                key={id}
                type="button"
                data-cursor="play"
                onClick={() => scrollTo(`#${id}`, { offset: -64 })}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: Math.min(i, 5) * 0.05, ease: EASE }}
                whileHover={{ y: -4 }}
                className="group relative flex min-h-[156px] w-[72vw] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[linear-gradient(155deg,#121218_0%,#0c0c10_100%)] p-5 text-left transition-colors duration-300 hover:border-crimson/55 sm:w-[40vw] md:w-[29vw] lg:w-[22.5vw]"
              >
                {/* Soft corner accent tint on hover */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-20 transition-opacity duration-500 group-hover:opacity-65"
                  style={{ background: `radial-gradient(closest-side, ${accent}, transparent)` }}
                />

                {/* Top row: Icon + chapter index */}
                <div className="relative flex w-full items-center justify-between">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-lg border transition-transform duration-300 group-hover:scale-105"
                    style={{
                      background: `${accent}16`,
                      borderColor: `${accent}38`,
                      color: accent,
                    }}
                  >
                    {ICONS[id]}
                  </span>

                  <div className="flex items-center gap-2 font-mono text-[10.5px]">
                    <span className="font-semibold tracking-[0.14em] text-smoke">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span
                      className="flex h-6 w-6 items-center justify-center rounded-full border border-white/10 text-[10px] text-mist transition-all duration-300 group-hover:translate-x-0.5 group-hover:border-crimson group-hover:bg-crimson group-hover:text-white"
                      aria-hidden
                    >
                      →
                    </span>
                  </div>
                </div>

                {/* Middle: Title + always-visible metadata */}
                <div className="relative mt-5">
                  <h3 className="font-display text-[1.75rem] leading-[0.94] tracking-wide text-bone transition-colors duration-300 group-hover:text-white">
                    {meta.card}
                  </h3>
                  <p className="mt-1.5 truncate text-[12px] text-mist">{meta.meta}</p>
                </div>

                {/* Bottom integrated progress bar */}
                <div className="relative mt-4 flex items-center gap-2.5">
                  <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/[0.08]">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.max(4, pct)}%`,
                        background: p > 0.05 ? 'var(--color-crimson)' : accent,
                        opacity: p > 0.05 ? 1 : 0.45,
                      }}
                    />
                  </div>
                  <span className="font-mono text-[10px] tabular-nums text-smoke">
                    {pct > 0 ? `${pct}%` : '0%'}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
