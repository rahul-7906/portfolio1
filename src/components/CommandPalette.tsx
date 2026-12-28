import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { codingProfiles, profile, projects, sectionMeta, sectionOrder, type Project } from '../data/portfolio';
import { useScrollLock, useSmoothScroll } from '../hooks/smoothScroll';
import { EASE } from './fx';

type Item = {
  id: string;
  group: 'Sections' | 'Projects' | 'Actions';
  label: string;
  hint: string;
  run: () => void;
};

/**
 * Lightweight Ctrl+K / ⌘K command palette — classic senior developer UX with zero scroll overhead.
 */
export default function CommandPalette({
  onOpenProject,
  onOpenResume,
  onPlayIntro,
}: {
  onOpenProject: (p: Project) => void;
  onOpenResume: () => void;
  onPlayIntro: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { scrollTo } = useSmoothScroll();

  useScrollLock(open);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
        setQuery('');
        setActive(0);
      } else if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const items = useMemo<Item[]>(() => {
    const closeAnd = (fn: () => void) => () => {
      setOpen(false);
      window.setTimeout(fn, 60);
    };

    return [
      ...projects.map((p) => ({
        id: `p-${p.id}`,
        group: 'Projects' as const,
        label: p.title,
        hint: p.video ? 'Demo video + details' : 'Project details',
        run: closeAnd(() => onOpenProject(p)),
      })),
      ...sectionOrder.map((s) => ({
        id: `s-${s}`,
        group: 'Sections' as const,
        label: sectionMeta[s].card,
        hint: sectionMeta[s].nav,
        run: closeAnd(() => scrollTo(`#${s}`, { offset: -64 })),
      })),
      {
        id: 'a-intro',
        group: 'Actions',
        label: 'Play Intro Reel',
        hint: 'Highlight reel',
        run: closeAnd(onPlayIntro),
      },
      {
        id: 'a-resume',
        group: 'Actions',
        label: 'Open Resume Sheet',
        hint: 'View / Save PDF',
        run: closeAnd(onOpenResume),
      },
      {
        id: 'a-copy',
        group: 'Actions',
        label: copied ? '✓ Email Copied!' : 'Copy Email Address',
        hint: profile.email,
        run: () => {
          navigator.clipboard?.writeText(profile.email).catch(() => {});
          setCopied(true);
          window.setTimeout(() => {
            setCopied(false);
            setOpen(false);
          }, 700);
        },
      },
      {
        id: 'a-github',
        group: 'Actions',
        label: 'Open GitHub Profile ↗',
        hint: 'rahul-7906',
        run: closeAnd(() => window.open(profile.links.github, '_blank', 'noreferrer')),
      },
      {
        id: 'a-linkedin',
        group: 'Actions',
        label: 'Open LinkedIn Profile ↗',
        hint: 'in/rahulmelkani',
        run: closeAnd(() => window.open(profile.links.linkedin, '_blank', 'noreferrer')),
      },
      ...codingProfiles
        .filter((cp) => cp.id !== 'github')
        .map((cp) => ({
          id: `cp-${cp.id}`,
          group: 'Actions' as const,
          label: `${cp.platform} Profile ↗`,
          hint: cp.handle,
          run: closeAnd(() => window.open(cp.url, '_blank', 'noreferrer')),
        })),
      {
        id: 'a-community',
        group: 'Actions',
        label: 'Join Gyan Setu Community ↗',
        hint: '1,500+ learners',
        run: closeAnd(() => window.open(profile.links.community, '_blank', 'noreferrer')),
      },
    ];
  }, [onOpenProject, onOpenResume, onPlayIntro, scrollTo, copied]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return items;
    return items.filter(
      (i) => i.label.toLowerCase().includes(q) || i.hint.toLowerCase().includes(q) || i.group.toLowerCase().includes(q),
    );
  }, [items, query]);

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => (a + 1) % Math.max(1, filtered.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => (a - 1 + Math.max(1, filtered.length)) % Math.max(1, filtered.length));
    } else if (e.key === 'Enter' && filtered[active]) {
      e.preventDefault();
      filtered[active].run();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[170] flex items-start justify-center bg-black/75 px-4 pt-[14vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/[0.12] bg-ink-2/98 shadow-[0_30px_90px_rgba(0,0,0,0.7)]"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
              <span className="font-mono text-xs text-crimson-2">⌘</span>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                onKeyDown={onInputKey}
                placeholder="Jump to project, section, or action..."
                className="min-w-0 flex-1 bg-transparent text-sm text-bone placeholder:text-smoke focus:outline-none"
              />
              <kbd className="rounded border border-white/15 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-smoke">
                ESC
              </kbd>
            </div>

            <div className="max-h-[54vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-xs text-smoke">No matches found for &ldquo;{query}&rdquo;</p>
              ) : (
                filtered.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setActive(idx)}
                    onClick={item.run}
                    className={`flex w-full items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 text-left transition-colors ${
                      idx === active ? 'bg-crimson/15 text-bone' : 'text-mist hover:bg-white/[0.04]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="w-16 shrink-0 text-[9px] font-bold uppercase tracking-[0.18em] text-smoke">
                        {item.group}
                      </span>
                      <span className={`text-[13.5px] font-medium ${idx === active ? 'text-bone' : 'text-bone/85'}`}>
                        {item.label}
                      </span>
                    </span>
                    <span className="truncate text-[11px] text-smoke">{item.hint}</span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
