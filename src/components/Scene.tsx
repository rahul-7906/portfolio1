import { useRef, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useTrackProgress } from '../hooks/sectionProgress';
import { EASE } from './fx';

/**
 * A section of the series. Uses a single GPU-friendly reveal (no continuous scroll scaling
 * over massive multi-screen layers) and reports viewing progress for Continue Exploring.
 */
export default function Scene({ id, children, className = '' }: { id: string; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  useTrackProgress(id, ref);

  return (
    <motion.section
      id={id}
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.65, ease: EASE }}
      className={`relative scroll-mt-16 py-16 sm:py-24 ${className}`}
    >
      {children}
    </motion.section>
  );
}
