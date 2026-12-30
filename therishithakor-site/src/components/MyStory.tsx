import { RotateCcw } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  OWNER_PROFILE,
  RESUME_LANGUAGES,
  STORY_CHAPTERS,
} from '../data/portfolioData';

interface MyStoryProps {
  darkMode: boolean;
}

export function MyStory({ darkMode }: MyStoryProps) {
  const secRef = useRef<HTMLElement>(null);
  const dialCanvasRef = useRef<HTMLCanvasElement>(null);
  const chapterRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const sec = secRef.current;
      if (!sec) return;
      const mid = window.innerHeight * 0.5;

      let chosen = 0;
      chapterRefs.current.forEach((el, idx) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (r.top < mid + 45) chosen = idx;
      });
      setActiveIdx(chosen);

      const firstRect = chapterRefs.current[0]?.getBoundingClientRect();
      const lastRect =
        chapterRefs.current[STORY_CHAPTERS.length - 1]?.getBoundingClientRect();
      let p = 0;
      if (firstRect && lastRect) {
        const span = Math.max(1, lastRect.top - firstRect.top);
        p = Math.min(1, Math.max(0, (mid - firstRect.top) / span));
        setScrollProgress(p);
      }

      const cv = dialCanvasRef.current;
      if (cv && window.innerWidth >= 768) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = cv.clientWidth || 480;
        const h = cv.clientHeight || 480;
        if (cv.width !== w * dpr || cv.height !== h * dpr) {
          cv.width = w * dpr;
          cv.height = h * dpr;
        }
        const ctx = cv.getContext('2d');
        if (ctx) {
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, w, h);
          const cx = w * 0.45;
          const cy = h * 0.54;
          const ink = darkMode ? '232,228,224' : '26,24,24';
          const rot = p * Math.PI * 1.4;

          ctx.strokeStyle = `rgba(${ink}, 0.08)`;
          ctx.lineWidth = 1;
          [85, 130, 178, 226].forEach((r) => {
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.stroke();
          });

          for (let i = 0; i < 48; i++) {
            const a = rot + (i / 48) * Math.PI * 2;
            const innerR = i % 4 === 0 ? 156 : 168;
            const outerR = 178;
            ctx.strokeStyle = `rgba(${ink}, ${i % 4 === 0 ? 0.16 : 0.07})`;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * innerR, cy + Math.sin(a) * innerR);
            ctx.lineTo(cx + Math.cos(a) * outerR, cy + Math.sin(a) * outerR);
            ctx.stroke();
          }
        }
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [darkMode]);

  const activeChapter = STORY_CHAPTERS[activeIdx] ?? STORY_CHAPTERS[0];
  const digits = String(activeChapter.year).split('').map(Number);

  return (
    <section
      ref={secRef}
      id="about"
      className={`story ${activeIdx === 0 ? 'is-now' : ''}`}
      data-ch={activeIdx}
      aria-labelledby="storyTitle"
    >
      <div className="story__amb" aria-hidden="true">
        {STORY_CHAPTERS.map((ch, idx) => {
          const [c1, c2] = darkMode ? ch.darkGlow : ch.lightGlow;
          const alpha = darkMode ? 0.34 : 0.6;
          return (
            <div
              key={ch.index}
              style={{
                position: 'absolute',
                inset: '-8%',
                opacity: activeIdx === idx ? 1 : 0,
                transition: 'opacity 1.1s ease',
                background: `radial-gradient(46% 54% at 0% 14%, rgba(${c1}, ${alpha}), transparent 74%), radial-gradient(42% 48% at 100% 86%, rgba(${c2}, ${
                  alpha * 0.8
                }), transparent 74%)`,
              }}
            />
          );
        })}
      </div>

      <div className="story__pin">
        <div className="shell story__stage">
          <div className="story__clock">
            <canvas
              ref={dialCanvasRef}
              className="pointer-events-none hidden md:block absolute -left-24 top-0 h-full w-[140%] -z-10 opacity-85"
              aria-hidden="true"
            />
            <p className="eyebrow">About me &amp; Education</p>
            <h2 className="story__h" id="storyTitle">
              Education &amp; path.
            </h2>

            <div className="story__yr" aria-label={`Year ${activeChapter.year}`}>
              {digits.map((digit, dIdx) => (
                <span key={dIdx} className="dg" aria-hidden="true">
                  <span
                    className="dg__c"
                    style={{ '--d': digit } as React.CSSProperties}
                  >
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                      <i key={n}>{n}</i>
                    ))}
                  </span>
                </span>
              ))}
            </div>

            <p className="story__when">{activeChapter.dateRange}</p>

            <div className="story__meter">
              <RotateCcw
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 opacity-60"
                style={{ transform: `rotate(${-scrollProgress * 360}deg)` }}
              />
              <span>{activeChapter.index}</span>
              <span className="opacity-55">/ 0{STORY_CHAPTERS.length}</span>
              <span className="story__bar" aria-hidden="true">
                <b style={{ transform: `scaleX(${Math.max(0.08, scrollProgress)})` }} />
              </span>
            </div>

            <div className="mt-5 hidden max-w-md space-y-3 md:block">
              <p className="text-sm leading-relaxed text-[rgba(var(--fg-rgb),0.76)]">
                {OWNER_PROFILE.about}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[rgba(var(--fg-rgb),0.55)]">
                  Languages:
                </span>
                {RESUME_LANGUAGES.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-full border border-[var(--line)] bg-[var(--panel)] px-3 py-1 text-xs font-medium text-[var(--foreground)]"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="story__line">
            <ol className="story__list">
              <div className="story__rail" aria-hidden="true">
                <div
                  className="story__rail-fill"
                  style={{ height: `${Math.round(scrollProgress * 100)}%` }}
                />
              </div>

              {STORY_CHAPTERS.map((ch, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <li
                    key={ch.index}
                    ref={(el) => {
                      chapterRefs.current[idx] = el;
                    }}
                    className={`ch ${isActive ? 'on' : ''} ${ch.isNow ? 'ch--now' : ''}`}
                  >
                    <span className="ch__dot" aria-hidden="true" />
                    <p className="ch__date">{ch.dateRange}</p>
                    <h3 className="ch__t">{ch.title}</h3>
                    <p className="ch__org">{ch.org}</p>
                    <ul className="ch__b">
                      {ch.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
