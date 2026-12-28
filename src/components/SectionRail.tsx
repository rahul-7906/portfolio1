import { useEffect, useState } from 'react';
import { sectionMeta, type SectionId } from '../data/portfolio';
import { useSmoothScroll } from '../hooks/smoothScroll';

/**
 * Quiet editorial vertical section indicator pinned to the right edge on wide screens.
 * Inspired by minimalist Notion/publication guides — tiny ticks that expand on the active section.
 */
export default function SectionRail({ order }: { order: SectionId[] }) {
  const [active, setActive] = useState<string>('top');
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const ids = ['top', ...order];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-42% 0px -50% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [order]);

  const items = [
    { id: 'top', label: 'Intro' },
    ...order.map((id) => ({ id, label: sectionMeta[id].nav })),
  ];

  return (
    <nav
      aria-label="Page sections"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 2xl:flex"
    >
      {items.map((item) => {
        const isActive = active === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => scrollTo(`#${item.id}`, { offset: item.id === 'top' ? 0 : -64 })}
            aria-label={`Jump to ${item.label}`}
            className="group flex items-center gap-2 py-0.5"
          >
            <span
              className={`text-[9px] font-semibold uppercase tracking-[0.22em] transition-opacity duration-200 ${
                isActive ? 'text-crimson-2 opacity-100' : 'text-smoke opacity-0 group-hover:opacity-100'
              }`}
            >
              {item.label}
            </span>
            <span
              className={`block h-[1.5px] rounded-full transition-all duration-300 ${
                isActive ? 'w-6 bg-crimson-2' : 'w-2.5 bg-white/25 group-hover:w-4 group-hover:bg-white/60'
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
