import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { askPortfolioAssistant, STARTER_PROMPTS, type AssistantAction } from '../data/assistant';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { EASE } from './fx';

type Msg = {
  id: number;
  role: 'bot' | 'user';
  text: string;
  actions?: AssistantAction[];
  suggestions?: string[];
};

/**
 * Custom editorial geometric bot avatar — matte obsidian, ivory eyes & burnished brass antenna.
 * Matches the site palette cleanly (no stock watermarks, no neon blue).
 */
function BotAvatar({ size = 28, pulsing = false }: { size?: number; pulsing?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden className="shrink-0">
      <line x1="20" y1="6" x2="20" y2="11" stroke="#e5132b" strokeWidth="2" strokeLinecap="round" />
      <motion.circle
        cx="20"
        cy="5"
        r="2.6"
        fill="#ff3d5a"
        animate={pulsing ? { opacity: [1, 0.4, 1], scale: [1, 1.2, 1] } : { opacity: 1 }}
        transition={{ duration: 2.2, repeat: pulsing ? Infinity : 0, ease: 'easeInOut' }}
      />
      <rect x="7" y="11" width="26" height="21" rx="8" fill="#16161d" stroke="#e5132b" strokeWidth="1.6" />
      <rect x="10.5" y="14.5" width="19" height="14" rx="5" fill="#07070a" />
      <motion.ellipse
        cx="16"
        cy="20.5"
        rx="2"
        ry="2.6"
        fill="#f4f3ef"
        animate={{ scaleY: [1, 1, 0.12, 1] }}
        transition={{ duration: 4.8, repeat: Infinity, times: [0, 0.92, 0.96, 1] }}
      />
      <motion.ellipse
        cx="24"
        cy="20.5"
        rx="2"
        ry="2.6"
        fill="#f4f3ef"
        animate={{ scaleY: [1, 1, 0.12, 1] }}
        transition={{ duration: 4.8, repeat: Infinity, times: [0, 0.92, 0.96, 1] }}
      />
      <path d="M16.5 25.2c1.1 1 5.9 1 7 0" stroke="#ff3d5a" strokeWidth="1.4" strokeLinecap="round" />
      <rect x="3.5" y="18" width="3" height="7" rx="1.5" fill="#e5132b" fillOpacity="0.85" />
      <rect x="33.5" y="18" width="3" height="7" rx="1.5" fill="#e5132b" fillOpacity="0.85" />
    </svg>
  );
}

const INITIAL_MSG: Msg = {
  id: 0,
  role: 'bot',
  text: [
    '### Hey! Welcome to Rahul’s Portfolio',
    'I’m your grounded AI guide to **Rahul Melkani** — B.Tech CSE 1st Year (2026–2030).',
    '',
    'Ask me anything about:',
    '- **Projects** — 5 shipped builds & demo videos',
    '- **Profiles** — GitHub, TryHackMe, LeetCode, GFG & Codeforces',
    '- **Credentials** — 8 verified certs, badges & Quizverse trophy',
    '- **Journey** — Skills, education, community & contact',
  ].join('\n'),
  suggestions: STARTER_PROMPTS.slice(0, 4),
};

