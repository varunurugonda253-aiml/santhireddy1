import { useEffect, useState } from 'react';

interface IntroLoaderProps {
  onComplete: () => void;
}

const INTRO_PILLS = [
  { label: 'Madi Reddy Sannith Reddy', bg: '#352F2C', fg: '#F3EEE9', dir: -1 },
  { label: 'Python Developer', bg: '#263959', fg: '#EFF3F8', dir: 1 },
  { label: 'Full Stack Developer', bg: '#573B4B', fg: '#F6EBF0', dir: -1 },
  { label: 'Problem Solving', bg: '#7E8D72', fg: '#141812', dir: 1 },
  { label: 'Communication Skills', bg: '#B45B2D', fg: '#FDF5F0', dir: -1 },
  { label: 'Team Management', bg: '#211F1E', fg: '#E8E4E0', dir: 1 },
];

export function IntroLoader({ onComplete }: IntroLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [visibleCount, setVisibleCount] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setVisibleCount(INTRO_PILLS.length);
      let p = 0;
      const iv = window.setInterval(() => {
        p = Math.min(100, p + 25);
        setProgress(p);
        if (p >= 100) {
          window.clearInterval(iv);
          window.setTimeout(() => {
            setExiting(true);
            window.setTimeout(onComplete, 320);
          }, 260);
        }
      }, 90);
      return () => window.clearInterval(iv);
    }

    let frame = 0;
    const start = performance.now();
    const totalMs = 1750;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / totalMs);
      const eased = 1 - Math.pow(1 - ratio, 2.2);
      const pct = Math.min(100, Math.round(eased * 100));
      setProgress(pct);
      setVisibleCount(Math.min(INTRO_PILLS.length, Math.floor(ratio * INTRO_PILLS.length) + 1));

      if (ratio < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          setExiting(true);
          window.setTimeout(onComplete, 820);
        }, 240);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onComplete]);

  const padded = String(progress).padStart(3, '0');

  return (
    <div
      className={`loader ${exiting ? 'out' : ''}`}
      role="region"
      aria-label="Portfolio intro loading"
    >
      <div className="ld__bg" />

      <div className="ld__stack" aria-hidden="true">
        {INTRO_PILLS.map((pill, idx) => (
          <div
            key={pill.label}
            className={`ld__pill ${idx < visibleCount ? 'on' : ''}`}
            style={
              {
                '--k': idx,
                '--c': pill.bg,
                '--t': pill.fg,
                '--dir': pill.dir,
                background: pill.bg,
                color: pill.fg,
              } as React.CSSProperties
            }
          >
            <span>{pill.label}</span>
          </div>
        ))}
      </div>

      <div className="ld__hud">
        <div className="ld__top">
          <span>
            <b>Madi Reddy Sannith Reddy</b> · Portfolio
          </span>
          <span>Python · Full Stack · Problem Solving · Communication · Team Management</span>
        </div>

        <div className="ld__bot">
          <div className="ld__num">
            <small>OPENING UP THE WORK</small>
            <span>{padded}</span>
          </div>
          <div>
            <div className="ld__bar">
              <i style={{ transform: `scaleX(${progress / 100})` }} />
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          setProgress(100);
          setVisibleCount(INTRO_PILLS.length);
          setExiting(true);
          window.setTimeout(onComplete, 480);
        }}
        className="sr-only focus:not-sr-only fixed bottom-6 right-6 z-10 rounded-full bg-white/15 px-4 py-2 text-xs text-white backdrop-blur"
      >
        Skip intro
      </button>
    </div>
  );
}
