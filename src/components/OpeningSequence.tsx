import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { profile } from '../data/portfolio';
import { useReducedMotionPref } from '../hooks/useMedia';
import { EASE, Magnetic } from './fx';
import ParticleMorph from './ParticleMorph';

/**
 * Signature particle-morph opening sequence:
 * 0.0s -> Particles form "PORTFOLIO"
 * 1.9s -> Morph into "THE JOURNEY" (subtitle: JUST BEGAN · 2026–2030)
 * 3.7s -> Morph into "RAHUL MELKANI" behind the rising portrait cutout
 * 5.0s -> Tagline + ENTER button reveal
 * Unmounts cleanly once entered — zero ongoing CPU/GPU cost on the main portfolio.
 */
const STAGES = [
  { at: 0, step: 0 },
  { at: 1900, step: 1 },
  { at: 3700, step: 2 },
  { at: 5000, step: 3 },
];

export default function OpeningSequence({ onDone }: { onDone: () => void }) {
  const reduced = useReducedMotionPref();
  const [step, setStep] = useState(reduced ? 3 : 0);

  useEffect(() => {
    if (reduced) return;
    const timers = STAGES.slice(1).map(({ at, step }) =>
      window.setTimeout(() => setStep(step), at),
    );
    return () => timers.forEach(clearTimeout);
  }, [reduced]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') onDone();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onDone]);

  const morphWord = step === 0 ? 'PORTFOLIO' : step === 1 ? 'THE JOURNEY' : 'RAHUL MELKANI';
  const morphY = step >= 2 ? 0.21 : 0.44;

  return (
    <motion.div
      className="fixed inset-0 z-[120] overflow-hidden bg-[#060607]"
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.75, ease: EASE }}
      role="dialog"
      aria-label="Opening titles"
    >
      {/* Subtle misty atmospheric floor & warm brass horizon glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(65% 42% at 50% 48%, rgba(229,19,43,0.18), transparent 70%), linear-gradient(180deg, #050507 0%, #07070a 68%, #12090c 88%, #07070a 100%)',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[34vh] bg-[radial-gradient(85%_70%_at_50%_100%,rgba(244,243,239,0.065),transparent_72%)]"
      />

      {/* Interactive 60fps particle word morph (skipped automatically on reduced motion) */}
      {!reduced ? (
        <ParticleMorph text={morphWord} yRatio={morphY} />
      ) : (
        <div className="pointer-events-none absolute inset-x-0 top-[18vh] z-[2] text-center">
          <h1 className="font-display text-[clamp(3.2rem,11vw,9rem)] leading-none tracking-[0.04em] text-bone">
            {profile.fullName.toUpperCase()}
          </h1>
        </div>
      )}

      {/* Subtle contextual micro-label for each morph beat */}
      <div className="pointer-events-none absolute inset-x-0 top-[62vh] z-[3] flex justify-center px-4 text-center">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.p
              key="p0"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="font-mono text-[11px] uppercase tracking-[0.42em] text-mist"
            >
              Web &amp; Software Developer · 2026
            </motion.p>
          )}
          {step === 1 && (
            <motion.p
              key="p1"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="font-mono text-[11px] uppercase tracking-[0.42em] text-crimson-2"
            >
              Just Began · B.Tech CSE (2026–2030)
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Portrait rises crisply in front of the swirling RAHUL MELKANI particle field */}
      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] mx-auto flex h-[62vh] max-w-[740px] items-end justify-center"
        initial={{ opacity: 0, y: 42, scale: 1.03 }}
        animate={step >= 2 ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 42, scale: 1.03 }}
        transition={{ duration: 1.1, ease: EASE }}
      >
        <img
          src={profile.portrait.src}
          srcSet={profile.portrait.srcSet}
          sizes="(max-width: 768px) 100vw, 780px"
          alt={profile.portrait.alt}
          className="h-full w-auto max-w-none object-contain object-bottom [filter:saturate(0.84)_contrast(1.06)_brightness(0.96)] [mask-image:linear-gradient(to_bottom,black_66%,transparent_98%)]"
        />
      </motion.div>

      {/* Bottom readability vignette */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-44 bg-gradient-to-t from-black via-black/65 to-transparent"
      />

      {/* Minimalist bottom metadata corners + Enter CTA */}
      <div className="absolute inset-x-0 bottom-0 z-[10] flex flex-col items-center gap-4 px-6 pb-8 text-center sm:flex-row sm:items-end sm:justify-between sm:px-10 sm:pb-9 sm:text-left">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={step >= 3 ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="hidden sm:block"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-smoke">
            {profile.fullName}
          </p>
          <p className="mt-1 text-sm font-medium text-bone">
            Web &amp; Software Developer
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={step >= 3 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <Magnetic>
            <button
              type="button"
              data-cursor="play"
              onClick={onDone}
              tabIndex={step >= 3 ? 0 : -1}
              className="group flex items-center gap-2.5 rounded-full bg-bone px-8 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-ink transition-colors hover:bg-crimson-2"
            >
              <span className="transition-transform group-hover:translate-x-0.5">▶</span> Enter Portfolio
            </button>
          </Magnetic>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={step >= 3 ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="hidden text-right sm:block"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-smoke">
            B.Tech CSE · 1st Year
          </p>
          <p className="mt-1 text-sm font-medium text-bone">
            Haldwani — 2026–2030
          </p>
        </motion.div>
      </div>

      {/* Beat progress dots (top-left) + Skip Intro (top-right) */}
      <div className="pointer-events-none absolute left-6 top-7 z-[10] flex items-center gap-2 sm:left-10">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`block h-[2px] rounded-full transition-all duration-500 ${
              step === i || (step === 3 && i === 2)
                ? 'w-7 bg-crimson-2'
                : 'w-2.5 bg-white/25'
            }`}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={onDone}
        className="absolute right-5 top-5 z-[10] rounded-full border border-white/20 bg-black/40 px-4 py-2 font-sans text-[11px] font-semibold tracking-[0.2em] text-mist backdrop-blur-sm transition-colors hover:border-white/50 hover:text-bone sm:right-8 sm:top-6"
      >
        SKIP INTRO
      </button>
    </motion.div>
  );
}