/** Renders inline **bold**, *italic*, and `code` tokens cleanly without external markdown deps. */
function InlineText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={i} className="font-semibold text-bone">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith('`') && part.endsWith('`')) {
          return (
            <code
              key={i}
              className="whitespace-nowrap rounded bg-white/[0.08] px-1.5 py-0.5 font-mono text-[11.5px] text-crimson-2"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
          return (
            <em key={i} className="italic text-bone/90">
              {part.slice(1, -1)}
            </em>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

/** Formats bot replies with proper headings, dividers, hanging bullets, numbered pills, and generous spacing. */
function BotMessageContent({ text }: { text: string }) {
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const blocks: ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const raw = lines[i].trim();

    if (!raw) {
      i++;
      continue;
    }

    // Horizontal divider
    if (raw === '---' || raw === '———') {
      blocks.push(<hr key={`hr-${i}`} className="my-1 border-white/[0.09]" />);
      i++;
      continue;
    }

    // Heading (### Title)
    if (raw.startsWith('### ')) {
      blocks.push(
        <h4
          key={`h-${i}`}
          className="flex items-center gap-2 text-[13px] font-semibold tracking-wide text-bone"
        >
          <span className="h-3.5 w-[3px] shrink-0 rounded-full bg-crimson" aria-hidden />
          <span>
            <InlineText text={raw.slice(4)} />
          </span>
        </h4>,
      );
      i++;
      continue;
    }

    // Bullet list group (- item or • item)
    if (/^[-•]\s+/.test(raw)) {
      const items: string[] = [];
      while (i < lines.length && /^[-•]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-•]\s+/, ''));
        i++;
      }
      blocks.push(
        <ul key={`ul-${i}`} className="space-y-2 pl-0.5">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-[12.5px] leading-[1.55] text-bone/85">
              <span
                className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-crimson-2/85"
                aria-hidden
              />
              <span className="min-w-0 flex-1">
                <InlineText text={item} />
              </span>
            </li>
          ))}
        </ul>,
      );
      continue;
    }

    // Numbered list group (1. item)
    if (/^\d+\.\s+/.test(raw)) {
      const items: { num: string; body: string }[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        const m = lines[i].trim().match(/^(\d+)\.\s+(.*)$/);
        if (m) items.push({ num: m[1], body: m[2] });
        i++;
      }
      blocks.push(
        <ol key={`ol-${i}`} className="space-y-2.5">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-[12.5px] leading-[1.55] text-bone/85">
              <span className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border border-crimson/40 bg-crimson/15 font-mono text-[10px] font-semibold text-crimson-2">
                {item.num}
              </span>
              <span className="min-w-0 flex-1">
                <InlineText text={item.body} />
              </span>
            </li>
          ))}
        </ol>,
      );
      continue;
    }

    // Callout / Note line (> text)
    if (raw.startsWith('> ')) {
      blocks.push(
        <div
          key={`q-${i}`}
          className="rounded-lg border border-white/[0.08] bg-ink-2/90 px-3 py-2 text-[12px] leading-[1.55] text-mist"
        >
          <InlineText text={raw.slice(2)} />
        </div>,
      );
      i++;
      continue;
    }

    // Regular paragraph
    blocks.push(
      <p key={`p-${i}`} className="text-[12.75px] leading-[1.6] text-bone/85">
        <InlineText text={raw} />
      </p>,
    );
    i++;
  }

  return <div className="space-y-2.5">{blocks}</div>;
}

