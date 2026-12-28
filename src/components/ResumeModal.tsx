import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/portfolio';
import { useScrollLock } from '../hooks/smoothScroll';
import { EASE } from './fx';
import { ResumeSheet } from './ResumeViewer';

/** Full-screen resume viewer. Shows the PDF iframe when `profile.resumePdf` is set,
 * otherwise displays the interactive designed ResumeSheet with one-click Print / Save PDF. */
export default function ResumeModal({ onClose }: { onClose: () => void }) {
  useScrollLock(true);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[140] flex flex-col bg-black/92 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label="Resume"
    >
      <div className="gutter flex h-16 shrink-0 items-center justify-between gap-3 pt-[env(safe-area-inset-top)]">
        <p className="truncate font-display text-2xl tracking-wide text-bone">The Full Story</p>
        <div className="flex items-center gap-2">
          {profile.resumePdf ? (
            <a href={profile.resumePdf} download="Rahul_Melkani_Resume.pdf" className="rounded-md bg-bone px-4 py-2 text-xs font-bold text-ink">
              ⤓ Download PDF
            </a>
          ) : (
            <button type="button" onClick={() => window.print()} className="rounded-md bg-bone px-4 py-2 text-xs font-bold text-ink transition hover:bg-white">
              ⤓ Print / Save PDF
            </button>
          )}
          <button type="button" onClick={onClose} aria-label="Close resume" data-cursor="close" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-bone hover:bg-white/20">
            ✕
          </button>
        </div>
      </div>
      <motion.div
        className="gutter flex-1 overflow-y-auto pb-8"
        data-lenis-prevent
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        {profile.resumePdf ? (
          <iframe title="Rahul Melkani resume (PDF)" src={`${profile.resumePdf}#view=FitH`} className="h-full min-h-[75vh] w-full rounded-xl bg-white" />
        ) : (
          <div className="mx-auto max-w-4xl py-2">
            <ResumeSheet />
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
