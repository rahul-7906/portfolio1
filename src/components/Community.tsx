import { motion } from 'framer-motion';
import { profile } from '../data/portfolio';
import { CountUp, EASE, Magnetic } from './fx';

const TRACKS = ['C / C++', 'Web Dev', 'AI', 'Cybersecurity', 'Projects', 'Industry Mentorship'];

/**
 * Editorial "Gyan Setu Community" band placed directly below Projects.
 * Authentic, grounded voice: learning together, sharing what I learn, and helping others along the way.
 */
export default function Community() {
  return (
    <section id="community" aria-labelledby="community-title" className="gutter relative py-14 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.6, ease: EASE }}
        className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[linear-gradient(135deg,#131210_0%,#111114_55%,#0d0d10_100%)] p-6 sm:p-9 lg:p-11"
      >
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-crimson/55 to-transparent" />
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(closest-side,rgba(229,19,43,0.14),transparent)]" />

        <div className="relative grid items-center gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-12">
          <div>
            <p className="mb-2 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-crimson-2">
              <span className="h-px w-6 bg-crimson/70" aria-hidden />
              Learning Together
            </p>
            <h2 id="community-title" className="font-display text-[clamp(2.1rem,4.5vw,3.6rem)] leading-[0.92] tracking-wide text-bone">
              Gyan Setu Community
            </h2>
            <p className="mt-1.5 font-serif text-lg italic text-crimson-2/90">
              1,500+ learners &amp; developers — growing side by side.
            </p>
            <p className="mt-4 max-w-2xl text-[14.5px] leading-relaxed text-mist sm:text-[15px]">
              A <span className="font-semibold text-bone">1,500+ people WhatsApp community</span> where we all learn together. I learn here too, share what I pick up along the way, and help others learn and get unstuck whenever I can — across{' '}
              <span className="font-semibold text-bone">11 focused tracks</span> covering C/C++, Web Dev, AI, Cybersecurity, Projects, and more.
            </p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {TRACKS.map((t) => (
                <span key={t} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] font-medium text-bone/85">
                  {t}
                </span>
              ))}
              <span className="rounded-full border border-crimson/30 bg-crimson/10 px-3 py-1 text-[11px] font-medium text-crimson-2">+5 more tracks</span>
            </div>
          </div>

          <div className="flex flex-col items-start gap-6 lg:items-end">
            <dl className="grid w-full grid-cols-3 gap-px overflow-hidden rounded-xl bg-white/10 text-center">
              <div className="bg-ink/85 px-2 py-4">
                <dd className="font-display text-2xl leading-none text-bone sm:text-3xl">
                  <CountUp to={1500} suffix="+" formatComma />
                </dd>
                <dt className="mt-1 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-smoke">Learners</dt>
              </div>
              <div className="bg-ink/85 px-2 py-4">
                <dd className="font-display text-2xl leading-none text-bone sm:text-3xl">
                  <CountUp to={11} />
                </dd>
                <dt className="mt-1 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-smoke">Tech Tracks</dt>
              </div>
              <div className="bg-ink/85 px-2 py-4">
                <dd className="font-display text-2xl leading-none text-bone sm:text-3xl">Daily</dd>
                <dt className="mt-1 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-smoke">Learn &amp; Share</dt>
              </div>
            </dl>
            <Magnetic>
              <a
                href={profile.links.community}
                target="_blank"
                rel="noreferrer"
                data-cursor="link"
                className="inline-flex min-h-11 items-center gap-2 rounded-md border border-white/20 bg-white/[0.04] px-5 text-[13.5px] font-semibold text-bone transition-colors hover:border-crimson hover:bg-crimson/15 hover:text-crimson-2"
              >
                Join Community on WhatsApp <span aria-hidden>→</span>
              </a>
            </Magnetic>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
