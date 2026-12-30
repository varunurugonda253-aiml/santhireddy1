import { ArrowRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { OWNER_PROFILE } from '../data/portfolioData';
import { FlipPad } from './FlipPad';

interface HeroProps {
  onOpenHire: () => void;
  onSeeWork: () => void;
  onOpenAbilityCard: () => void;
}

export function Hero({ onOpenHire, onSeeWork, onOpenAbilityCard }: HeroProps) {
  const figRef = useRef<HTMLDivElement>(null);
  const paintCanvasRef = useRef<HTMLCanvasElement>(null);
  const colorImgRef = useRef<HTMLImageElement | null>(null);
  const brushPointsRef = useRef<{ x: number; y: number; r: number; born: number }[]>([]);

  useEffect(() => {
    const img = new Image();
    img.src = '/assets/sannith-portrait-color.svg';
    img.onload = () => {
      colorImgRef.current = img;
    };

    let raf = 0;
    const render = (now: number) => {
      const canvas = paintCanvasRef.current;
      const fig = figRef.current;
      const colorImg = colorImgRef.current;
      if (canvas && fig && colorImg) {
        const rect = fig.getBoundingClientRect();
        if (canvas.width !== Math.round(rect.width) || canvas.height !== Math.round(rect.height)) {
          canvas.width = Math.max(1, Math.round(rect.width));
          canvas.height = Math.max(1, Math.round(rect.height));
        }
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          brushPointsRef.current = brushPointsRef.current.filter((pt) => now - pt.born < 1650);
          if (brushPointsRef.current.length > 0) {
            ctx.save();
            for (const pt of brushPointsRef.current) {
              const life = 1 - (now - pt.born) / 1650;
              const radius = pt.r * (0.85 + 0.35 * (1 - life));
              const grad = ctx.createRadialGradient(pt.x, pt.y, radius * 0.1, pt.x, pt.y, radius);
              grad.addColorStop(0, `rgba(255,255,255,${life * 0.95})`);
              grad.addColorStop(0.55, `rgba(255,255,255,${life * 0.55})`);
              grad.addColorStop(1, 'rgba(255,255,255,0)');
              ctx.fillStyle = grad;
              ctx.beginPath();
              ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.globalCompositeOperation = 'source-in';
            const scale = Math.min(canvas.width / colorImg.width, canvas.height / colorImg.height);
            const dw = colorImg.width * scale;
            const dh = colorImg.height * scale;
            const dx = (canvas.width - dw) * 0.5;
            const dy = canvas.height - dh;
            ctx.drawImage(colorImg, dx, dy, dw, dh);
            ctx.restore();
          }
        }
      }
      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, []);

  const handlePortraitMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = figRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const baseR = Math.max(54, rect.width * 0.17);
    brushPointsRef.current.push({ x, y, r: baseR, born: performance.now() });
    if (brushPointsRef.current.length > 42) {
      brushPointsRef.current.shift();
    }
  };

  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="hero__vig" aria-hidden="true" />

      <div className="hero__stage">
        <div
          ref={figRef}
          className="fig"
          id="fig"
          onPointerMove={handlePortraitMove}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest('#holoOpen')) return;
            onOpenAbilityCard();
          }}
        >
          <img
            id="figBase"
            src="/assets/sannith-portrait-mono.svg"
            alt={`${OWNER_PROFILE.fullName} — ${OWNER_PROFILE.title} portrait frame`}
            draggable={false}
          />
          <canvas ref={paintCanvasRef} className="hero__paint" aria-hidden="true" />
          <button
            type="button"
            className="fig__card"
            id="holoOpen"
            onClick={(e) => {
              e.stopPropagation();
              onOpenAbilityCard();
            }}
          >
            My ability card
          </button>
        </div>
      </div>

      <div className="shell hero__content">
        <div className="hero__left">
          <p className="eyebrow">
            {OWNER_PROFILE.fullName} · {OWNER_PROFILE.title}
          </p>
          <h1 className="h1">
            <span className="sr-only">
              {OWNER_PROFILE.fullName} — {OWNER_PROFILE.title}. {OWNER_PROFILE.about}
            </span>
            <span aria-hidden="true" className="block">
              Hi, I&apos;m {OWNER_PROFILE.shortName}.
            </span>
            <span aria-hidden="true" className="soft block">
              Focused on
            </span>
            <FlipPad />
          </h1>

          <p className="max-w-lg text-sm leading-relaxed text-[rgba(var(--fg-rgb),0.72)] sm:text-base">
            {OWNER_PROFILE.about}
          </p>

          <div className="ctas">
            <button
              type="button"
              className="pill pill--dark pill--arrow"
              onClick={onOpenHire}
            >
              <span className="pill__in">
                <span>Contact me</span>
                <span className="pill__badge" aria-hidden="true">
                  <ArrowRight size={15} />
                </span>
              </span>
            </button>

            <button type="button" className="pill pill--outline" onClick={onSeeWork}>
              <span className="pill__in">See my skills</span>
            </button>
          </div>
        </div>
      </div>

      <div className="shell hero__bar">
        <span>B.TECH CSE (2025–2029) · SR UNIVERSITY</span>
        <span className="mid">KARIMNAGAR, TELANGANA</span>
        <button type="button" className="scroll uppercase" onClick={onSeeWork}>
          SCROLL TO EXPLORE <i>↓</i>
        </button>
      </div>
    </section>
  );
}
