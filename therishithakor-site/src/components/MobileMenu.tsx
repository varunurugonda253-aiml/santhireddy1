import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { useLocalClock } from './Header';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  onGoSection: (section: 'home' | 'about') => void;
  onOpenDoor: (doorId: number) => void;
  onOpenHire: () => void;
}

const MENU_ITEMS = [
  { num: '01', label: 'Home', kind: 'section' as const, target: 'home' as const },
  { num: '02', label: 'Python Developer', kind: 'door' as const, doorId: 0 },
  { num: '03', label: 'Full Stack Developer', kind: 'door' as const, doorId: 1 },
  { num: '04', label: 'Problem Solving', kind: 'door' as const, doorId: 2 },
  { num: '05', label: 'Communication Skills', kind: 'door' as const, doorId: 3 },
  { num: '06', label: 'My story', kind: 'section' as const, target: 'about' as const },
  { num: '07', label: 'Contact', kind: 'hire' as const },
];

export function MobileMenu({
  open,
  onClose,
  onGoSection,
  onOpenDoor,
  onOpenHire,
}: MobileMenuProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const { timeStr } = useLocalClock();

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      prev?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="navm"
          className="navm"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="shell flex items-center justify-between py-5">
            <span className="flex items-center gap-2 text-xl font-semibold tracking-tight text-white">
              <svg
                aria-hidden="true"
                viewBox="0 0 48 48"
                className="h-6 w-6 text-[#C4B0B0]"
                fill="currentColor"
              >
                <path d="M24 2c2.2 13.8 7.9 19.6 22 22-14.1 2.4-19.8 8.2-22 22-2.2-13.8-7.9-19.6-22-22 14.1-2.4 19.8-8.2 22-22Z" />
              </svg>
              Sannith
            </span>

            <button
              ref={closeRef}
              type="button"
              id="navClose"
              className="close-btn"
              onClick={onClose}
            >
              <X size={14} aria-hidden="true" />
              Close
            </button>
          </div>

          <nav className="shell flex flex-1 flex-col justify-center overflow-y-auto" aria-label="Menu">
            <ul className="flex flex-col gap-1">
              {MENU_ITEMS.map((item, idx) => (
                <motion.li
                  key={item.num}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 + idx * 0.045, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <button
                    type="button"
                    className="navm__item group"
                    onClick={() => {
                      onClose();
                      if (item.kind === 'section') onGoSection(item.target);
                      else if (item.kind === 'door') onOpenDoor(item.doorId);
                      else onOpenHire();
                    }}
                  >
                    <small className="text-base font-normal text-white/35 transition-colors group-hover:text-[#C4B0B0]">
                      {item.num}
                    </small>
                    <span className="text-white/75 transition-colors group-hover:text-white">
                      {item.label}
                    </span>
                  </button>
                </motion.li>
              ))}
            </ul>
          </nav>

          <div className="shell flex flex-col gap-3 border-t border-white/10 py-6 text-xs uppercase tracking-wider text-white/45 sm:flex-row sm:items-center sm:justify-between">
            <span>
              Local time — <span className="text-white/75">{timeStr}</span>
            </span>
            <button
              type="button"
              id="navStart"
              className="min-h-[44px] text-left font-medium text-white/80 hover:text-white hover:underline"
              onClick={() => {
                onClose();
                onOpenHire();
              }}
            >
              Contact me →
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
