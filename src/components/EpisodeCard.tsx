import { motion } from 'framer-motion';
import type { Episode } from '../data/portfolio';
import { EASE, Tilt } from './fx';
import { PosterBackdrop } from './Poster';

export default function EpisodeCard({
  episode,
  index,
  onInspect,
}: {
  episode: Episode;
  index: number;
  onInspect?: (e: Episode) => void;
}) {
  const [season, ep] = episode.code.split(' ');
  const clickable = Boolean(episode.image && onInspect);

  return (
    <motion.article
      className="w-[82vw] shrink-0 snap-start sm:w-[52vw] md:w-[38vw] lg:w-[31vw] xl:w-[27vw]"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: EASE }}
    >
      <Tilt max={5} className="group h-full rounded-xl">
        <div
          role={clickable ? 'button' : undefined}
          tabIndex={clickable ? 0 : undefined}
          data-cursor={clickable ? 'view' : undefined}
          onClick={clickable ? () => onInspect?.(episode) : undefined}
          onKeyDown={
            clickable
              ? (ev) => {
                  if (ev.key === 'Enter' || ev.key === ' ') {
                    ev.preventDefault();
                    onInspect?.(episode);
                  }
                }
              : undefined
          }
          className={`flex h-full flex-col overflow-hidden rounded-xl bg-ink-2 ring-1 ring-white/10 transition-colors duration-300 group-hover:ring-crimson/60 ${
            clickable ? 'cursor-pointer focus-ring' : ''
          }`}
        >
          <div className="relative aspect-[16/10] overflow-hidden bg-ink">
            {episode.image ? (
              <>
                <img
                  src={episode.image}
                  alt={episode.imageAlt ?? episode.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-[var(--ease-cine)] group-hover:scale-[1.06]"
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/30" />
              </>
            ) : (
              <div className="absolute inset-0 transition-transform duration-700 ease-[var(--ease-cine)] group-hover:scale-110">
                <PosterBackdrop palette={episode.palette}>
                  <span className="absolute -bottom-6 right-2 font-display text-[7.5rem] leading-none text-white/[0.09]">{ep}</span>
                </PosterBackdrop>
              </div>
            )}

            <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="rounded bg-black/65 px-2 py-0.5 text-[10px] font-bold tracking-[0.2em] text-bone backdrop-blur-sm">
                  {season}
                </span>
                <span className="text-[10px] font-bold tracking-[0.2em] text-bone/90 [text-shadow:0_1px_6px_rgba(0,0,0,0.85)]">
                  EP {ep.replace('E', '')}
                </span>
              </div>
              {episode.image && (
                <span className="rounded-full bg-black/65 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-crimson-2 backdrop-blur-sm ring-1 ring-white/15">
                  View ↗
                </span>
              )}
            </div>

            <h4 className="absolute bottom-3.5 left-3.5 right-3.5 font-display text-3xl leading-none tracking-wide text-bone [text-shadow:0_2px_14px_rgba(0,0,0,0.85)] sm:text-[2.1rem]">
              {episode.title}
            </h4>
          </div>

          <div className="flex flex-1 flex-col p-4">
            <div className="mb-2 flex items-center justify-between text-[11px] text-smoke">
              <span className="font-semibold text-crimson-2">{episode.runtime}</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 text-[10px] text-bone transition-colors group-hover:border-crimson group-hover:bg-crimson group-hover:text-ink">
                {episode.image ? '↗' : '▶'}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-bone/80">{episode.description}</p>
            <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
              {episode.tags.map((t) => (
                <span key={t} className="rounded-full border border-white/[0.06] bg-white/[0.04] px-2.5 py-1 text-[11px] text-mist">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Tilt>
    </motion.article>
  );
}
