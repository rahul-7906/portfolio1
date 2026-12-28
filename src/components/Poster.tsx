import type { ReactNode } from 'react';
import type { Palette, Project } from '../data/portfolio';

/**
 * Generated "key art" for thumbnails — layered gradients, light falloff and a motif.
 * Every card is art-directed from its palette with crisp architectural SVG graphics.
 */
export function PosterBackdrop({ palette, children, className = '' }: { palette: Palette; children?: ReactNode; className?: string }) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(120% 90% at 85% 10%, ${palette.via} 0%, transparent 60%),
          radial-gradient(90% 80% at 0% 100%, ${palette.from} 0%, transparent 70%),
          linear-gradient(160deg, ${palette.from} 0%, ${palette.to} 100%)`,
      }}
    >
      <div
        aria-hidden
        className="absolute -right-1/4 -top-1/3 h-[140%] w-[70%] rotate-[18deg] opacity-32"
        style={{ background: `linear-gradient(90deg, transparent, ${palette.accent}40 45%, ${palette.accent}40 55%, transparent)` }}
      />
      <div aria-hidden className="absolute inset-0 opacity-[0.18] [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_4px)]" />
      {children}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent" />
    </div>
  );
}

/** Motif illustrations for each Original, built from each project's real theme. */
export function ProjectArt({ project, className = '' }: { project: Project; className?: string }) {
  const a = project.palette.accent;
  return (
    <PosterBackdrop palette={project.palette} className={className}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id={`g-${project.id}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={a} stopOpacity="0.52" />
            <stop offset="100%" stopColor={a} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="290" cy="115" r="135" fill={`url(#g-${project.id})`} />

        {/* GyanSetu 2.0: Live orbital network + production pulse */}
        {project.motif === 'live' && (
          <g fill="none" stroke={a}>
            <circle cx="290" cy="112" r="92" strokeWidth="1" strokeOpacity="0.22" strokeDasharray="4 6" />
            <circle cx="290" cy="112" r="62" strokeWidth="1.5" strokeOpacity="0.45" />
            <circle cx="290" cy="112" r="32" strokeWidth="2" strokeOpacity="0.85" />
            <circle cx="290" cy="112" r="9" fill={a} fillOpacity="0.9" stroke="none" />
            {[
              [228, 70],
              [352, 76],
              [344, 158],
              [232, 160],
              [290, 22],
            ].map(([x, y], i) => (
              <g key={i}>
                <line x1="290" y1="112" x2={x} y2={y} strokeWidth="1.2" strokeOpacity="0.4" />
                <circle cx={x} cy={y} r="6" fill={a} fillOpacity={i % 2 === 0 ? '0.8' : '0.35'} strokeWidth="1.4" />
              </g>
            ))}
            <text x="290" y="232" textAnchor="middle" fill={a} stroke="none" fontSize="11" fontWeight="700" letterSpacing="4" opacity="0.65">
              2.0
            </text>
          </g>
        )}

        {/* LinkPulse: Linked rings + live heartbeat pulse waveform */}
        {project.motif === 'pulse' && (
          <g fill="none" stroke={a}>
            <circle cx="290" cy="112" r="88" strokeWidth="1" strokeOpacity="0.22" />
            <circle cx="290" cy="112" r="56" strokeWidth="1.5" strokeOpacity="0.45" />
            <rect x="234" y="88" width="112" height="48" rx="24" strokeWidth="2.4" strokeOpacity="0.88" fill={a} fillOpacity="0.1" />
            <path
              d="M250 112 h18 l8 -18 l12 36 l10 -26 l6 8 h36"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeOpacity="0.95"
            />
            {[
              [222, 188, 72],
              [256, 206, 108],
            ].map(([x, y, w], i) => (
              <rect key={i} x={x} y={y} width={w} height="8" rx="4" fill={a} fillOpacity={0.28 - i * 0.1} stroke="none" />
            ))}
          </g>
        )}

        {/* GyanSetu v1: Synchronized code editor + whiteboard + double-entry ledger */}
        {project.motif === 'collab' && (
          <g fill="none" stroke={a}>
            <rect x="190" y="48" width="166" height="106" rx="10" strokeWidth="1.8" strokeOpacity="0.8" />
            <line x1="190" y1="70" x2="356" y2="70" strokeWidth="1.2" strokeOpacity="0.4" />
            <circle cx="204" cy="59" r="3" fill={a} stroke="none" fillOpacity="0.8" />
            <circle cx="215" cy="59" r="3" fill={a} stroke="none" fillOpacity="0.45" />
            <circle cx="226" cy="59" r="3" fill={a} stroke="none" fillOpacity="0.25" />
            {[0, 1, 2, 3].map((r) => (
              <line key={r} x1="206" x2={240 + (r % 3) * 32} y1={88 + r * 14} y2={88 + r * 14} strokeWidth="3" strokeLinecap="round" strokeOpacity={0.35 + r * 0.14} />
            ))}
            <g transform="translate(216 178)">
              <rect x="0" y="0" width="46" height="32" rx="6" strokeWidth="1.6" strokeOpacity="0.7" />
              <path d="M46 16 h32" strokeWidth="1.8" strokeDasharray="5 4" />
              <rect x="78" y="0" width="46" height="32" rx="6" strokeWidth="1.6" fill={a} fillOpacity="0.18" />
              <path d="M23 11 v10 M18 16 h10" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M96 16 h10" strokeWidth="1.8" strokeLinecap="round" />
            </g>
          </g>
        )}

        {/* FocusFlow: Pomodoro precision ring + ambient sound waves */}
        {project.motif === 'focus' && (
          <g fill="none" stroke={a}>
            <circle cx="290" cy="108" r="70" strokeWidth="1.4" strokeOpacity="0.25" />
            <path d="M290 38 A70 70 0 1 1 226 136" strokeWidth="5" strokeLinecap="round" strokeOpacity="0.88" />
            <circle cx="290" cy="108" r="46" strokeWidth="1" strokeOpacity="0.35" strokeDasharray="3 5" />
            <path d="M290 108 L290 68" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.85" />
            <circle cx="290" cy="108" r="5" fill={a} stroke="none" />
            {[12, 26, 40, 22, 34, 18, 28, 14].map((h, i) => (
              <rect key={i} x={218 + i * 19} y={222 - h} width="6" height={h} rx="3" fill={a} fillOpacity={0.25 + (i % 3) * 0.22} stroke="none" />
            ))}
          </g>
        )}

        {/* JS Core Suite: Modular arcade tiles (game, tasks, calculator) */}
        {project.motif === 'suite' && (
          <g fill="none" stroke={a}>
            <rect x="200" y="52" width="76" height="76" rx="14" strokeWidth="1.8" strokeOpacity="0.85" fill={a} fillOpacity="0.12" />
            <circle cx="238" cy="90" r="18" strokeWidth="2" />
            <path d="M229 81 l18 18" strokeWidth="2" strokeLinecap="round" />

            <rect x="290" y="52" width="76" height="76" rx="14" strokeWidth="1.6" strokeOpacity="0.6" />
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <circle cx="308" cy={72 + i * 18} r="4" fill={a} fillOpacity={i === 0 ? 0.9 : 0.3} stroke="none" />
                <line x1="320" x2="352" y1={72 + i * 18} y2={72 + i * 18} strokeWidth="2.4" strokeLinecap="round" strokeOpacity="0.6" />
              </g>
            ))}

            <rect x="200" y="142" width="166" height="76" rx="14" strokeWidth="1.6" strokeOpacity="0.5" />
            {[0, 1, 2, 3].map((c) => (
              <rect key={c} x={216 + c * 36} y={162} width="24" height="16" rx="4" fill={a} fillOpacity={c === 3 ? 0.65 : 0.18} strokeWidth="1" strokeOpacity="0.5" />
            ))}
            {[0, 1, 2, 3].map((c) => (
              <rect key={`b-${c}`} x={216 + c * 36} y={186} width="24" height="16" rx="4" fill={a} fillOpacity="0.14" strokeWidth="1" strokeOpacity="0.35" />
            ))}
          </g>
        )}
      </svg>
    </PosterBackdrop>
  );
}

/** Small refined editorial mark used in the nav and on cards. */
export function SeriesMark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 24 32" className="h-[1.05em] w-auto" aria-hidden>
        <path
          d="M5 27V5h8.2c4.4 0 7.1 2.4 7.1 6.3 0 3.1-1.8 5.2-4.7 6L20.6 27h-4.9l-4.2-8.4H9.4V27H5zm4.4-12.2h3.7c2 0 3.1-1.1 3.1-2.8 0-1.8-1.1-2.8-3.1-2.8H9.4v5.6z"
          fill="#d4a853"
        />
      </svg>
      <span className="h-[0.75em] w-px bg-white/15" aria-hidden />
      <span className="font-sans text-[0.58em] font-semibold tracking-[0.38em] text-mist">SERIES</span>
    </span>
  );
}
