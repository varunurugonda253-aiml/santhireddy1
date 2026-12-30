import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ROLES } from '../data/portfolioData';

export function FlipPad() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || paused) return;
    const id = window.setInterval(() => {
      setIdx((prev) => (prev + 1) % ROLES.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [paused]);

  const current = ROLES[idx];

  const padWidths = ['9.4em', '8.7em', '7.8em', '8.2em', '9.0em'];

  return (
    <span className="cal-line">
      <button
        type="button"
        className="cal text-left"
        style={{ '--cal-w': padWidths[idx] } as React.CSSProperties}
        onClick={() => setIdx((prev) => (prev + 1) % ROLES.length)}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        aria-label={`Current focus: ${current.label} (${current.index}). Click to flip.`}
      >
        <span className="cal__body">
          <span className="cal__stand" aria-hidden="true" />
          <span className="cal__stack">
            <span className="cal__page" aria-hidden="true" />
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={current.index}
                className="cal__leaf"
                initial={{ rotateX: -95, opacity: 0.7 }}
                animate={{ rotateX: 0, opacity: 1 }}
                exit={{ rotateX: 90, opacity: 0 }}
                transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="cal__face">
                  <span className="cal__holes" aria-hidden="true">
                    {Array.from({ length: 14 }).map((_, k) => (
                      <i key={k} />
                    ))}
                  </span>
                  <span className="cal__word">{current.label}</span>
                  <span className="cal__no">{current.index}</span>
                </span>
              </motion.span>
            </AnimatePresence>
          </span>

          <span className="cal__rings" aria-hidden="true">
            {Array.from({ length: 14 }).map((_, k) => (
              <i key={k} />
            ))}
          </span>
        </span>
      </button>
    </span>
  );
}
