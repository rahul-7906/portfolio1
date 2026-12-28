import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { achievements, certifications, type CertCategory, type Certification } from '../data/portfolio';
import { useScrollLock } from '../hooks/smoothScroll';
import { EASE, SectionHeading, Tilt } from './fx';

const FILTERS: ('All' | CertCategory)[] = ['All', 'Cybersecurity', 'Cloud & AI', 'Data', 'Awards'];

function Laurel({ side }: { side: 'l' | 'r' }) {
  return (
    <svg viewBox="0 0 30 64" className={`h-14 w-auto text-[#d4a853] ${side === 'r' ? '-scale-x-100' : ''}`} aria-hidden>
      <path d="M26 62C10 52 4 36 8 4" fill="none" stroke="currentColor" strokeWidth="1.4" />
      {[10, 18, 26, 34, 42, 50].map((y, i) => (
        <ellipse key={y} cx={i < 2 ? 9 : 8 + i * 1.6} cy={y} rx="5" ry="2.2" fill="currentColor" opacity="0.85" transform={`rotate(-40 ${8 + i * 1.6} ${y})`} />
      ))}
    </svg>
  );
}

export default function Achievements() {
  const [filter, setFilter] = useState<'All' | CertCategory>('All');
  const [selected, setSelected] = useState<Certification | null>(null);

  const visible = filter === 'All' ? certifications : certifications.filter((c) => c.category === filter);

  const openById = (id: string) => {
    const found = certifications.find((c) => c.id === id);
    if (found) setSelected(found);
  };

  return (
    <>
      <SectionHeading kicker="Awards & milestones" title="Top Moments" />

      <div className="gutter grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {achievements.map((a, i) => (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, delay: i * 0.05, ease: EASE }}
          >
            <Tilt max={6} className="group h-full rounded-2xl">
              <article className="relative flex h-full min-h-[330px] flex-col items-center overflow-hidden rounded-2xl bg-[radial-gradient(120%_80%_at_50%_0%,#1c1914,#111114_62%,#0a0a0b)] px-5 pb-6 pt-8 text-center ring-1 ring-[#d4a853]/18 transition-colors duration-300 group-hover:ring-[#d4a853]/45">
                <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d4a853]/65 to-transparent" />
                <div aria-hidden className="pointer-events-none absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(212,168,83,0.16),transparent)] transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative flex items-center gap-1">
                  <Laurel side="l" />
                  <div className="px-1">
                    <p className="text-[9px] font-bold uppercase leading-tight tracking-[0.24em] text-[#e2c27e]">{a.laurel}</p>
                  </div>
                  <Laurel side="r" />
                </div>
                <h3 className="relative mt-6 font-display text-[2.1rem] leading-[0.92] tracking-wide text-bone">{a.title}</h3>
                <p className="relative mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#d4a853]">{a.org}</p>
                <p className="relative mt-4 text-[13px] leading-relaxed text-bone/75">{a.detail}</p>
                {a.link && (
                  <a
                    href={a.link}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="link"
                    className="relative mt-auto inline-flex min-h-10 items-center gap-1 pt-5 text-xs font-semibold tracking-wide text-bone underline decoration-[#d4a853]/60 underline-offset-4 hover:decoration-[#e2c27e]"
                  >
                    Visit live site ↗
                  </a>
                )}
                {!a.link && a.certId && (
                  <button
                    type="button"
                    data-cursor="view"
                    onClick={() => openById(a.certId!)}
                    className="relative mt-auto inline-flex min-h-10 items-center gap-1 pt-5 text-xs font-semibold tracking-wide text-bone underline decoration-[#d4a853]/60 underline-offset-4 transition-colors hover:text-crimson-2 hover:decoration-[#e2c27e]"
                  >
                    View certificate ↗
                  </button>
                )}
              </article>
            </Tilt>
          </motion.div>
        ))}
      </div>

      {/* Verified Certificates & Badges Gallery */}
      <div className="gutter mt-20">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div>
            <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-crimson-2">Proof &amp; Learning</p>
            <h3 className="font-display text-[clamp(2rem,4vw,3.2rem)] leading-[0.92] tracking-wide text-bone">
              Certified <span className="text-mist">· {certifications.length} credentials</span>
            </h3>
          </div>

          {/* Animated filter tabs */}
          <div className="rail flex max-w-full gap-1.5 overflow-x-auto pb-1" role="tablist" aria-label="Filter certificates">
            {FILTERS.map((cat) => {
              const active = filter === cat;
              const count = cat === 'All' ? certifications.length : certifications.filter((c) => c.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={`relative shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${active ? 'text-ink' : 'text-mist hover:text-bone'}`}
                >
                  {active && (
                    <motion.span
                      layoutId="cert-filter-pill"
                      className="absolute inset-0 rounded-full bg-bone"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative flex items-center gap-1.5">
                    {cat}
                    <span className={`text-[10px] ${active ? 'text-ink/65' : 'text-smoke'}`}>{count}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visible.map((c, i) => (
              <motion.button
                key={c.id}
                layout
                type="button"
                data-cursor="view"
                onClick={() => setSelected(c)}
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.4, delay: Math.min(i, 5) * 0.04, ease: EASE }}
                whileHover={{ y: -4 }}
                className="group flex flex-col overflow-hidden rounded-xl bg-ink-2 text-left ring-1 ring-white/[0.09] transition-colors duration-300 hover:ring-crimson/55"
              >
                {/* Certificate thumbnail frame */}
                <div
                  className={`relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b border-white/[0.07] ${
                    c.isBadge ? 'bg-[#15151a] p-5' : 'bg-[#0e0e11] p-2'
                  }`}
                >
                  <img
                    src={c.image}
                    alt={`${c.name} — ${c.issuer}`}
                    loading="lazy"
                    className={`h-full w-full transition-transform duration-500 ease-[var(--ease-cine)] group-hover:scale-[1.045] ${
                      c.isBadge ? 'object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.45)]' : 'rounded-md object-contain'
                    }`}
                  />
                  <span className="absolute right-2.5 top-2.5 rounded-full bg-black/65 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-bone opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                    Inspect ↗
                  </span>
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-crimson-2">{c.issuer}</span>
                    <span className="shrink-0 text-[10px] text-smoke">{c.date ?? c.kind}</span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-[13.5px] font-semibold leading-snug text-bone">{c.name}</p>
                  <div className="mt-auto flex items-center justify-between pt-3 text-[11px] text-smoke">
                    <span>{c.kind}</span>
                    <span className="text-mist transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-crimson-2">→</span>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Animated Certificate Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <CertLightbox
            items={visible.some((c) => c.id === selected.id) ? visible : certifications}
            current={selected}
            onChange={setSelected}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

function CertLightbox({
  items,
  current,
  onChange,
  onClose,
}: {
  items: Certification[];
  current: Certification;
  onChange: (c: Certification) => void;
  onClose: () => void;
}) {
  useScrollLock(true);
  const idx = Math.max(0, items.findIndex((c) => c.id === current.id));
  const [dir, setDir] = useState(0);

  const prev = useCallback(() => {
    setDir(-1);
    onChange(items[(idx - 1 + items.length) % items.length]);
  }, [idx, items, onChange]);

  const next = useCallback(() => {
    setDir(1);
    onChange(items[(idx + 1) % items.length]);
  }, [idx, items, onChange]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, prev, next]);

  return (
    <motion.div
      className="fixed inset-0 z-[150] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.24 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={current.name}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close certificate"
        data-cursor="close"
        className="fixed right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/12 text-lg text-bone transition-colors hover:bg-white/22 sm:right-6 sm:top-6"
      >
        ✕
      </button>

      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous certificate"
            className="fixed left-3 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/60 text-xl text-bone backdrop-blur-sm transition-colors hover:border-crimson hover:text-crimson-2 sm:flex"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next certificate"
            className="fixed right-3 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/60 text-xl text-bone backdrop-blur-sm transition-colors hover:border-crimson hover:text-crimson-2 sm:flex"
          >
            ›
          </button>
        </>
      )}

      <motion.div
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-white/15"
        initial={{ scale: 0.94, opacity: 0, y: 16 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 10 }}
        transition={{ duration: 0.32, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden bg-[#0e0e12] p-3 sm:min-h-[420px] sm:p-6">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.img
              key={current.id}
              src={current.image}
              alt={`${current.name} — ${current.issuer}`}
              initial={{ opacity: 0, x: dir * 32, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: dir * -32, scale: 0.98 }}
              transition={{ duration: 0.28, ease: EASE }}
              className="max-h-[64vh] w-auto max-w-full rounded-lg object-contain shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
            />
          </AnimatePresence>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-ink px-5 py-4 sm:px-6">
          <div>
            <p className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-crimson-2">
              <span>{current.issuer}</span>
              <span className="text-white/25">·</span>
              <span className="text-mist">{current.kind}</span>
              {current.date && (
                <>
                  <span className="text-white/25">·</span>
                  <span className="text-smoke">{current.date}</span>
                </>
              )}
            </p>
            <h4 className="mt-1 text-base font-semibold text-bone sm:text-lg">{current.name}</h4>
            {current.credentialId && <p className="mt-0.5 text-[11px] text-smoke">Credential ID: {current.credentialId}</p>}
          </div>

          <div className="flex items-center gap-2">
            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-base text-bone sm:hidden"
                >
                  ‹
                </button>
                <span className="px-2 font-mono text-xs text-mist">
                  {idx + 1} / {items.length}
                </span>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-base text-bone sm:hidden"
                >
                  ›
                </button>
              </>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
