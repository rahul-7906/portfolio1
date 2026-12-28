import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue } from 'framer-motion';
import { codingProfiles, introSlides, profile, type IntroSlide } from '../data/portfolio';
import { useScrollLock } from '../hooks/smoothScroll';
import { useReducedMotionPref } from '../hooks/useMedia';
import { EASE } from './fx';

const SLIDE_MS = 4800;

/** Crisp visual showcase rendered on the right stage of each intro chapter using real portfolio assets. */
function SlideVisual({ visual, accent }: { visual: IntroSlide['visual']; accent: string }) {
  if (visual === 'portrait') {
    return (
      <div className="relative mx-auto flex aspect-[4/4.3] w-full max-w-[340px] items-end justify-center overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(160deg,#15151d_0%,#09090d_100%)] shadow-[0_28px_80px_rgba(0,0,0,0.65)] sm:max-w-[380px]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: `radial-gradient(65% 65% at 50% 35%, ${accent}30, transparent 70%)` }}
        />
        <motion.img
          src={profile.portrait.src}
          srcSet={profile.portrait.srcSet}
          sizes="380px"
          alt={profile.portrait.alt}
          initial={{ scale: 1.06, opacity: 0, y: 18 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="relative z-10 h-[94%] w-auto max-w-none object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_82%,transparent)]"
        />
        <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between rounded-xl border border-white/10 bg-black/65 px-3.5 py-2 backdrop-blur-md">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-crimson-2">
            B.Tech CSE · 1st Yr
          </span>
          <span className="font-mono text-[10px] text-bone/85">GEHU · 2026–2030</span>
        </div>
      </div>
    );
  }

  if (visual === 'gyansetu') {
    return (
      <div className="relative mx-auto w-full max-w-[460px]">
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="overflow-hidden rounded-2xl border border-white/12 bg-ink-2 shadow-[0_28px_80px_rgba(0,0,0,0.65)]"
        >
          <img
            src="/assets/demos/gyansetu-2-poster.jpg"
            alt="GyanSetu 2.0 live platform preview"
            className="aspect-video w-full object-cover"
          />
          <div className="flex items-center justify-between border-t border-white/[0.08] bg-black/70 px-4 py-2.5">
            <span className="font-mono text-[10.5px] font-semibold text-bone">gyansetutech.xyz</span>
            <span className="rounded-full border border-crimson/40 bg-crimson/15 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-wider text-crimson-2">
              Solo · Live
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.5, ease: EASE }}
          className="mt-3 overflow-hidden rounded-xl border border-white/15 bg-ink-2 p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
        >
          <img
            src="/assets/gyansetu-web-analytics.webp"
            alt="Cloudflare Web Analytics proof showing 1k+ page views and 574 visits"
            className="w-full rounded-lg object-cover"
          />
          <div className="flex items-center justify-between px-2 pb-0.5 pt-1.5 font-mono text-[9.5px] text-mist">
            <span>Cloudflare Web Analytics (15d)</span>
            <span className="font-semibold text-bone">1k+ Views · 574 Visits</span>
          </div>
        </motion.div>
      </div>
    );
  }

  if (visual === 'linkpulse') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="mx-auto w-full max-w-[460px] overflow-hidden rounded-2xl border border-white/12 bg-ink-2 shadow-[0_28px_80px_rgba(0,0,0,0.65)]"
      >
        <img
          src="/assets/demos/linkpulse-poster.jpg"
          alt="LinkPulse hackathon demo preview"
          className="aspect-video w-full object-cover"
        />
        <div className="grid grid-cols-3 gap-px border-t border-white/[0.08] bg-white/[0.08] text-center">
          {[
            ['Filter', 'Ghost Clicks'],
            ['Security', 'Passphrase'],
            ['Export', 'PNG QR'],
          ].map(([k, v]) => (
            <div key={k} className="bg-ink-2 px-3 py-2.5">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-smoke">{k}</p>
              <p className="mt-0.5 text-[11.5px] font-semibold text-bone">{v}</p>
            </div>
          ))}
        </div>
      </motion.div>
    );
  }

  if (visual === 'builds') {
    const cards = [
      { title: 'GyanSetu 1.0', tag: 'MAJOR BUILD', desc: 'Multi-user code editor, whiteboard & 2× credit ledger on Vercel.', color: '#4cc9ff' },
      { title: 'FocusFlow', tag: '100% SOLO', desc: 'Zero-dependency Pomodoro, ambient sound, top-3 tasks & scratchpad.', color: '#46e3a8' },
      { title: 'JS Core Suite', tag: '100% SOLO', desc: 'Cricket Game, dynamic To-Do List & Functional Calculator.', color: '#ffb547' },
    ];
    return (
      <div className="mx-auto w-full max-w-[430px] space-y-3">
        {cards.map((c, idx) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.14 + idx * 0.1, duration: 0.45, ease: EASE }}
            className="flex items-start justify-between gap-4 rounded-xl border border-white/10 bg-[linear-gradient(155deg,#14141c_0%,#0c0c11_100%)] p-4 text-left shadow-[0_14px_36px_rgba(0,0,0,0.45)]"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full" style={{ background: c.color }} aria-hidden />
                <h3 className="font-display text-2xl leading-none tracking-wide text-bone">{c.title}</h3>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-mist">{c.desc}</p>
            </div>
            <span
              className="shrink-0 rounded-full border px-2 py-0.5 font-mono text-[9px] font-semibold tracking-wider"
              style={{ borderColor: `${c.color}55`, background: `${c.color}18`, color: c.color }}
            >
              {c.tag}
            </span>
          </motion.div>
        ))}
      </div>
    );
  }

  if (visual === 'awards') {
    return (
      <div className="relative mx-auto flex h-[300px] w-full max-w-[440px] items-center justify-center sm:h-[340px]">
        <motion.div
          initial={{ opacity: 0, x: -30, rotate: -10 }}
          animate={{ opacity: 1, x: -36, rotate: -7 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="absolute w-[62%] overflow-hidden rounded-xl border border-white/15 bg-ink-2 p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
        >
          <img
            src="/assets/certs/innovista-2026-hackathon.webp"
            alt="Innovista 2026 36-Hour Hackathon Certificate"
            className="aspect-[4/3] w-full rounded-lg object-cover"
          />
          <p className="mt-1.5 px-1 text-center font-mono text-[9.5px] text-mist">Innovista 36-Hr Hackathon</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30, rotate: 8, y: 12 }}
          animate={{ opacity: 1, x: 40, rotate: 5, y: 14 }}
          transition={{ delay: 0.16, duration: 0.55, ease: EASE }}
          className="relative z-10 w-[64%] overflow-hidden rounded-xl border border-[#ffb547]/45 bg-ink-2 p-1.5 shadow-[0_28px_70px_rgba(0,0,0,0.8)]"
        >
          <img
            src="/assets/certs/quizverse-2026-trophy.webp"
            alt="Quizverse 2026 3rd Position Trophy and Certificate"
            className="aspect-[4/3] w-full rounded-lg object-cover"
          />
          <p className="mt-1.5 px-1 text-center font-mono text-[9.5px] font-semibold text-[#ffb547]">
            Quizverse 2026 · 3rd Place
          </p>
        </motion.div>
      </div>
    );
  }

  if (visual === 'certs') {
    const items = [
      { src: '/assets/certs/aws-prompt-engineering.webp', label: 'AWS Prompt Eng.' },
      { src: '/assets/certs/microsoft-azure-basics.webp', label: 'Microsoft Azure' },
      { src: '/assets/certs/ibm-bharatcares-bootcamp.webp', label: 'IBM BootCamp' },
      { src: '/assets/certs/cisco-intro-cybersecurity.webp', label: 'Cisco Cyber', badge: true },
      { src: '/assets/certs/ibm-cybersecurity-fundamentals.webp', label: 'IBM Cyber', badge: true },
      { src: '/assets/certs/ibm-data-fundamentals.webp', label: 'IBM Data', badge: true },
    ];
    return (
      <div className="mx-auto grid w-full max-w-[440px] grid-cols-3 gap-2.5 sm:gap-3">
        {items.map((item, idx) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, scale: 0.88, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.08 + idx * 0.06, duration: 0.4, ease: EASE }}
            className="overflow-hidden rounded-xl border border-white/10 bg-ink-2 p-1.5 shadow-[0_12px_30px_rgba(0,0,0,0.45)]"
          >
            <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg bg-[#0d0d13]">
              <img
                src={item.src}
                alt={item.label}
                className={item.badge ? 'h-[86%] w-[86%] object-contain' : 'h-full w-full object-cover'}
              />
            </div>
            <p className="mt-1.5 truncate text-center font-mono text-[9.5px] text-bone/80">{item.label}</p>
          </motion.div>
        ))}
      </div>
    );
  }

  if (visual === 'profiles') {
    return (
      <div className="mx-auto w-full max-w-[430px] space-y-2.5">
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {codingProfiles.map((cp, idx) => (
            <motion.div
              key={cp.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 + idx * 0.06, duration: 0.4, ease: EASE }}
              className="rounded-xl border border-white/10 bg-[linear-gradient(155deg,#15151e_0%,#0c0c12_100%)] p-3 text-left"
            >
              <span
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border font-mono text-[10px] font-bold"
                style={{ borderColor: `${cp.accent}50`, background: `${cp.accent}1a`, color: cp.accent }}
              >
                {cp.mono}
              </span>
              <p className="mt-2.5 text-[12px] font-semibold text-bone">{cp.platform}</p>
              <p className="truncate font-mono text-[9.5px] text-smoke">{cp.handle}</p>
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.42, duration: 0.45, ease: EASE }}
          className="rounded-xl border border-[#46e3a8]/30 bg-[#0b1a14]/80 px-4 py-3 text-left"
        >
          <p className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#46e3a8]">
            Gyan Setu Community · WhatsApp
          </p>
          <p className="mt-1 text-xs leading-relaxed text-bone/85">
            1,500+ learners across 11 technical tracks — learning together, sharing notes, and helping each other ship.
          </p>
        </motion.div>
      </div>
    );
  }

  // 'journey'
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, ease: EASE }}
      className="mx-auto w-full max-w-[440px] overflow-hidden rounded-2xl border border-white/12 bg-ink-2 p-2 shadow-[0_28px_80px_rgba(0,0,0,0.65)]"
    >
      <img
        src="/assets/journey/past-4-years.webp"
        alt="Past 4 Years journey collage — Head Boy, awards, certificates and Mr. SKM"
        className="aspect-[16/10] w-full rounded-xl object-cover"
      />
      <div className="flex items-center justify-between px-2.5 pb-1 pt-2.5">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-crimson-2">
          Past 4 Years → Next 4 Years
        </span>
        <span className="font-mono text-[10px] text-mist">10+ Awards · 30+ Certs</span>
      </div>
    </motion.div>
  );
}

