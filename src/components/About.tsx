import { motion } from 'framer-motion';
import { education, profile } from '../data/portfolio';
import { CountUp, EASE, SectionHeading, Tilt } from './fx';

export default function About() {
  const facts = [
    { k: 'Now Studying', v: 'B.Tech CSE · 1st Year', s: `${education[0].school} (${education[0].period})` },
    { k: 'Flagship Build', v: 'GyanSetu 2.0 (Solo)', s: 'gyansetutech.xyz · 1k+ views in 15d' },
    { k: 'Core Stack', v: 'JS · Node.js · Supabase', s: 'HTML5, CSS3, Tailwind, PostgreSQL, C/C++' },
    { k: 'Competitions', v: 'Innovista Finalist', s: 'Quizverse 3rd · SIH 2026 · 96% / 92.8%' },
  ];

  return (
    <>
      <SectionHeading kicker="The Pilot" title="About Me" />
      <div className="gutter grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <motion.div
          className="mx-auto w-full max-w-md lg:max-w-none"
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <Tilt max={5} className="rounded-2xl">
            <div className="relative">
              <span
                aria-hidden
                className="pointer-events-none absolute -left-3 -top-2.5 z-20 h-6 w-14 rotate-[-18deg] rounded-[2px] border border-white/10 bg-[rgba(244,241,236,0.12)] backdrop-blur-sm"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute -right-3 -top-2.5 z-20 h-6 w-14 rotate-[16deg] rounded-[2px] border border-white/10 bg-[rgba(244,241,236,0.12)] backdrop-blur-sm"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-white/12 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_28%,#5a0b1b,#14060a_62%,#07070a)]" />
                <div className="absolute inset-0 opacity-30 [background-image:repeating-linear-gradient(90deg,rgba(244,243,239,0.035)_0px,rgba(244,243,239,0.035)_1px,transparent_1px,transparent_32px)]" />
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-4 left-4 select-none font-display text-[8.5rem] leading-none tracking-[0.04em] text-bone/[0.045]"
                >
                  RM
                </span>

                <img
                  src="/assets/portrait-720.webp"
                  srcSet={profile.portrait.srcSet}
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  alt={profile.portrait.alt}
                  loading="lazy"
                  className="absolute bottom-0 left-1/2 h-[92%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom"
                />

                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/92 via-black/45 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-2">
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.28em] text-crimson-2">NOW · 2026–2030</p>
                    <p className="font-display text-3xl leading-none text-bone">{profile.displayName}</p>
                  </div>
                  <span className="rounded border border-white/30 bg-black/50 px-1.5 py-px text-[10px] font-bold text-bone backdrop-blur-sm">
                    B.Tech 1st Yr
                  </span>
                </div>
              </div>
            </div>
          </Tilt>
        </motion.div>

        <div>
          <motion.p
            className="font-serif text-[clamp(1.5rem,3vw,2.35rem)] italic leading-[1.18] text-bone"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            “{profile.intro}”
          </motion.p>
          <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-mist">
            <span>— {profile.fullName}</span>
            <span className="text-white/20">·</span>
            <span className="italic text-crimson-2/90">Consistency compounds.</span>
          </p>

          <motion.dl
            className="mt-8 grid gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-2"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.08 }}
          >
            {facts.map((f) => (
              <motion.div
                key={f.k}
                className="bg-ink-2 p-5"
                variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
              >
                <dt className="text-[10px] font-bold uppercase tracking-[0.28em] text-smoke">{f.k}</dt>
                <dd className="mt-2 text-base font-semibold text-bone">{f.v}</dd>
                <dd className="mt-0.5 text-xs text-mist">{f.s}</dd>
              </motion.div>
            ))}
          </motion.dl>

          <div className="mt-6 overflow-hidden rounded-xl border border-white/[0.08] bg-[#0e0e11] font-mono text-[12px] leading-relaxed">
            <div className="flex items-center justify-between border-b border-white/[0.06] bg-ink px-4 py-2 text-[10px] text-smoke">
              <span>rahul.config.ts</span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-white/15" />
                <span className="h-2 w-2 rounded-full bg-white/15" />
                <span className="h-2 w-2 rounded-full bg-crimson/70" />
              </span>
            </div>
            <pre className="overflow-x-auto px-4 py-3.5 text-mist">
              <code>
                <span className="text-crimson-2">const</span> <span className="text-bone">rahul</span> = {'{\n'}
                {'  '}degree: <span className="text-[#46e3a8]">&quot;B.Tech CSE · 1st Year (2026–2030)&quot;</span>,{'\n'}
                {'  '}building: [<span className="text-[#46e3a8]">&quot;GyanSetu 2.0&quot;</span>, <span className="text-[#46e3a8]">&quot;LinkPulse&quot;</span>, <span className="text-[#46e3a8]">&quot;FocusFlow&quot;</span>],{'\n'}
                {'  '}ethos: <span className="text-[#46e3a8]">&quot;Learn · Grow · Achieve&quot;</span>,{'\n'}
                {'};'}
              </code>
            </pre>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08] text-center sm:text-left">
            <div className="bg-ink px-3 py-4 sm:px-5">
              <p className="font-display text-3xl leading-none tracking-wide text-crimson-2 sm:text-4xl">
                <CountUp to={1000} suffix="+" formatComma />
              </p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-smoke">Live Views (15d)</p>
            </div>
            <div className="bg-ink px-3 py-4 sm:px-5">
              <p className="font-display text-3xl leading-none tracking-wide text-crimson-2 sm:text-4xl">
                <CountUp to={1500} suffix="+" formatComma />
              </p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-smoke">Community</p>
            </div>
            <div className="bg-ink px-3 py-4 sm:px-5">
              <p className="font-display text-3xl leading-none tracking-wide text-crimson-2 sm:text-4xl">
                <CountUp to={8} />
              </p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-smoke">Verified Certs</p>
            </div>
          </div>

          <div className="mt-6">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.28em] text-smoke">Interests</p>
            <div className="flex flex-wrap gap-2">
              {profile.interests.map((i) => (
                <span key={i} className="glass rounded-full px-3 py-1.5 text-xs font-medium text-bone">
                  {i}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
