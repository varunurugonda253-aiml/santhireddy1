import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { DOORS, type PhotoTile } from '../data/portfolioData';
import { PhotographyArtCard, ProjectMockup } from './ProjectMockups';

interface WorkModalViewProps {
  doorId: number | null;
  onClose: () => void;
  onSelectDoor: (doorId: number) => void;
  onOpenHire: () => void;
}

export function WorkModalView({
  doorId,
  onClose,
  onSelectDoor,
  onOpenHire,
}: WorkModalViewProps) {
  const door = doorId !== null ? DOORS[doorId] : null;
  const [lightboxPrint, setLightboxPrint] = useState<{
    title: string;
    subtitle: string;
    bg: string;
    fg: string;
    accent: string;
    slides?: number;
  } | null>(null);
  const [activeSlide, setActiveSlide] = useState(1);
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoTile | null>(null);

  // Photography draggable 2D spatial canvas offset
  const [pan, setPan] = useState({ x: -80, y: -40 });
  const dragRef = useRef<{ active: boolean; sx: number; sy: number; ox: number; oy: number; moved: boolean }>({
    active: false,
    sx: 0,
    sy: 0,
    ox: -80,
    oy: -40,
    moved: false,
  });

  useEffect(() => {
    if (doorId === null) return;
    setLightboxPrint(null);
    setSelectedPhoto(null);
    setPan({ x: -40, y: -20 });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxPrint) setLightboxPrint(null);
        else if (selectedPhoto) setSelectedPhoto(null);
        else onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [doorId, lightboxPrint, selectedPhoto, onClose]);

  if (!door) return null;

  // Special Case 5: Photography infinite-style draggable contact wall
  if (door.id === 4) {
    return (
      <motion.div
        className="fixed inset-0 z-[105] overflow-hidden bg-[#030303] text-[#E8E4E0] select-none"
        role="dialog"
        aria-modal="true"
        aria-label={`${door.navLabel} showcase`}
        initial={{ clipPath: 'inset(12% 35% 12% 35% round 2rem)', opacity: 0.7 }}
        animate={{ clipPath: 'inset(0% 0% 0% 0% round 0rem)', opacity: 1 }}
        exit={{ clipPath: 'inset(12% 35% 12% 35% round 2rem)', opacity: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Top floating controls */}
        <div className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-center justify-between p-4 sm:p-6">
          <button
            type="button"
            onClick={onClose}
            className="pointer-events-auto inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 bg-black/65 px-4 py-2 text-xs font-medium text-white backdrop-blur-md hover:bg-black/85"
          >
            <ArrowLeft size={14} /> Back to the doors
          </button>

          <span className="pointer-events-auto rounded-full border border-white/15 bg-black/65 px-4 py-2 text-xs font-medium text-white/90 backdrop-blur-md">
            {door.navLabel}
          </span>
        </div>

        <p className="pointer-events-none fixed bottom-6 left-1/2 z-20 -translate-x-1/2 rounded-full border border-white/15 bg-black/75 px-4 py-1.5 text-[11px] uppercase tracking-widest text-white/75 backdrop-blur-md">
          Drag in any direction · Click any frame to inspect
        </p>

        {/* Draggable spatial grid */}
        <div
          className="h-full w-full cursor-grab active:cursor-grabbing"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            dragRef.current = {
              active: true,
              sx: e.clientX,
              sy: e.clientY,
              ox: pan.x,
              oy: pan.y,
              moved: false,
            };
          }}
          onPointerMove={(e) => {
            if (!dragRef.current.active) return;
            const dx = e.clientX - dragRef.current.sx;
            const dy = e.clientY - dragRef.current.sy;
            if (Math.abs(dx) > 5 || Math.abs(dy) > 5) dragRef.current.moved = true;
            setPan({
              x: Math.max(-900, Math.min(240, dragRef.current.ox + dx)),
              y: Math.max(-700, Math.min(200, dragRef.current.oy + dy)),
            });
          }}
          onPointerUp={() => {
            dragRef.current.active = false;
          }}
        >
          <div
            className="relative p-16 sm:p-24"
            style={{
              width: '1900px',
              height: '1300px',
              transform: `translate3d(${pan.x}px, ${pan.y}px, 0)`,
              transition: dragRef.current.active ? 'none' : 'transform 0.15s ease-out',
            }}
          >
            <div className="grid grid-cols-4 gap-6">
              {(door.photos || []).map((tile) => (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => {
                    if (!dragRef.current.moved) setSelectedPhoto(tile);
                  }}
                  style={{ height: `${tile.h}px` }}
                  className="group relative overflow-hidden rounded-xl transition-transform duration-300 hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  <PhotographyArtCard tile={tile} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Lightbox for selected photo */}
        <AnimatePresence>
          {selectedPhoto && (
            <motion.div
              className="fixed inset-0 z-30 flex items-center justify-center bg-black/85 p-6 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPhoto(null)}
            >
              <motion.div
                initial={{ scale: 0.94, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.94, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-[#121110] p-4 shadow-2xl"
              >
                <div className="aspect-[4/3] w-full">
                  <PhotographyArtCard tile={selectedPhoto} />
                </div>
                <div className="mt-4 flex items-center justify-between px-2">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{selectedPhoto.title}</h3>
                    <p className="text-xs text-white/60">
                      {selectedPhoto.category} · {selectedPhoto.camera}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedPhoto(null)}
                    className="rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20"
                    aria-label="Close photo view"
                  >
                    <X size={16} />
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    );
  }

  // Doors 0–3: Web Development, App Development, UI/UX Design, Graphic Design
  return (
    <motion.div
      className="fixed inset-0 z-[105] overflow-y-auto bg-[var(--background)] text-[var(--foreground)]"
      role="dialog"
      aria-modal="true"
      aria-label={`${door.pageTitle} portfolio showcase`}
      initial={{ clipPath: 'inset(15% 40% 15% 40% round 2rem)', opacity: 0.85 }}
      animate={{ clipPath: 'inset(0% 0% 0% 0% round 0rem)', opacity: 1 }}
      exit={{ clipPath: 'inset(15% 40% 15% 40% round 2rem)', opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Sticky Top Discipline Switcher Bar */}
      <div className="sticky top-0 z-20 border-b border-[rgba(var(--fg-rgb),0.08)] bg-[color-mix(in_srgb,var(--background)_92%,transparent)] backdrop-blur-md">
        <div className="shell flex flex-wrap items-center justify-between gap-3 py-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--panel)] px-4 py-2 text-xs font-medium shadow-sm transition-transform hover:-translate-x-0.5"
          >
            <ArrowLeft size={14} /> Back to the doors
          </button>

          <div className="hidden items-center gap-4 text-sm md:flex">
            {DOORS.slice(0, 4).map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => onSelectDoor(d.id)}
                className={`min-h-[36px] border-b-2 transition-colors ${
                  d.id === door.id
                    ? 'border-[var(--foreground)] font-semibold text-[var(--foreground)]'
                    : 'border-transparent text-[rgba(var(--fg-rgb),0.6)] hover:text-[var(--foreground)]'
                }`}
              >
                {d.navLabel}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenHire();
            }}
            className="min-h-[44px] rounded-full bg-[var(--btn-bg)] px-5 py-2 text-xs font-semibold text-[var(--btn-fg)]"
          >
            Contact
          </button>
        </div>
      </div>

      {/* Discipline Heading */}
      <div className="shell pb-12 pt-10 sm:pt-14">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
          {door.pageTitle}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[rgba(var(--fg-rgb),0.72)] sm:text-lg">
          {door.pageIntro}
        </p>
        {door.clotheslines && (
          <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[rgba(var(--fg-rgb),0.55)]">
            — SCROLL TO WALK THE LINE
          </p>
        )}
      </div>

      {/* Doors 0, 1, 2: Project Showcase Cards */}
      {door.projects && (
        <div className="shell space-y-8 pb-20">
          {door.projects.map((proj) => (
            <article
              key={proj.id}
              className="grid items-center gap-8 rounded-[1.75rem] border border-[var(--line)] bg-[var(--panel)] p-6 shadow-sm sm:p-10 lg:grid-cols-12"
            >
              <div className="space-y-4 lg:col-span-5">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[rgba(var(--fg-rgb),0.58)]">
                  {proj.eyebrow}
                </span>
                <div>
                  <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                    {proj.title}
                  </h2>
                  <p className="mt-0.5 text-sm font-medium text-[rgba(var(--fg-rgb),0.6)]">
                    {proj.subtitle}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-[rgba(var(--fg-rgb),0.78)] sm:text-base">
                  {proj.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {proj.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="pt-2 text-xs text-[rgba(var(--fg-rgb),0.5)]">{proj.footnote}</p>
              </div>

              <div className="lg:col-span-7">
                <ProjectMockup project={proj} />
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Door 3 (Graphic Design): Clothesline Horizontal Bands */}
      {door.clotheslines && (
        <div className="pb-16">
          {door.clotheslines.map((band) => (
            <section
              key={band.number}
              style={{ backgroundColor: band.bandBg, color: band.bandText }}
              className="border-t border-white/10 py-14"
            >
              <div className="shell mb-10 grid items-end gap-6 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] opacity-65">
                    {band.number} —— {band.eyebrow}
                  </p>
                  <h2 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
                    {band.title}
                  </h2>
                </div>
                <div className="space-y-4 lg:col-span-6">
                  <p className="text-sm leading-relaxed opacity-85 sm:text-base">
                    {band.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {band.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/20 px-3 py-1 text-xs font-medium opacity-85"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Horizontal Clothesline Wire + Wooden Clothespins + Prints */}
              <div className="relative overflow-x-auto pb-6 pt-6 scrollbar-none">
                <div
                  className="pointer-events-none absolute inset-x-0 top-7 h-[1.5px] bg-white/35"
                  aria-hidden="true"
                />
                <div className="shell flex min-w-max gap-8">
                  {band.prints.map((pr, pIdx) => (
                    <button
                      key={pr.id}
                      type="button"
                      onClick={() => {
                        setLightboxPrint(pr);
                        setActiveSlide(1);
                      }}
                      style={{
                        transform: `rotate(${pIdx % 2 === 0 ? -1.4 : 1.3}deg)`,
                      }}
                      className="group relative mt-1 flex w-[270px] flex-col text-left transition-transform duration-300 hover:rotate-0 hover:scale-[1.03] sm:w-[310px]"
                    >
                      {/* Wooden Clothespin */}
                      <span
                        className="mx-auto -mb-2.5 z-10 h-6 w-3 rounded-sm border border-[#78512A] bg-gradient-to-b from-[#DFBD8D] to-[#B68652] shadow-md"
                        aria-hidden="true"
                      />
                      <div
                        className="flex aspect-square w-full flex-col justify-between border-[8px] border-white p-6 shadow-[0_22px_40px_-14px_rgba(0,0,0,0.55)]"
                        style={{ backgroundColor: pr.bg, color: pr.fg }}
                      >
                        <span
                          className="text-[10px] font-semibold uppercase tracking-widest opacity-70"
                          style={{ color: pr.accent }}
                        >
                          {pr.badge ?? `${band.title} · Print`}
                        </span>
                        <div>
                          <h3 className="text-xl font-bold leading-tight">{pr.title}</h3>
                          <p className="mt-2 text-xs leading-relaxed opacity-85">
                            {pr.subtitle}
                          </p>
                        </div>
                        <span className="text-[10px] uppercase tracking-wider opacity-60 group-hover:opacity-100">
                          Click to inspect ↑
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Clothesline Lightbox Modal */}
      <AnimatePresence>
        {lightboxPrint && (
          <motion.div
            className="fixed inset-0 z-30 flex items-center justify-center bg-black/80 p-6 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxPrint(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-2xl bg-[#1A1818] p-6 text-[#E8E4E0] shadow-2xl"
            >
              <div
                className="flex aspect-square w-full flex-col justify-between border-[10px] border-white p-8"
                style={{ backgroundColor: lightboxPrint.bg, color: lightboxPrint.fg }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="text-xs font-semibold uppercase tracking-widest"
                    style={{ color: lightboxPrint.accent }}
                  >
                    {lightboxPrint.slides
                      ? `Slide ${activeSlide} of ${lightboxPrint.slides}`
                      : 'Archive Print'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxPrint(null)}
                    className="rounded-full bg-black/25 p-1.5"
                    aria-label="Close print preview"
                  >
                    <X size={16} />
                  </button>
                </div>

                <div>
                  <h3 className="text-3xl font-bold leading-tight">{lightboxPrint.title}</h3>
                  <p className="mt-3 text-sm opacity-90">{lightboxPrint.subtitle}</p>
                </div>

                {lightboxPrint.slides ? (
                  <div className="flex items-center justify-between pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveSlide((s) => Math.max(1, s - 1))}
                      className="rounded-full border border-current/25 p-2"
                      aria-label="Previous slide"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <span className="text-xs font-mono">
                      0{activeSlide} / 0{lightboxPrint.slides}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlide((s) => Math.min(lightboxPrint.slides || 1, s + 1))
                      }
                      className="rounded-full border border-current/25 p-2"
                      aria-label="Next slide"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                ) : (
                  <span className="text-xs uppercase tracking-widest opacity-60">
                    High-res editorial frame
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
