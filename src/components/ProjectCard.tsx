import { motion } from 'framer-motion';
import type { Project } from '../data/portfolio';
import { EASE, Tilt } from './fx';
import { ProjectArt } from './Poster';

export default function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  return (
    <motion.article
      className="w-[84vw] shrink-0 snap-start sm:w-[62vw] lg:w-[46vw] xl:w-[42vw]"
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.65, delay: index * 0.06, ease: EASE }}
    >
      <Tilt max={5} className="group rounded-2xl">
        <div
          role="button"
          tabIndex={0}
          data-cursor="view"
          onClick={onOpen}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpen();
            }
          }}
          aria-label={`Open ${project.title}`}
          className="focus-ring relative aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-white/10 transition duration-500 group-hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] group-hover:ring-white/25 sm:aspect-[16/12] lg:aspect-auto lg:h-[66vh]"
        >
          <motion.div layoutId={`art-${project.id}`} className="absolute inset-0 overflow-hidden rounded-2xl">
            <div className="absolute inset-0 transition-transform duration-[1.4s] ease-[var(--ease-cine)] group-hover:scale-[1.07]">
              <ProjectArt project={project} />
            </div>
          </motion.div>

          <div className="absolute left-5 top-5 flex items-center gap-2 sm:left-7 sm:top-7">
            <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-crimson-2">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="h-3 w-px bg-white/20" aria-hidden />
            <span className="text-[10px] font-bold tracking-[0.28em] text-bone/80">PROJECT</span>
            {project.badge && (
              <span
                className={`ml-1 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[9px] font-bold tracking-[0.18em] backdrop-blur ${
                  project.privateRepo ? 'bg-crimson/25 text-bone ring-1 ring-crimson-2/60' : 'bg-black/45 text-bone/90 ring-1 ring-white/20'
                }`}
              >
                {project.privateRepo && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-crimson-2" />}
                {project.badge}
              </span>
            )}
          </div>
          <span className="absolute right-5 top-5 flex items-center gap-1.5 sm:right-7 sm:top-7">
            {project.video && (
              <span className="rounded bg-black/55 px-2 py-px text-[9px] font-bold tracking-[0.14em] text-crimson-2 backdrop-blur-sm ring-1 ring-crimson/35">
                ▶ {project.video.duration ?? 'DEMO'}
              </span>
            )}
            <span className="rounded border border-white/30 px-1.5 py-px text-[10px] font-bold text-bone">{project.year}</span>
          </span>

          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 [transform:translateZ(40px)]">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-mist">{project.genre}</p>
            <motion.h3 layoutId={`title-${project.id}`} className="font-display text-[clamp(2.4rem,5vw,4.6rem)] leading-[0.88] tracking-wide text-bone">
              {project.title}
            </motion.h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-bone/75 sm:text-[15px]">{project.logline}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.stack.map((t) => (
                <span key={t} className="rounded-full bg-black/35 px-2.5 py-1 text-[11px] font-medium text-bone/90 backdrop-blur">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <span className="flex min-h-11 items-center gap-2 rounded-md bg-bone px-5 text-sm font-bold text-ink transition group-hover:bg-white">▶ Details</span>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="link"
                  onClick={(e) => e.stopPropagation()}
                  className="flex min-h-11 items-center gap-2 rounded-md bg-crimson px-4 text-sm font-bold text-white transition-colors hover:bg-crimson-2"
                >
                  Live Demo ↗
                </a>
              )}
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="link"
                  onClick={(e) => e.stopPropagation()}
                  className="flex min-h-11 items-center gap-2 rounded-md border border-white/25 bg-black/30 px-4 text-sm font-semibold text-bone backdrop-blur transition hover:border-bone"
                >
                  GitHub ↗
                </a>
              ) : (
                project.privateRepo && (
                  <span className="flex min-h-11 items-center gap-1.5 rounded-md border border-white/15 bg-black/35 px-3.5 text-xs font-semibold text-mist backdrop-blur">
                    🔒 Private Repo
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </Tilt>
    </motion.article>
  );
}
