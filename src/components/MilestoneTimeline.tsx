import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { EASE } from './fx';

type Milestone = {
  date: string;
  tag: string;
  title: string;
  org: string;
  description: string;
};

const MILESTONES: Milestone[] = [
  {
    date: 'NOV 2026',
    tag: 'LIVE',
    title: 'GyanSetu 2.0 Launched Solo',
    org: 'gyansetutech.xyz · Cloudflare',
    description:
      'Built, deployed, and maintained independently — handled 1,000+ page views and 574 unique human visits in its first 15 days after launch.',
  },
  {
    date: 'OCT – NOV 2026',
    tag: 'HACKATHON',
    title: 'Innovista 2026 · 36-Hour Hackathon',
    org: 'SOE&CA · Graphic Era Hill University',
    description:
      'Competed in a 36-hour hackathon and reached the Grand Finale with a working end-to-end build alongside college developers.',
  },
  {
    date: 'OCT 2026',
    tag: 'TRAINING',
    title: 'IBM SkillsBuild Cybersecurity BootCamp',
    org: 'IBM × BharatCares',
    description:
      'Completed the 2-week intensive Cybersecurity BootCamp (Oct 5 – 19, 2026) alongside Cisco Networking Academy and IBM SkillsBuild badges.',
  },
  {
    date: 'SEP 2026',
    tag: '3RD PLACE',
    title: 'Quizverse 2026 — Podium Finish',
    org: 'Software Development Cell · GEHU Haldwani',
    description:
      'Won the 3rd Position trophy university-wide in a web development and problem-solving quiz, competing against senior batches in semester one.',
  },
  {
    date: 'AUG 2026',
    tag: 'SELECTION',
    title: 'Smart India Hackathon — Internal Round',
    org: 'Graphic Era Hill University',
    description:
      'Selected for the internal college round of SIH 2026, pitching system architecture and project proposals for real-world problem statements.',
  },
  {
    date: '2025 – 2026',
    tag: 'CLASS 12TH',
    title: '92.8% PCM · Head Boy & Student of the Year',
    org: 'S.K.M. Senior Secondary School, Haldwani',
    description:
      'Maintained a consistent 1st Rank academic trajectory while serving as School Head Boy, Class Leader, and earning Student of the Year.',
  },
  {
    date: '2023 – 2024',
    tag: 'CLASS 10TH',
    title: '96% School Topper',
    org: 'S.K.M. Senior Secondary School, Haldwani',
    description:
      'Topped Class 10th board examinations and built the discipline and competitive momentum that kickstarted my B.Tech CSE journey.',
  },
];

/**
 * Vertical animated burnished-brass timeline inspired by `cinematic-portfolio`.
 * Pure GPU `scaleY` progress spine — crisp, restrained, and zero scroll lag.
 */
export default function MilestoneTimeline() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ['start 78%', 'end 65%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div className="gutter mt-20">
      <div className="mb-14">
        <p className="mb-3 flex items-center gap-4 font-mono text-[11px] font-semibold uppercase tracking-[0.28em] text-crimson-2">
          <span>Timeline</span>
          <span className="h-px w-16 bg-gradient-to-r from-crimson/70 to-transparent" aria-hidden />
        </p>
        <h3 className="font-display text-[clamp(2.8rem,7vw,5.6rem)] leading-[0.88] tracking-[0.02em] text-bone">
          JOURNEY &amp;
          <br />
          <span className="bg-[linear-gradient(180deg,#ff8a9a_0%,#e5132b_70%,#9b0c1d_100%)] bg-clip-text text-transparent">
            MILESTONES.
          </span>
        </h3>
      </div>

      <div ref={wrapRef} className="relative max-w-4xl">
        {/* Background hairline track */}
        <div
          aria-hidden
          className="absolute bottom-2 left-[6px] top-2 w-px bg-white/[0.1] md:left-[152px]"
        />
        {/* Animated brass progress line */}
        <motion.div
          aria-hidden
          style={{ scaleY: lineScale }}
          className="absolute bottom-2 left-[6px] top-2 w-[1.5px] origin-top bg-gradient-to-b from-crimson-2 via-crimson to-crimson/40 will-change-transform md:left-[151.5px]"
        />

        <ol className="space-y-12 md:space-y-14">
          {MILESTONES.map((m, i) => (
            <motion.li
              key={m.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, delay: Math.min(i, 3) * 0.05, ease: EASE }}
              className="group relative grid grid-cols-1 gap-2 pl-9 md:grid-cols-[124px_minmax(0,1fr)] md:gap-12 md:pl-0"
            >
              {/* Date & tag (left column on desktop) */}
              <div className="md:pt-1 md:text-right">
                <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-mist">{m.date}</p>
                <p className="mt-0.5 font-mono text-[10px] tracking-[0.2em] text-smoke">{m.tag}</p>
              </div>

              {/* Node circle on the vertical spine */}
              <span
                aria-hidden
                className="absolute left-0 top-[7px] flex h-[13px] w-[13px] items-center justify-center rounded-full border border-crimson/60 bg-ink transition-all duration-300 group-hover:scale-125 group-hover:border-crimson-2 group-hover:bg-crimson/20 md:left-[146px] md:top-[9px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-crimson-2 opacity-60 transition-opacity duration-300 group-hover:opacity-100" />
              </span>

              {/* Content */}
              <div>
                <h4 className="font-display text-[clamp(1.75rem,3.4vw,2.6rem)] leading-[0.95] tracking-[0.02em] text-bone transition-colors duration-300 group-hover:text-crimson-2">
                  {m.title}
                </h4>
                <p className="mt-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.2em] text-smoke">
                  {m.org}
                </p>
                <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-mist sm:text-[14.5px]">
                  {m.description}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  );
}
