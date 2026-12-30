import { AnimatePresence, motion } from 'framer-motion';
import { RefreshCw, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  OWNER_PROFILE,
  RESUME_LANGUAGES,
  RESUME_SKILLS,
  STRENGTHS_AND_INTERESTS,
} from '../data/portfolioData';

interface AbilityCardModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Composites the ornate baroque gold filigree card frame while cleanly replacing
 * the cream parchment banner text with Madi Reddy Sannith Reddy's verified details
 * (no invented skill percentages).
 */
function buildSannithPlateCanvas(plateImg: HTMLImageElement): HTMLCanvasElement {
  const w = 1040;
  const h = 1452;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  ctx.drawImage(plateImg, 0, 0, w, h);

  const paintParchment = (x: number, y: number, rw: number, rh: number, radius = 14) => {
    const grad = ctx.createLinearGradient(x, y, x, y + rh);
    grad.addColorStop(0, '#F1E8D6');
    grad.addColorStop(1, '#DFD2B8');
    ctx.save();
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(x, y, rw, rh, radius);
    ctx.fill();
    ctx.strokeStyle = 'rgba(138, 102, 46, 0.42)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  };

  // 1. Replace top nameplate text banner
  paintParchment(180, 66, 680, 74, 18);
  ctx.fillStyle = '#1C1917';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 34px Onest, system-ui, sans-serif';
  ctx.fillText(OWNER_PROFILE.fullName, w / 2, 104);

  // 2. Replace middle thin divider banner
  paintParchment(165, 768, 710, 44, 12);
  ctx.fillStyle = '#4A3B2C';
  ctx.font = '600 20px Onest, system-ui, sans-serif';
  ctx.fillText('ENGINEERING STUDENT  ·  SR UNIVERSITY (2025–2029)', w / 2, 790);

  // 3. Replace main stats parchment area (Skills, Strengths & Languages — zero invented %)
  paintParchment(92, 838, 856, 360, 22);
  ctx.textAlign = 'left';

  ctx.fillStyle = '#6B5232';
  ctx.font = '700 18px ui-monospace, Menlo, monospace';
  ctx.fillText('SKILLS & CORE FOCUS', 136, 878);

  RESUME_SKILLS.forEach((skill, idx) => {
    const col = idx < 3 ? 136 : 532;
    const rowY = idx < 3 ? 924 + idx * 46 : 924 + (idx - 3) * 46;
    ctx.fillStyle = '#9E7B3B';
    ctx.font = '600 22px system-ui, sans-serif';
    ctx.fillText('◆', col, rowY);
    ctx.fillStyle = '#1C1917';
    ctx.font = '600 25px Onest, system-ui, sans-serif';
    ctx.fillText(skill, col + 28, rowY);
  });

  // Divider line inside parchment
  ctx.strokeStyle = 'rgba(138, 102, 46, 0.25)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(136, 1054);
  ctx.lineTo(904, 1054);
  ctx.stroke();

  // Interests & Languages row
  ctx.fillStyle = '#6B5232';
  ctx.font = '700 17px ui-monospace, Menlo, monospace';
  ctx.fillText('LANGUAGES', 136, 1094);
  ctx.fillStyle = '#1C1917';
  ctx.font = '600 24px Onest, system-ui, sans-serif';
  ctx.fillText(RESUME_LANGUAGES.join('  ·  '), 136, 1134);

  ctx.fillStyle = '#6B5232';
  ctx.font = '700 17px ui-monospace, Menlo, monospace';
  ctx.fillText('INTERESTS', 532, 1094);
  ctx.fillStyle = '#1C1917';
  ctx.font = '600 22px Onest, system-ui, sans-serif';
  ctx.fillText('Data, Statistics & App Dev', 532, 1134);

  // 4. Replace bottom 3 badge ribbons completely (100..940, y 1200..1278)
  paintParchment(94, 1200, 274, 78, 16);
  paintParchment(382, 1200, 276, 78, 16);
  paintParchment(672, 1200, 274, 78, 16);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#6B5232';
  ctx.font = '700 13px ui-monospace, Menlo, monospace';
  ctx.fillText('LOCATION', 231, 1222);
  ctx.fillText('DEGREE', 520, 1222);
  ctx.fillText('ACTIVITIES', 809, 1222);

  ctx.fillStyle = '#1C1917';
  ctx.font = '700 21px Onest, system-ui, sans-serif';
  ctx.fillText('Karimnagar, TS', 231, 1254);
  ctx.fillText('B.Tech CSE', 520, 1254);
  ctx.fillText('Hackathon Learner', 809, 1254);

  return canvas;
}

export function AbilityCardModal({ open, onClose }: AbilityCardModalProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const [loadPct, setLoadPct] = useState(0);
  const [ready, setReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [litePlateUrl, setLitePlateUrl] = useState('/assets/card/plate.webp');
  const [liteTilt, setLiteTilt] = useState({ rx: 0, ry: 0, px: 0, py: 0 });

  const flipTargetRef = useRef(0);

  useEffect(() => {
    flipTargetRef.current = flipped ? Math.PI : 0;
  }, [flipped]);

  useEffect(() => {
    if (!open) {
      setReady(false);
      setLoadPct(0);
      setFlipped(false);
      return;
    }

    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === ' ' || e.key === 'Enter') {
        if ((e.target as HTMLElement)?.id !== 'holoClose') {
          setFlipped((f) => !f);
        }
      }
    };
    window.addEventListener('keydown', onKey);

    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      setLoadPct(100);
      setReady(true);
      return () => {
        window.removeEventListener('keydown', onKey);
        document.body.style.overflow = '';
        prevFocus?.focus();
      };
    }

    const width = mount.clientWidth || window.innerWidth;
    const height = mount.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.2);

    const ambient = new THREE.AmbientLight(0xfff1dc, 1.35);
    scene.add(ambient);

    const keyLight = new THREE.PointLight(0xffdfb0, 12, 16);
    keyLight.position.set(2.2, 2.4, 3.6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffb5e8, 2.2);
    rimLight.position.set(-2.5, -1.2, 2.8);
    scene.add(rimLight);

    const goldRim = new THREE.DirectionalLight(0xd6b26e, 3.2);
    goldRim.position.set(2.8, -1.6, 2.2);
    scene.add(goldRim);

    const particleCount = 95;
    const positions = new Float32Array(particleCount * 3);
    const phases = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 6.5;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 4.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 3.0 - 0.4;
      phases[i] = Math.random() * Math.PI * 2;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xe6b56c,
      size: 0.032,
      transparent: true,
      opacity: 0.68,
      blending: THREE.AdditiveBlending,
    });
    const embers = new THREE.Points(pGeo, pMat);
    scene.add(embers);

    const cardW = 1.72;
    const cardH = 2.4;
    const cardGroup = new THREE.Group();
    scene.add(cardGroup);

    const loader = new THREE.TextureLoader();
    let loaded = 0;
    const totalToLoad = 4;
    const markProgress = () => {
      loaded += 1;
      const pct = Math.min(100, Math.round((loaded / totalToLoad) * 100));
      setLoadPct(pct);
      if (loaded >= totalToLoad) {
        window.setTimeout(() => setReady(true), 220);
      }
    };

    const frontMat = new THREE.MeshStandardMaterial({
      transparent: true,
      roughness: 0.28,
      metalness: 0.42,
    });

    // Load and composite plate.webp cleanly so ornate filigree borders stay exact with updated owner data
    const plateImage = new Image();
    plateImage.crossOrigin = 'anonymous';
    plateImage.src = '/assets/card/plate.webp';
    plateImage.onload = () => {
      const composited = buildSannithPlateCanvas(plateImage);
      const canvasTex = new THREE.CanvasTexture(composited);
      canvasTex.colorSpace = THREE.SRGBColorSpace;
      frontMat.map = canvasTex;
      frontMat.needsUpdate = true;
      try {
        setLitePlateUrl(composited.toDataURL('image/png'));
      } catch {
        // ignore
      }
      markProgress();
    };
    plateImage.onerror = () => markProgress();

    const loadTex = (url: string) => {
      const tex = loader.load(
        url,
        () => markProgress(),
        undefined,
        () => markProgress()
      );
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    };

    const backTex = loadTex('/assets/card/back.webp');
    const winBgTex = loadTex('/assets/card/win_bg.webp');

    const winSubMat = new THREE.MeshBasicMaterial({ transparent: true });
    const subImg = new Image();
    subImg.crossOrigin = 'anonymous';
    subImg.src = '/assets/sannith-portrait-color.svg';
    subImg.onload = () => {
      const subCanvas = document.createElement('canvas');
      subCanvas.width = 860;
      subCanvas.height = 520;
      const sctx = subCanvas.getContext('2d');
      if (sctx) {
        const iw = subImg.naturalWidth || subImg.width || 801;
        const ih = subImg.naturalHeight || subImg.height || 1033;
        const dh = subCanvas.height * 1.18;
        const dw = (iw / Math.max(1, ih)) * dh;
        const dx = (subCanvas.width - dw) * 0.5;
        sctx.drawImage(subImg, dx, 16, dw, dh);
      }
      const subTex = new THREE.CanvasTexture(subCanvas);
      subTex.colorSpace = THREE.SRGBColorSpace;
      winSubMat.map = subTex;
      winSubMat.needsUpdate = true;
      markProgress();
    };
    subImg.onerror = () => markProgress();

    const edgeMat = new THREE.MeshStandardMaterial({
      color: 0xd6b26e,
      metalness: 0.88,
      roughness: 0.22,
    });
    const coreMesh = new THREE.Mesh(new THREE.BoxGeometry(cardW, cardH, 0.036), edgeMat);
    cardGroup.add(coreMesh);

    const winW = cardW * 0.8318;
    const winH = cardH * 0.364;
    const winY = cardH * (0.5 - 0.148 - 0.364 * 0.5);

    const winBgMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(winW * 1.12, winH * 1.12),
      new THREE.MeshBasicMaterial({ map: winBgTex })
    );
    winBgMesh.position.set(0, winY, 0.02);
    cardGroup.add(winBgMesh);

    const winSubMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(winW, winH),
      winSubMat
    );
    winSubMesh.position.set(0, winY, 0.022);
    cardGroup.add(winSubMesh);

    const frontMesh = new THREE.Mesh(new THREE.PlaneGeometry(cardW, cardH), frontMat);
    frontMesh.position.z = 0.024;
    cardGroup.add(frontMesh);

    const holoOverlayMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uPointer: { value: new THREE.Vector2(0, 0) },
        uTime: { value: 0 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        uniform vec2 uPointer;
        uniform float uTime;
        void main() {
          float diag = (vUv.x * 0.75 + vUv.y * 0.55) - uPointer.x * 0.45 - uPointer.y * 0.25 + sin(uTime * 0.7) * 0.06;
          float band = smoothstep(0.18, 0.0, abs(fract(diag) - 0.5));
          vec3 rainbow = 0.5 + 0.5 * cos(6.2831 * (diag * 1.8 + vec3(0.0, 0.33, 0.67)));
          float edge = smoothstep(0.0, 0.08, vUv.x) * smoothstep(1.0, 0.92, vUv.x) *
                       smoothstep(0.0, 0.08, vUv.y) * smoothstep(1.0, 0.92, vUv.y);
          gl_FragColor = vec4(rainbow * band * 0.38 * edge, band * 0.34);
        }
      `,
    });
    const holoPlane = new THREE.Mesh(new THREE.PlaneGeometry(cardW, cardH), holoOverlayMat);
    holoPlane.position.z = 0.027;
    cardGroup.add(holoPlane);

    const backMat = new THREE.MeshStandardMaterial({
      map: backTex,
      roughness: 0.32,
      metalness: 0.45,
    });
    const backMesh = new THREE.Mesh(new THREE.PlaneGeometry(cardW, cardH), backMat);
    backMesh.rotation.y = Math.PI;
    backMesh.position.z = -0.022;
    cardGroup.add(backMesh);

    let targetRotX = 0;
    let targetRotY = 0;
    let dragRotX = 0;
    let dragRotY = 0;
    let dragging = false;
    let downX = 0;
    let downY = 0;
    let curX = 0;
    let curY = 0;
    let pointerNX = 0;
    let pointerNY = 0;

    const canvasEl = renderer.domElement;
    canvasEl.style.cursor = 'grab';

    const onPtrDown = (e: PointerEvent) => {
      dragging = true;
      canvasEl.style.cursor = 'grabbing';
      downX = e.clientX;
      downY = e.clientY;
    };

    const onPtrMove = (e: PointerEvent) => {
      const r = canvasEl.getBoundingClientRect();
      pointerNX = ((e.clientX - r.left) / r.width) * 2 - 1;
      pointerNY = ((e.clientY - r.top) / r.height) * 2 - 1;

      if (dragging) {
        dragRotY += (e.clientX - downX) * 0.011;
        dragRotX = Math.max(-0.45, Math.min(0.45, dragRotX + (e.clientY - downY) * 0.007));
        downX = e.clientX;
        downY = e.clientY;
      } else {
        targetRotY = pointerNX * 0.34;
        targetRotX = pointerNY * 0.24;
      }
    };

    const onPtrUp = () => {
      dragging = false;
      canvasEl.style.cursor = 'grab';
    };

    const onDblClick = () => {
      setFlipped((f) => !f);
    };

    canvasEl.addEventListener('pointerdown', onPtrDown);
    window.addEventListener('pointermove', onPtrMove);
    window.addEventListener('pointerup', onPtrUp);
    canvasEl.addEventListener('dblclick', onDblClick);

    const onResize = () => {
      if (!renderer || !mount) return;
      const w = mount.clientWidth || window.innerWidth;
      const h = mount.clientHeight || window.innerHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', onResize);

    let raf = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();
      holoOverlayMat.uniforms.uTime.value = t;
      holoOverlayMat.uniforms.uPointer.value.set(pointerNX, pointerNY);

      if (!dragging) {
        dragRotX *= 0.94;
        dragRotY *= 0.94;
      }

      const desiredY = flipTargetRef.current + (dragging ? dragRotY : targetRotY + dragRotY);
      const desiredX = (dragging ? dragRotX : targetRotX + dragRotX) + Math.sin(t * 1.1) * 0.025;

      curY += (desiredY - curY) * 0.12;
      curX += (desiredX - curX) * 0.12;

      cardGroup.rotation.set(curX, curY, Math.sin(t * 0.7) * 0.015);
      cardGroup.position.y = Math.sin(t * 1.4) * 0.035;

      winBgMesh.position.x = -pointerNX * 0.035;
      winBgMesh.position.y = winY + pointerNY * 0.03;
      winSubMesh.position.x = -pointerNX * 0.014;
      winSubMesh.position.y = winY + pointerNY * 0.012;

      keyLight.position.x = 1.8 + pointerNX * 1.8;
      keyLight.position.y = 1.6 - pointerNY * 1.6;

      const posAttr = pGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        let py = posAttr.getY(i) + 0.0025;
        if (py > 2.3) py = -2.3;
        posAttr.setY(i, py);
        posAttr.setX(i, posAttr.getX(i) + Math.sin(t + phases[i]) * 0.0008);
      }
      posAttr.needsUpdate = true;

      renderer?.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };

    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPtrMove);
      window.removeEventListener('pointerup', onPtrUp);
      canvasEl.removeEventListener('pointerdown', onPtrDown);
      canvasEl.removeEventListener('dblclick', onDblClick);
      document.body.style.overflow = '';
      prevFocus?.focus();
      renderer?.dispose();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[118] overflow-hidden bg-[#050404] text-[#E8E4E0]"
          id="holo"
          role="dialog"
          aria-modal="true"
          aria-label={`${OWNER_PROFILE.fullName}'s ability card`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(60% 48% at 50% 46%, #2a2220 0%, #120f0f 58%, #050404 100%)',
            }}
            aria-hidden="true"
          />

          <div className="pointer-events-none absolute left-5 top-5 z-10 sm:left-8 sm:top-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#E8E4E0]">
              MADI REDDY SANNITH REDDY
            </p>
            <p className="mt-1 text-xs italic text-[#E8E4E0]/60">Ability card</p>
          </div>

          <div className="absolute right-4 top-4 z-20 flex items-center gap-2 sm:right-7 sm:top-6">
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 bg-black/55 px-4 text-xs font-semibold text-[#F3EEEC] backdrop-blur-md transition-colors hover:bg-white/15"
            >
              <RefreshCw size={14} aria-hidden="true" />
              {flipped ? 'Show front' : 'Flip card'}
            </button>

            <button
              ref={closeBtnRef}
              type="button"
              id="holoClose"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 bg-black/60 px-4 text-xs font-semibold text-[#F3EEEC] backdrop-blur-md transition-colors hover:bg-white/15"
            >
              <X size={15} aria-hidden="true" />
              Close
            </button>
          </div>

          {!ready && (
            <div className="cl z-20" id="holoLd">
              <p className="cl__name">MADI REDDY SANNITH REDDY</p>
              <div className="cl__line">
                <i style={{ transform: `scaleX(${loadPct / 100})` }} />
              </div>
              <p className="cl__row">
                <span>LOADING THE CARD</span>
                <b id="holoPct">{loadPct}%</b>
              </p>
            </div>
          )}

          {!webglFailed ? (
            <div ref={mountRef} className="absolute inset-0 z-10" />
          ) : (
            <div className="holo__lite in z-10">
              <button
                type="button"
                id="hc"
                className={`hc ${flipped ? 'flip' : ''}`}
                aria-label="Flip the card"
                style={
                  {
                    '--rx': `${liteTilt.rx}deg`,
                    '--ry': `${liteTilt.ry}deg`,
                    '--px': liteTilt.px,
                    '--py': liteTilt.py,
                    '--lift': 1,
                  } as React.CSSProperties
                }
                onPointerMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  const px = ((e.clientX - r.left) / r.width) * 2 - 1;
                  const py = ((e.clientY - r.top) / r.height) * 2 - 1;
                  setLiteTilt({ rx: -py * 12, ry: px * 15, px, py });
                }}
                onPointerLeave={() => setLiteTilt({ rx: 0, ry: 0, px: 0, py: 0 })}
                onClick={() => setFlipped((f) => !f)}
              >
                <i className="hc__aura" />
                <span className="hc__in">
                  <span className="hc__face hc__front">
                    <span className="hc__win">
                      <img className="hc__bg" src="/assets/card/win_bg.webp" alt="" />
                      <img className="hc__sub" src="/assets/sannith-portrait-color.svg" alt="" />
                      <i className="hc__wsh" />
                    </span>
                    <img
                      className="hc__plate"
                      src={litePlateUrl}
                      alt={`${OWNER_PROFILE.fullName} — Skills: ${RESUME_SKILLS.join(', ')}. Languages: ${RESUME_LANGUAGES.join(', ')}.`}
                    />
                    <i className="hc__foil" />
                    <i className="hc__sheen" />
                    <i className="hc__glare" />
                    <i className="hc__rim" />
                  </span>
                  <span className="hc__face hc__back">
                    <img className="hc__backimg" src="/assets/card/back.webp" alt="Ability card back" />
                    <i className="hc__foil" />
                    <i className="hc__glare" />
                    <i className="hc__rim" />
                  </span>
                </span>
              </button>
            </div>
          )}

          <p className="pointer-events-none fixed bottom-6 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] tracking-[0.16em] text-[#E8E4E0]/60 sm:text-xs">
            HOVER TO TILT · DRAG TO ROTATE · DOUBLE-CLICK TO FLIP
          </p>

          <div className="sr-only">
            <h3>
              {OWNER_PROFILE.fullName} — {OWNER_PROFILE.title}
            </h3>
            <ul>
              {RESUME_SKILLS.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <p>Languages: {RESUME_LANGUAGES.join(', ')}</p>
            <ul>
              {STRENGTHS_AND_INTERESTS.map((st) => (
                <li key={st}>{st}</li>
              ))}
            </ul>
            <p>
              Location: {OWNER_PROFILE.location} · University: {OWNER_PROFILE.university}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