/**
 * "▶ Play Intro": crisp portrait zoom → an 8-chapter cinematic highlight reel
 * powered by real project visuals, Cloudflare telemetry, trophies, certs & profiles.
 */
export default function PlayIntro({ onClose }: { onClose: () => void }) {
  useScrollLock(true);
  const reduced = useReducedMotionPref();
  const [phase, setPhase] = useState<'zoom' | 'reel' | 'end'>(reduced ? 'reel' : 'zoom');
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const progress = useMotionValue(0);

  useEffect(() => {
    if (phase !== 'zoom') return;
    const t = window.setTimeout(() => setPhase('reel'), 1150);
    return () => clearTimeout(t);
  }, [phase]);

  const goTo = useCallback(
    (target: number) => {
      setPhase('reel');
      setIndex(Math.max(0, Math.min(introSlides.length - 1, target)));
      progress.set(0);
    },
    [progress],
  );

  const next = useCallback(() => {
    setIndex((i) => {
      if (i >= introSlides.length - 1) {
        setPhase('end');
        return i;
      }
      return i + 1;
    });
    progress.set(0);
  }, [progress]);

  const prev = useCallback(() => {
    setIndex((i) => Math.max(0, i - 1));
    progress.set(0);
  }, [progress]);

  // One clock drives both the active progress bar and auto-advance, so pause is exact.
  useEffect(() => {
    if (phase !== 'reel' || paused) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const v = progress.get() + (now - last) / SLIDE_MS;
      last = now;
      if (v >= 1) {
        next();
        return;
      }
      progress.set(v);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase, paused, index, next, progress]);

  useEffect(() => {
    if (phase !== 'end') return;
    const t = window.setTimeout(onClose, 2600);
    return () => clearTimeout(t);
  }, [phase, onClose]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === ' ') {
        e.preventDefault();
        setPaused((p) => !p);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, next, prev]);

  const slide = introSlides[index];

  return (
    <motion.div
      className="fixed inset-0 z-[130] overflow-hidden bg-[#060609]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      role="dialog"
      aria-modal="true"
      aria-label="Intro highlight reel"
    >
      {/* Dynamic chapter ambient glow */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        animate={{
          background:
            phase === 'reel'
              ? `radial-gradient(58% 58% at 72% 46%, ${slide.accent}26, transparent 70%), radial-gradient(45% 45% at 22% 75%, rgba(229,19,43,0.14), transparent 70%)`
              : 'radial-gradient(60% 60% at 50% 45%, rgba(229,19,43,0.28), transparent 72%)',
        }}
        transition={{ duration: 0.7 }}
      />

      {/* Subtle top-bottom vignette */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(6,6,9,0.75)_0%,transparent_18%,transparent_80%,rgba(6,6,9,0.88)_100%)]"
      />

      {/* Portrait Zoom Opening */}
      {phase === 'zoom' && (
        <motion.div
          className="absolute inset-0 flex items-end justify-center"
          initial={{ scale: 1, opacity: 1 }}
          animate={{ scale: [1, 1.08, 2.3], opacity: [0.95, 1, 0] }}
          transition={{ duration: 1.15, ease: [0.7, 0, 0.2, 1], times: [0, 0.35, 1] }}
          style={{ transformOrigin: '50% 30%' }}
        >
          <img
            src={profile.portrait.src}
            srcSet={profile.portrait.srcSet}
            sizes="100vw"
            alt=""
            className="h-[88vh] w-auto max-w-none object-contain [mask-image:linear-gradient(to_bottom,black_62%,transparent)]"
          />
        </motion.div>
      )}

      {/* Top clickable chapter progress bar */}
      {phase !== 'zoom' && (
        <div className="absolute inset-x-0 top-0 z-20 px-4 pt-4 sm:px-10 sm:pt-6">
          <div className="flex gap-1.5 sm:gap-2">
            {introSlides.map((s, i) => (
              <button
                key={s.title}
                type="button"
                aria-label={`Go to chapter ${i + 1}: ${s.title}`}
                onClick={() => goTo(i)}
                className="group flex-1 py-2 text-left"
              >
                <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/15 transition-colors group-hover:bg-white/25">
                  <motion.div
                    className="h-full origin-left"
                    style={{
                      background: i <= index ? 'var(--color-crimson-2)' : 'white',
                      scaleX: i === index && phase === 'reel' ? progress : i < index || phase === 'end' ? 1 : 0,
                    }}
                  />
                </div>
                <span
                  className={`mt-1.5 hidden truncate font-mono text-[9px] uppercase tracking-[0.14em] transition-colors lg:block ${
                    i === index && phase === 'reel' ? 'font-semibold text-bone' : 'text-smoke group-hover:text-mist'
                  }`}
                >
                  {String(i + 1).padStart(2, '0')} · {s.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Stage */}
      <div className="relative z-10 flex h-full items-center justify-center overflow-y-auto px-5 pb-24 pt-20 sm:px-10 lg:px-14">
        <AnimatePresence mode="wait">
          {phase === 'reel' && (
            <motion.div
              key={index}
              className="grid w-full max-w-[1160px] items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12"
              initial={{ opacity: 0, y: 20, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.99 }}
              transition={{ duration: 0.48, ease: EASE }}
            >
              {/* Left editorial column */}
              <div className="text-center lg:text-left">
                <p className="mb-3 inline-flex items-center gap-2.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.32em] text-crimson-2 sm:text-[11px]">
                  <span className="h-px w-6 bg-crimson" aria-hidden />
                  Chapter {String(index + 1).padStart(2, '0')} · {slide.kicker}
                </p>

                <h2
                  className="font-display leading-[0.88] tracking-wide text-bone"
                  style={{ fontSize: 'clamp(2.9rem, 7vw, 6.2rem)' }}
                >
                  {slide.title}
                </h2>

                <div className="mt-5 space-y-2">
                  {slide.lines.map((l, i) => (
                    <motion.p
                      key={l}
                      className="text-[14.5px] leading-relaxed text-bone/82 sm:text-[17px]"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.14 + i * 0.1, duration: 0.42, ease: EASE }}
                    >
                      {l}
                    </motion.p>
                  ))}
                </div>

                {slide.stats && (
                  <div className="mt-6 flex flex-wrap justify-center gap-2.5 lg:justify-start">
                    {slide.stats.map((st, i) => (
                      <motion.div
                        key={st.label}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.24 + i * 0.06, duration: 0.4, ease: EASE }}
                        className="min-w-[104px] rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-left backdrop-blur-sm"
                      >
                        <p className="font-display text-2xl leading-none tracking-wide" style={{ color: slide.accent }}>
                          {st.value}
                        </p>
                        <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-mist">{st.label}</p>
                      </motion.div>
                    ))}
                  </div>
                )}

                {slide.chips && (
                  <div className="mt-5 flex flex-wrap justify-center gap-2 lg:justify-start">
                    {slide.chips.map((c, i) => (
                      <motion.span
                        key={c}
                        className="rounded-full border border-white/12 bg-black/45 px-3 py-1 text-[11px] font-medium tracking-wide text-bone/85"
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + i * 0.05 }}
                      >
                        {c}
                      </motion.span>
                    ))}
                  </div>
                )}
              </div>

              {/* Right visual showcase column */}
              <div className="flex items-center justify-center">
                <SlideVisual visual={slide.visual} accent={slide.accent} />
              </div>
            </motion.div>
          )}

          {phase === 'end' && (
            <motion.div
              key="end"
              className="text-center"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE }}
            >
              <p className="mb-3 font-mono text-[10.5px] font-semibold uppercase tracking-[0.38em] text-crimson-2">
                {profile.seriesTag}
              </p>
              <p className="font-display text-5xl tracking-[0.06em] text-bone sm:text-7xl">NOW STREAMING</p>
              <p className="mt-3 text-xs font-semibold tracking-[0.36em] text-mist">
                {profile.fullName.toUpperCase()} · B.TECH CSE 2026–2030
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-8 rounded-full bg-crimson px-6 py-3 text-xs font-bold tracking-[0.2em] text-white shadow-[0_12px_36px_rgba(229,19,43,0.4)] transition hover:bg-crimson-2"
              >
                EXPLORE PORTFOLIO →
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Controls Bar */}
      <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-between border-t border-white/[0.06] bg-black/55 px-4 py-3.5 backdrop-blur-md sm:px-10 sm:py-4">
        <div className="flex items-center gap-2">
          {phase === 'reel' && (
            <>
              <button
                type="button"
                onClick={prev}
                disabled={index === 0}
                aria-label="Previous chapter"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/18 text-base text-bone transition hover:border-crimson/60 hover:bg-white/10 disabled:cursor-default disabled:opacity-30"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Resume' : 'Pause'}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-xs text-bone transition hover:border-crimson/60 hover:bg-white/10"
              >
                {paused ? '▶' : '❚❚'}
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next chapter"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/18 text-base text-bone transition hover:border-crimson/60 hover:bg-white/10"
              >
                ›
              </button>
              <span className="ml-2 font-mono text-[11px] font-semibold tabular-nums text-bone/85">
                {String(index + 1).padStart(2, '0')}
                <span className="text-smoke"> / {String(introSlides.length).padStart(2, '0')}</span>
              </span>
            </>
          )}
          <span className="ml-4 hidden font-mono text-[10px] tracking-[0.2em] text-smoke md:block">
            SPACE · ← → · ESC
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          data-cursor="close"
          className="rounded-full bg-bone px-5 py-2.5 text-[11px] font-bold tracking-[0.18em] text-ink transition hover:bg-white"
        >
          BACK TO BROWSE
        </button>
      </div>
    </motion.div>
  );
}
