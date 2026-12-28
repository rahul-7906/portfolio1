import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { projects, type Project, type ProofItem } from '../data/portfolio';
import { useScrollLock } from '../hooks/smoothScroll';
import { EASE, Magnetic } from './fx';
import { ProjectArt } from './Poster';

const block = {
  hidden: { opacity: 0, y: 24, filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: EASE } },
};

export default function ProjectModal({ project, onClose, onSwitch }: { project: Project; onClose: () => void; onSwitch: (p: Project) => void }) {
  useScrollLock(true);
  const scroller = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoSectionRef = useRef<HTMLElement>(null);
  const [zoomProof, setZoomProof] = useState<ProofItem | null>(null);

  const watchDemo = () => {
    videoSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.setTimeout(() => {
      videoRef.current?.play().catch(() => {
        /* autoplay blocked — user can press play */
      });
    }, 350);
  };

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomProof) setZoomProof(null);
        else onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, [onClose, zoomProof]);

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [project.id]);

  const more = projects.filter((p) => p.id !== project.id);

  return (
    <motion.div className="fixed inset-0 z-[140]" role="dialog" aria-modal="true" aria-labelledby={`title-${project.id}-modal`}>
      <motion.div
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <div ref={scroller} data-lenis-prevent className="absolute inset-0 overflow-y-auto overscroll-contain" onClick={onClose}>
        <motion.div
          className="relative mx-auto min-h-full max-w-5xl bg-ink-2 shadow-2xl sm:my-10 sm:min-h-0 sm:rounded-2xl"
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: 30, transition: { duration: 0.3 } }}
        >
          {/* billboard */}
          <div className="relative h-[52vh] min-h-[340px] overflow-hidden sm:rounded-t-2xl">
            <motion.div layoutId={`art-${project.id}`} className="absolute inset-0" transition={{ duration: 0.7, ease: EASE }}>
              <ProjectArt project={project} />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-ink-2/30 to-transparent" />
            <button
              ref={closeBtn}
              type="button"
              onClick={onClose}
              data-cursor="close"
              aria-label="Close project"
              className="absolute right-4 top-[max(1rem,env(safe-area-inset-top))] z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-lg text-bone backdrop-blur transition hover:bg-black"
            >
              ✕
            </button>
            <div className="absolute inset-x-0 bottom-0 px-5 pb-6 sm:px-10">
              <motion.p className="mb-2 flex items-center gap-2 text-[11px] font-bold tracking-[0.28em] text-crimson-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
                <span>PROJECT</span>
                {project.badge && (
                  <span className="ml-1 rounded-full bg-crimson/25 px-2.5 py-0.5 text-[9px] tracking-[0.18em] text-bone ring-1 ring-crimson-2/60">
                    {project.badge}
                  </span>
                )}
              </motion.p>
              <motion.h2
                id={`title-${project.id}-modal`}
                layoutId={`title-${project.id}`}
                className="font-display text-[clamp(2.8rem,8vw,6rem)] leading-[0.86] tracking-wide text-bone"
                transition={{ duration: 0.7, ease: EASE }}
              >
                {project.title}
              </motion.h2>
            </div>
          </div>

          <motion.div className="px-5 pb-12 sm:px-10" initial="hidden" animate="show" transition={{ staggerChildren: 0.08, delayChildren: 0.25 }}>
            <motion.div variants={block} className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-mist">
              <span className="font-semibold text-crimson-2">{project.year}</span>
              <span className="h-1 w-1 rounded-full bg-smoke" />
              <span>{project.roleLabel}</span>
              <span className="h-1 w-1 rounded-full bg-smoke" />
              <span>{project.genre}</span>
            </motion.div>

            <motion.p variants={block} className="mt-4 max-w-3xl text-lg leading-relaxed text-bone sm:text-xl">
              {project.logline}
            </motion.p>

            {(project.video || project.liveUrl || project.github || project.privateRepo) && (
              <motion.div variants={block} className="mt-6 flex flex-wrap items-center gap-3">
                {project.video && (
                  <Magnetic>
                    <button
                      type="button"
                      data-cursor="play"
                      onClick={watchDemo}
                      className="flex min-h-12 items-center gap-2 rounded-md bg-bone px-6 text-[15px] font-semibold text-ink transition-colors hover:bg-crimson-2"
                    >
                      ▶ Watch Demo{project.video.duration ? ` (${project.video.duration})` : ''}
                    </button>
                  </Magnetic>
                )}
                {project.liveUrl && (
                  <Magnetic>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="play"
                      className="flex min-h-12 items-center gap-2 rounded-md bg-crimson px-6 text-[15px] font-bold text-white transition-colors hover:bg-crimson-2"
                    >
                      Visit Live Site ↗
                    </a>
                  </Magnetic>
                )}
                {project.github ? (
                  <Magnetic>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="link"
                      className="glass flex min-h-12 items-center gap-2 rounded-md px-6 text-[15px] font-semibold text-bone transition-colors hover:border-white/30"
                    >
                      GitHub Repo ↗
                    </a>
                  </Magnetic>
                ) : (
                  project.privateRepo && (
                    <span className="glass flex min-h-12 items-center gap-2 rounded-md px-5 text-sm font-medium text-mist">
                      🔒 Private repo — live production used by real users
                    </span>
                  )
                )}
              </motion.div>
            )}

            {/* demo video */}
            {project.video && (
              <motion.section ref={videoSectionRef} variants={block} className="mt-10">
                <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-2">
                    {project.video.label}
                  </h3>
                  {project.video.duration && (
                    <span className="font-mono text-[11px] text-smoke">MP4 · {project.video.duration}</span>
                  )}
                </div>
                <div className="overflow-hidden rounded-xl border border-white/12 bg-black shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                  <video
                    ref={videoRef}
                    key={project.video.src}
                    src={project.video.src}
                    poster={project.video.poster}
                    controls
                    playsInline
                    preload="metadata"
                    className="aspect-video w-full bg-black object-contain"
                  />
                </div>
              </motion.section>
            )}

            {/* highlights */}
            <motion.section variants={block} className="mt-12">
              <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-2">Snapshot</h3>
              <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-4">
                {project.metrics.map((m, i) => (
                  <motion.div
                    key={m.label}
                    className="bg-ink p-4 sm:p-5"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + i * 0.07, duration: 0.5, ease: EASE }}
                  >
                    <p className="font-display text-4xl leading-none text-bone sm:text-5xl" style={{ color: i === 0 ? project.palette.accent : undefined }}>
                      {m.value}
                    </p>
                    <p className="mt-2 text-xs leading-snug text-mist">{m.label}</p>
                  </motion.div>
                ))}
              </div>
              {project.proof && project.proof.length > 0 && (
                <p className="mt-2.5 text-[11px] leading-relaxed text-smoke">
                  * Primary human metrics come from Cloudflare privacy-first Web Analytics (cookieless, bot-filtered). Account edge metrics include bots, scrapers, and API/asset requests.
                </p>
              )}
            </motion.section>

            {/* live analytics proof */}
            {project.proof && project.proof.length > 0 && (
              <motion.section variants={block} className="mt-12">
                <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-2">Verified Live Telemetry</h3>
                  <span className="text-[11px] text-smoke">Click any capture to enlarge</span>
                </div>
                <div className="space-y-4">
                  {project.proof.map((item) => (
                    <figure
                      key={item.image}
                      className="overflow-hidden rounded-xl bg-ink ring-1 ring-white/10 transition hover:ring-white/25"
                    >
                      <button
                        type="button"
                        data-cursor="view"
                        onClick={() => setZoomProof(item)}
                        className="group block w-full bg-white text-left"
                        aria-label={`Enlarge ${item.title}`}
                      >
                        <div className="relative overflow-hidden p-2 sm:p-3">
                          <img
                            src={item.image}
                            alt={item.alt}
                            loading="lazy"
                            className="w-full rounded-md object-contain transition-transform duration-500 group-hover:scale-[1.015]"
                          />
                        </div>
                      </button>
                      <figcaption className="flex flex-col gap-1 border-t border-white/10 bg-ink-2/90 px-4 py-3 sm:px-5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-crimson/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-crimson-2 ring-1 ring-crimson-2/40">
                            {item.badge}
                          </span>
                          <span className="text-xs font-semibold text-bone">{item.title}</span>
                        </div>
                        <p className="text-xs leading-relaxed text-mist">{item.caption}</p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </motion.section>
            )}

            <div className="mt-12 grid gap-10 lg:grid-cols-[3fr_2fr]">
              <motion.section variants={block}>
                <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-2">My Contribution</h3>
                <ul className="space-y-4">
                  {project.build.map((b) => (
                    <li key={b} className="flex gap-3 text-[15px] leading-relaxed text-bone/85">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: project.palette.accent }} />
                      {b}
                    </li>
                  ))}
                </ul>
              </motion.section>
              <div className="space-y-10">
                <motion.section variants={block}>
                  <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-2">Tech Stack</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((t) => (
                      <span key={t} className="glass rounded-full px-3 py-1.5 text-sm font-medium text-bone">
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.section>
                <motion.section variants={block}>
                  <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-2">Key Features</h3>
                  <ul className="space-y-2.5">
                    {project.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm text-bone/85">
                        <span className="text-crimson-2">✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </motion.section>
              </div>
            </div>

            {/* more like this */}
            <motion.section variants={block} className="mt-14 border-t border-white/10 pt-8">
              <h3 className="mb-4 font-sans text-lg font-semibold text-bone">More Originals</h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {more.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    data-cursor="view"
                    onClick={() => onSwitch(p)}
                    className="group relative aspect-video overflow-hidden rounded-xl text-left ring-1 ring-white/10 transition hover:ring-white/30"
                  >
                    <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                      <ProjectArt project={p} />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-mist">{p.genre}</p>
                      <p className="font-display text-3xl leading-none tracking-wide text-bone">{p.title}</p>
                    </div>
                  </button>
                ))}
              </div>
            </motion.section>
          </motion.div>
        </motion.div>
      </div>

      {/* lightbox zoom for telemetry screenshots */}
      <AnimatePresence>
        {zoomProof && (
          <motion.div
            className="fixed inset-0 z-[160] flex items-center justify-center bg-black/92 p-4 backdrop-blur-md sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomProof(null)}
            role="dialog"
            aria-modal="true"
            aria-label={zoomProof.title}
          >
            <button
              type="button"
              onClick={() => setZoomProof(null)}
              aria-label="Close enlarged image"
              data-cursor="close"
              className="fixed right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-lg text-bone transition hover:bg-white/25"
            >
              ✕
            </button>
            <motion.figure
              className="max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-white/15"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-white p-3 sm:p-4">
                <img src={zoomProof.image} alt={zoomProof.alt} className="max-h-[72vh] w-full rounded-md object-contain" />
              </div>
              <figcaption className="border-t border-white/10 px-5 py-3.5 text-xs leading-relaxed text-mist">
                <strong className="mr-2 text-bone">{zoomProof.title}</strong>
                {zoomProof.caption}
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
