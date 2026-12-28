import { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { profile, projects } from '../data/portfolio';
import { useFinePointer } from '../hooks/useMedia';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { EASE, Magnetic, Particles } from './fx';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.12 } } };
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
};

export default function Hero({ onPlay, onResume }: { onPlay: () => void; onResume: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const fine = useFinePointer();
  const { scrollTo } = useSmoothScroll();

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-20%']);
  const fade = useTransform(scrollYProgress, [0, 0.78], [1, 0]);

  // subtle desktop pointer parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 70, damping: 22 });
  const py = useSpring(my, { stiffness: 70, damping: 22 });
  const imgShiftX = useTransform(px, [-1, 1], [-8, 8]);
  const chipX = useTransform(px, [-1, 1], [12, -12]);
  const chipY = useTransform(py, [-1, 1], [8, -8]);

  const meta = ['2026 – 2030', 'B.Tech CSE · GEHU', `${projects.length} Projects`, '1k+ Live Views'];

  const floating = [
    { text: 'GyanSetu 2.0', sub: '1k+ views · 574 visits', pos: 'left-[-4%] bottom-[28%] lg:left-[-8%]', depth: 0.8 },
    { text: 'Quizverse · 3rd', sub: 'Web Dev · Sem 1', pos: 'right-[0%] top-[16%] lg:right-[0%]', depth: -0.7 },
    { text: 'Innovista Finalist', sub: '36-Hr Hackathon', pos: 'right-[0%] bottom-[16%] lg:right-[2%]', depth: 0.5 },
  ];

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden border-b border-white/[0.06]"
      onPointerMove={(e) => {
        if (!fine) return;
        mx.set((e.clientX / window.innerWidth) * 2 - 1);
        my.set((e.clientY / window.innerHeight) * 2 - 1);
      }}
    >
      {/* restrained architectural lighting — soft warm alabaster/brass falloff, zero neon */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute right-[-8%] top-[-12%] h-[88vh] w-[72vw] rounded-full bg-[radial-gradient(closest-side,rgba(229,19,43,0.34),rgba(229,19,43,0.08)_52%,transparent)] lg:w-[54vw]" />
        <div className="absolute bottom-[-20%] left-[-12%] h-[65vh] w-[55vw] rounded-full bg-[radial-gradient(closest-side,rgba(90,20,120,0.22),transparent)]" />
        {/* subtle editorial vertical grid lines */}
        <div className="absolute inset-0 opacity-[0.03] [background-image:linear-gradient(90deg,#f4f3ef_1px,transparent_1px)] [background-size:20vw_100%]" />
      </div>
      <Particles count={24} color="255,90,110" className="z-[1] opacity-55" />

      {/* subtle editorial depth watermark behind portrait (inspired by magazine covers — zero lag) */}
      <span
        aria-hidden
        className="pointer-events-none absolute right-[2vw] top-[14vh] z-[1] hidden select-none font-display leading-none tracking-[0.04em] text-bone/[0.028] lg:block"
        style={{ fontSize: 'clamp(9rem, 18vw, 19rem)' }}
      >
        RAHUL
      </span>

      {/* portrait — editorial monochrome-tinted natural grading, zero glowing rings */}
      <motion.div
        className="absolute inset-x-0 top-14 z-[2] flex h-[62svh] items-end justify-center sm:h-[68svh] lg:bottom-0 lg:left-auto lg:right-[4vw] lg:top-20 lg:h-auto lg:w-[46vw] xl:right-[7vw] xl:w-[42vw]"
        style={{ y: imgY, opacity: fade }}
      >
        <motion.div
          className="relative h-full w-full lg:h-[85vh]"
          style={{ x: imgShiftX }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: EASE, delay: 0.08 }}
        >
          {/* subtle matte architectural frame + hairline offset angle behind portrait (zero neon glow) */}
          <div
            aria-hidden
            className="absolute bottom-[6%] left-1/2 hidden h-[78%] w-[74%] -translate-x-1/2 rotate-[-3deg] border border-crimson/22 lg:block"
          />
          <div
            aria-hidden
            className="absolute bottom-[6%] left-1/2 hidden h-[78%] w-[74%] -translate-x-1/2 border border-white/[0.08] bg-[linear-gradient(180deg,rgba(244,243,239,0.04)_0%,rgba(17,17,20,0.58)_58%,rgba(10,10,11,0)_100%)] lg:block"
          />
          {/* tiny editorial corner registration marks */}
          <span aria-hidden className="absolute right-[13%] top-[16%] hidden h-4 w-4 border-r border-t border-crimson/50 lg:block" />
          <span aria-hidden className="absolute bottom-[6%] left-[13%] hidden h-4 w-4 border-b border-l border-crimson/40 lg:block" />

          <img
            src={profile.portrait.src}
            srcSet={profile.portrait.srcSet}
            sizes="(max-width: 1024px) 100vw, 46vw"
            alt={profile.portrait.alt}
            className="absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 object-contain object-bottom [filter:saturate(0.84)_contrast(1.05)_brightness(0.95)] [mask-image:linear-gradient(to_bottom,black_68%,transparent_98%)]"
          />

          {/* floating minimalist editorial chips */}
          {floating.map((f, i) => (
            <FloatChip key={f.text} {...f} index={i} mx={chipX} my={chipY} />
          ))}
        </motion.div>
      </motion.div>

      {/* readability gradients */}
      <div aria-hidden className="absolute inset-x-0 top-[40svh] z-[3] h-[36svh] bg-gradient-to-b from-transparent via-ink/75 to-ink lg:hidden" />
      <div aria-hidden className="absolute inset-0 z-[3] hidden bg-[linear-gradient(90deg,var(--color-ink)_0%,rgba(10,10,11,0.82)_34%,transparent_60%)] lg:block" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 z-[3] h-40 bg-gradient-to-t from-ink to-transparent" />

      {/* editorial copy */}
      <motion.div
        className="gutter relative z-[4] flex min-h-[100svh] flex-col justify-end pb-16 pt-[52svh] sm:pb-20 lg:max-w-[54vw] lg:justify-center lg:pb-0 lg:pt-20"
        style={{ y: textY, opacity: fade }}
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={item} className="mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.26em] text-smoke">
          <span className="h-1.5 w-1.5 rounded-full bg-crimson" aria-hidden />
          <span>Haldwani, India</span>
          <span className="text-white/20">·</span>
          <span>B.Tech CSE 1st Year</span>
        </motion.div>

        <motion.h1
          variants={item}
          className="font-display leading-[0.88] tracking-[0.02em] text-bone"
          style={{ fontSize: 'clamp(3.3rem, 8.6vw, 7.8rem)' }}
        >
          <span className="shimmer-text">{profile.fullName.toUpperCase()}</span>
        </motion.h1>

        <motion.p variants={item} className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-crimson-2 sm:text-xs">
          <span className="h-px w-8 bg-crimson/70" aria-hidden />
          <span>{profile.seriesTag}</span>
          <span className="text-white/20">·</span>
          <span className="font-medium tracking-[0.22em] text-mist">Learn · Grow · Achieve</span>
        </motion.p>

        <motion.div variants={item} className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] font-medium text-mist">
          <span className="rounded border border-crimson/40 bg-crimson/10 px-2 py-0.5 text-[10px] font-semibold tracking-[0.16em] text-crimson-2">
            {profile.heroBadge}
          </span>
          {meta.map((m, i) => (
            <span key={m} className="flex items-center gap-3">
              {i > 0 && <span className="h-1 w-1 rounded-full bg-white/25" />}
              {m}
            </span>
          ))}
        </motion.div>

        <motion.p variants={item} className="mt-5 font-serif text-[clamp(1.25rem,2.2vw,1.75rem)] italic leading-snug text-bone/90">
          {profile.tagline.join('  ·  ')}
        </motion.p>

        <motion.p variants={item} className="mt-3 max-w-lg text-[15px] leading-relaxed text-mist sm:text-[15.5px]">
          {profile.intro}
        </motion.p>

        <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
          <Magnetic>
            <button
              type="button"
              data-cursor="play"
              onClick={onPlay}
              className="flex min-h-12 items-center gap-2.5 rounded-md bg-bone px-7 py-3 text-[14px] font-semibold tracking-wide text-ink transition-colors hover:bg-crimson-2 sm:px-8"
            >
              <span className="text-xs">▶</span> Play Intro
            </button>
          </Magnetic>
          <Magnetic>
            <button
              type="button"
              onClick={() => scrollTo('#originals')}
              className="glass flex min-h-12 items-center gap-2.5 rounded-md px-6 py-3 text-[14px] font-medium text-bone transition-colors hover:border-white/25 hover:bg-white/[0.08]"
            >
              View Work
            </button>
          </Magnetic>
          <Magnetic>
            <button
              type="button"
              onClick={onResume}
              className="flex min-h-12 items-center gap-2 rounded-md border border-white/15 px-5 py-3 text-[14px] font-medium text-mist transition-colors hover:border-white/35 hover:text-bone"
            >
              Resume ↗
            </button>
          </Magnetic>
        </motion.div>
      </motion.div>
    </section>
  );
}

type MV = ReturnType<typeof useTransform<number, number>>;

function FloatChip({ text, sub, pos, depth, index, mx, my }: { text: string; sub: string; pos: string; depth: number; index: number; mx: MV; my: MV }) {
  const x = useTransform(mx, (n: number) => n * depth);
  const y = useTransform(my, (n: number) => n * depth);
  return (
    <motion.div
      className={`glass absolute z-10 hidden rounded-lg px-3.5 py-2 md:block ${pos}`}
      style={{ x, y }}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.55 + index * 0.12, ease: EASE }}
    >
      <p className="text-[13px] font-semibold tracking-tight text-bone">{text}</p>
      <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-mist">{sub}</p>
    </motion.div>
  );
}
