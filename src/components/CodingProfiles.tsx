import { motion } from 'framer-motion';
import { codingProfiles } from '../data/portfolio';
import { EASE, Tilt } from './fx';

/**
 * Editorial row of competitive programming & DSA profiles placed directly beneath Skills.
 * Clean monochrome-obsidian styling with subtle per-platform mineral accents (zero neon).
 */
export default function CodingProfiles() {
  return (
    <div className="gutter mt-16">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-white/[0.08] pb-4">
        <div>
          <p className="mb-1 flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-crimson-2">
            <span className="h-px w-6 bg-crimson/70" aria-hidden />
            Code, Labs &amp; Problem Solving
          </p>
          <h3 className="font-display text-[clamp(1.8rem,3.6vw,2.8rem)] leading-[0.94] tracking-wide text-bone">
            Coding Profiles
          </h3>
        </div>
        <p className="text-xs text-smoke">Open source, security labs &amp; DSA practice</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {codingProfiles.map((cp, i) => (
          <motion.div
            key={cp.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
          >
            <Tilt max={6} className="group h-full rounded-xl">
              <a
                href={cp.url}
                target="_blank"
                rel="noreferrer"
                data-cursor="link"
                className="relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.09] bg-ink-2 p-5 transition-colors duration-300 hover:border-white/25"
              >
                {/* Soft subtle radial corner tint */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: `radial-gradient(closest-side, ${cp.accent}24, transparent)` }}
                />

                {/* Top accent line */}
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-[1.5px] origin-left scale-x-0 transition-transform duration-500 ease-[var(--ease-cine)] group-hover:scale-x-100"
                  style={{ background: cp.accent }}
                />

                <div className="relative flex items-start justify-between gap-3">
                  <span
                    className="flex h-11 min-w-11 items-center justify-center rounded-lg px-2 font-display text-xl tracking-wide"
                    style={{
                      background: `${cp.accent}18`,
                      color: cp.accent,
                      boxShadow: `inset 0 0 0 1px ${cp.accent}45`,
                    }}
                  >
                    {cp.mono}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-xs text-mist transition-all duration-300 group-hover:border-white/30 group-hover:text-bone group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    ↗
                  </span>
                </div>

                <div className="relative mt-6">
                  <p className="font-display text-2xl leading-none tracking-wide text-bone">{cp.platform}</p>
                  <p className="mt-1 font-mono text-[11.5px]" style={{ color: cp.accent }}>
                    {cp.handle}
                  </p>
                  <p className="mt-2.5 text-xs text-mist">{cp.focus}</p>
                </div>
              </a>
            </Tilt>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
