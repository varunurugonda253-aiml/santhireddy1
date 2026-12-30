import { useEffect, useRef, useState } from 'react';

interface PullCordProps {
  darkMode: boolean;
  onToggleMode: () => void;
}

export function PullCord({ darkMode, onToggleMode }: PullCordProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hitRef = useRef<HTMLButtonElement>(null);
  const [dragging, setDragging] = useState(false);

  const dragStateRef = useRef({
    active: false,
    startY: 0,
    pullDelta: 0,
    dragX: 0,
    triggered: false,
  });

  // Physics pendulum state
  const physicsRef = useRef({
    angle: 0,
    angVel: 0,
    restLen: 240,
    curLen: 240,
    lenVel: 0,
    anchorX: 280,
    knobX: 280,
    knobY: 240,
    lastScrollY: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const w = Math.min(window.innerWidth, 340);
      const h = 440;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      physicsRef.current.anchorX = w - 52;
      physicsRef.current.restLen = window.innerWidth < 640 ? 150 : 250;
      if (!dragStateRef.current.active) {
        physicsRef.current.curLen = physicsRef.current.restLen;
      }
    };

    resize();
    window.addEventListener('resize', resize);

    const onScroll = () => {
      const dy = window.scrollY - physicsRef.current.lastScrollY;
      physicsRef.current.lastScrollY = window.scrollY;
      physicsRef.current.angVel += Math.max(-0.08, Math.min(0.08, dy * -0.00055));
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const step = () => {
      const p = physicsRef.current;
      const d = dragStateRef.current;
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;

      if (d.active) {
        const targetLen = Math.min(370, p.restLen + Math.max(-18, d.pullDelta));
        const targetAngle = Math.max(-0.42, Math.min(0.42, -d.dragX * 0.0045));
        p.curLen += (targetLen - p.curLen) * 0.45;
        p.angle += (targetAngle - p.angle) * 0.35;
        p.angVel = 0;
        p.lenVel = 0;
      } else {
        // Pendulum angular spring + damping
        const k = 0.032;
        const damp = 0.91;
        p.angVel = (p.angVel - Math.sin(p.angle) * k) * damp;
        p.angle += p.angVel;

        // Vertical elastic rebound
        const lk = 0.16;
        p.lenVel = (p.lenVel + (p.restLen - p.curLen) * lk) * 0.78;
        p.curLen += p.lenVel;
      }

      const endX = p.anchorX + Math.sin(p.angle) * p.curLen;
      const endY = Math.cos(p.angle) * p.curLen;
      p.knobX = endX;
      p.knobY = endY;

      if (hitRef.current) {
        hitRef.current.style.transform = `translate(${endX}px, ${endY}px)`;
      }

      ctx.clearRect(0, 0, w, h);

      // Soft shadow beneath rope and acorn tassel
      ctx.save();
      ctx.strokeStyle = 'rgba(0,0,0,0.12)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(p.anchorX + 6, 0);
      ctx.quadraticCurveTo(p.anchorX + Math.sin(p.angle * 0.5) * p.curLen * 0.5 + 8, p.curLen * 0.5, endX + 8, endY + 4);
      ctx.stroke();
      ctx.restore();

      // Braided fabric cord
      ctx.save();
      ctx.strokeStyle = darkMode ? '#B5A89C' : '#C9BFB4';
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(p.anchorX, 0);
      ctx.quadraticCurveTo(p.anchorX + Math.sin(p.angle * 0.45) * p.curLen * 0.5, p.curLen * 0.5, endX, endY - 12);
      ctx.stroke();

      // Highlights on braided cord
      ctx.strokeStyle = darkMode ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.75)';
      ctx.setLineDash([2, 3]);
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();

      // Brass collar + wooden walnut acorn tassel
      ctx.save();
      ctx.translate(endX, endY);
      ctx.rotate(-p.angle);

      // Drop shadow of acorn
      ctx.fillStyle = `rgba(0,0,0,${darkMode ? 0.5 : 0.24})`;
      ctx.beginPath();
      ctx.ellipse(5, 6, 9, 14, 0, 0, Math.PI * 2);
      ctx.fill();

      // Brass ferrule collar
      const brass = ctx.createLinearGradient(-4, -14, 4, -8);
      brass.addColorStop(0, '#FFF2C6');
      brass.addColorStop(0.5, '#C8A45C');
      brass.addColorStop(1, '#7A5B28');
      ctx.fillStyle = brass;
      ctx.beginPath();
      ctx.roundRect(-3.6, -14, 7.2, 5, 2);
      ctx.fill();

      // Acorn wooden bulb
      const wood = ctx.createRadialGradient(-3, -2, 1.5, 0, 3, 15);
      wood.addColorStop(0, '#BD8154');
      wood.addColorStop(0.45, '#7E4523');
      wood.addColorStop(1, '#3B1E0D');
      ctx.fillStyle = wood;
      ctx.beginPath();
      ctx.moveTo(0, -10);
      ctx.bezierCurveTo(9, -6, 11, 10, 0, 14);
      ctx.bezierCurveTo(-11, 10, -9, -6, 0, -10);
      ctx.closePath();
      ctx.fill();

      // Specular sheen highlight
      ctx.fillStyle = 'rgba(255,245,230,0.28)';
      ctx.beginPath();
      ctx.ellipse(-3, 0, 2, 5.5, -0.18, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
    };
  }, [darkMode]);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    dragStateRef.current = {
      active: true,
      startY: e.clientY,
      pullDelta: 0,
      dragX: 0,
      triggered: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = dragStateRef.current;
    if (!d.active) return;
    d.pullDelta = Math.max(-20, e.clientY - d.startY);
    d.dragX = e.clientX - (window.innerWidth - 52);
    if (!d.triggered && d.pullDelta > 48) {
      d.triggered = true;
      onToggleMode();
    }
  };

  const handlePointerUp = () => {
    const d = dragStateRef.current;
    const wasTap = Math.abs(d.pullDelta) < 8 && !d.triggered;
    d.active = false;
    setDragging(false);
    physicsRef.current.lenVel = -10;
    physicsRef.current.angVel += 0.04;
    if (wasTap) {
      onToggleMode();
    }
  };

  return (
    <div className={`cord ${dragging ? 'dragging' : ''}`} id="cord">
      <canvas ref={canvasRef} className="cord__cv" aria-hidden="true" />
      <button
        ref={hitRef}
        type="button"
        id="cordHit"
        className="cord__hit"
        role="switch"
        aria-checked={darkMode}
        aria-label={darkMode ? 'Switch to light mode (pull the cord)' : 'Dark mode (pull the cord)'}
        title="Pull cord or click to toggle dark mode"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            physicsRef.current.lenVel = -14;
            onToggleMode();
          }
        }}
      />
    </div>
  );
}
