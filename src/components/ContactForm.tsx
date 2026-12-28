import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/portfolio';
import { EASE } from './fx';

/**
 * Architectural brass-framed contact form placed directly above the centered `TO BE CONTINUED…` footer.
 * Works immediately with zero backend: opens a pre-filled mailto draft + offers one-click copy fallback.
 */
export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const n = name.trim();
    const em = email.trim();
    const msg = message.trim();
    if (!n || !em || !msg) {
      setError('Please fill in your name, email, and message.');
      return;
    }
    setError(null);
    const subject = encodeURIComponent(`Portfolio inquiry from ${n}`);
    const body = encodeURIComponent(`Name: ${n}\nReply-To: ${em}\n\n${msg}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const copyPayload = async () => {
    const formatted = `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore clipboard denial */
    }
  };

  return (
    <section id="message" aria-labelledby="contact-form-title" className="gutter relative py-20 sm:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.15fr)] lg:gap-16">
        {/* Left: Two-tone editorial heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <p className="mb-3 flex items-center gap-4 font-mono text-[11px] font-semibold uppercase tracking-[0.28em] text-crimson-2">
            <span>Get In Touch</span>
            <span className="h-px w-16 bg-gradient-to-r from-crimson/70 to-transparent" aria-hidden />
          </p>
          <h2
            id="contact-form-title"
            className="font-display text-[clamp(3rem,6.8vw,5.4rem)] leading-[0.88] tracking-[0.02em] text-bone"
          >
            SEND A
            <br />
            <span className="bg-[linear-gradient(180deg,#ff8a9a_0%,#e5132b_70%,#9b0c1d_100%)] bg-clip-text text-transparent">
              MESSAGE.
            </span>
          </h2>
          <p className="mt-5 max-w-md text-[14.5px] leading-relaxed text-mist sm:text-[15px]">
            Have an internship opportunity, a web project idea, or want to collaborate and build together? Send a direct note below — replies go straight to{' '}
            <a href={`mailto:${profile.email}`} className="text-bone underline decoration-crimson/50 underline-offset-4 hover:text-crimson-2">
              {profile.email}
            </a>
            .
          </p>
        </motion.div>

        {/* Right: Corner-ticked matte obsidian form card */}
        <motion.form
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
          className="relative rounded-lg border border-crimson/25 bg-[#0e0d0b]/95 p-6 sm:p-8"
        >
          {/* Crisp editorial corner registration brackets */}
          <span aria-hidden className="pointer-events-none absolute -left-px -top-px h-3.5 w-3.5 border-l-2 border-t-2 border-crimson-2/70" />
          <span aria-hidden className="pointer-events-none absolute -right-px -top-px h-3.5 w-3.5 border-r-2 border-t-2 border-crimson-2/70" />
          <span aria-hidden className="pointer-events-none absolute -bottom-px -left-px h-3.5 w-3.5 border-b-2 border-l-2 border-crimson-2/70" />
          <span aria-hidden className="pointer-events-none absolute -bottom-px -right-px h-3.5 w-3.5 border-b-2 border-r-2 border-crimson-2/70" />

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="cf-name" className="mb-2 block font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-crimson-2/90">
                // Name
              </label>
              <input
                id="cf-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setSent(false);
                }}
                placeholder="Enter name"
                className="w-full rounded-md border border-white/[0.1] bg-ink/90 px-4 py-3 text-sm text-bone placeholder:text-smoke transition-colors focus:border-crimson/65 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="cf-email" className="mb-2 block font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-crimson-2/90">
                // Email
              </label>
              <input
                id="cf-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSent(false);
                }}
                placeholder="Enter email"
                className="w-full rounded-md border border-white/[0.1] bg-ink/90 px-4 py-3 text-sm text-bone placeholder:text-smoke transition-colors focus:border-crimson/65 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="cf-message" className="mb-2 block font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-crimson-2/90">
              // Message
            </label>
            <textarea
              id="cf-message"
              rows={4}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                setSent(false);
              }}
              placeholder="Write your message..."
              className="w-full resize-y rounded-md border border-white/[0.1] bg-ink/90 px-4 py-3 text-sm text-bone placeholder:text-smoke transition-colors focus:border-crimson/65 focus:outline-none"
            />
          </div>

          {error && <p className="mt-3 text-xs text-crimson-2">{error}</p>}

          {sent && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-md border border-[#6fa88f]/35 bg-[#6fa88f]/10 px-3.5 py-2.5 text-xs text-bone">
              <span>✓ Email draft opened for {profile.email}.</span>
              <button
                type="button"
                onClick={copyPayload}
                className="font-mono text-[11px] font-semibold text-crimson-2 underline underline-offset-2 hover:text-bone"
              >
                {copied ? 'Copied!' : 'Copy message'}
              </button>
            </div>
          )}

          <button
            type="submit"
            data-cursor="play"
            className="group mt-6 flex min-h-12 w-full items-center justify-center gap-3 rounded-md border border-crimson/55 bg-crimson/[0.08] px-6 font-mono text-[12px] font-semibold uppercase tracking-[0.24em] text-bone transition-colors hover:border-crimson-2 hover:bg-crimson/20 hover:text-crimson-2"
          >
            <span className="h-2 w-2 rounded-full bg-crimson-2 transition-transform duration-300 group-hover:scale-125" aria-hidden />
            <span>Send Message</span>
            <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden>
              ↗
            </span>
          </button>
        </motion.form>
      </div>
    </section>
  );
}