export default function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([INITIAL_MSG]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const nextId = useRef(1);
  const lastTopicRef = useRef<string | undefined>(undefined);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<number | null>(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, typing, open]);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 200);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const send = (raw: string) => {
    const q = raw.trim();
    if (!q || typing) return;
    const userMsg: Msg = { id: nextId.current++, role: 'user', text: q };
    setMessages((m) => [...m, userMsg]);
    setInput('');
    setTyping(true);

    const reply = askPortfolioAssistant(q, lastTopicRef.current);
    if (reply.topic) lastTopicRef.current = reply.topic;
    timerRef.current = window.setTimeout(() => {
      setMessages((m) => [...m, { id: nextId.current++, role: 'bot', ...reply }]);
      setTyping(false);
    }, 360);
  };

  const reset = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setTyping(false);
    lastTopicRef.current = undefined;
    setMessages([INITIAL_MSG]);
  };

  const runAction = (a: AssistantAction) => {
    if (a.section) {
      setOpen(false);
      window.setTimeout(() => scrollTo(a.section!, { offset: -64 }), 120);
    }
  };

  return (
    <>
      {/* Floating Launcher */}
      <motion.button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close portfolio assistant' : 'Ask AI about Rahul'}
        aria-expanded={open}
        initial={{ opacity: 0, y: 20, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.6, ease: EASE }}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.96 }}
        className="fixed bottom-5 right-5 z-[110] flex items-center gap-2.5 rounded-full border border-crimson/45 bg-ink-2/95 px-3.5 py-2.5 text-bone shadow-[0_14px_40px_rgba(0,0,0,0.55)] backdrop-blur-md transition-colors hover:border-crimson-2 sm:bottom-6 sm:right-6"
      >
        <BotAvatar size={28} pulsing={!open} />
        <span className="hidden pr-1 text-xs font-semibold tracking-wide text-bone sm:inline">
          {open ? 'Close' : 'Ask AI'}
        </span>
      </motion.button>

      {/* Chat Drawer */}
      <AnimatePresence>
        {open && (
          <motion.aside
            role="dialog"
            aria-label="Rahul Melkani portfolio assistant"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="fixed bottom-20 right-4 z-[110] flex h-[min(78vh,620px)] w-[min(94vw,430px)] flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-ink-2/98 shadow-[0_24px_80px_rgba(0,0,0,0.72)] backdrop-blur-md sm:bottom-[88px] sm:right-6"
          >
            {/* Header */}
            <header className="flex items-center justify-between border-b border-white/[0.08] bg-ink px-4 py-3">
              <div className="flex items-center gap-2.5">
                <BotAvatar size={30} pulsing />
                <div>
                  <p className="text-[13px] font-semibold leading-tight text-bone">Rahul&apos;s Assistant</p>
                  <p className="flex items-center gap-1.5 text-[10px] text-mist">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#6fa88f]" aria-hidden />
                    Grounded in portfolio data
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={reset}
                  title="Reset chat"
                  className="rounded-md px-2 py-1 text-[11px] font-medium text-smoke transition-colors hover:bg-white/[0.06] hover:text-bone"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close assistant"
                  className="flex h-8 w-8 items-center justify-center rounded-md text-mist transition-colors hover:bg-white/[0.06] hover:text-bone"
                >
                  ✕
                </button>
              </div>
            </header>

            {/* Messages */}
            <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  {m.role === 'user' ? (
                    <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-bone px-3.5 py-2.5 text-[13px] font-medium leading-[1.5] text-ink">
                      {m.text}
                    </div>
                  ) : (
                    <div className="w-full max-w-[94%] rounded-2xl rounded-bl-sm border border-white/[0.08] bg-ink-3/95 px-4 py-3.5 shadow-[0_8px_24px_rgba(0,0,0,0.28)]">
                      <BotMessageContent text={m.text} />
                    </div>
                  )}

                  {m.actions && m.actions.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {m.actions.map((a) =>
                        a.href ? (
                          <a
                            key={a.label}
                            href={a.href}
                            target={a.href.startsWith('http') ? '_blank' : undefined}
                            rel={a.href.startsWith('http') ? 'noreferrer' : undefined}
                            className="rounded-md border border-crimson/35 bg-crimson/10 px-2.5 py-1 text-[11px] font-semibold text-crimson-2 transition-colors hover:bg-crimson/20"
                          >
                            {a.label}
                          </a>
                        ) : (
                          <button
                            key={a.label}
                            type="button"
                            onClick={() => runAction(a)}
                            className="rounded-md border border-white/15 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-bone transition-colors hover:border-crimson/45 hover:text-crimson-2"
                          >
                            {a.label}
                          </button>
                        ),
                      )}
                    </div>
                  )}

                  {m.suggestions && m.suggestions.length > 0 && m.id === messages[messages.length - 1].id && !typing && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {m.suggestions.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => send(s)}
                          className="rounded-full border border-white/10 bg-ink px-2.5 py-1 text-[11px] text-mist transition-colors hover:border-crimson/45 hover:text-bone"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}

              {typing && (
                <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm border border-white/[0.08] bg-ink-3 px-3.5 py-3 w-fit">
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      className="h-1.5 w-1.5 rounded-full bg-crimson-2"
                      animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
                      transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
                    />
                  ))}
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-white/[0.08] bg-ink px-3 py-2.5"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills, certs..."
                className="min-w-0 flex-1 rounded-lg border border-white/10 bg-ink-2 px-3 py-2 text-[13px] text-bone placeholder:text-smoke focus:border-crimson/60 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || typing}
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-bone text-sm font-bold text-ink transition-colors hover:bg-crimson-2 disabled:opacity-35"
              >
                ↑
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
