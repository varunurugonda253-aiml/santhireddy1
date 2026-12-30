import { ArrowRight, ArrowUp, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DOORS, OWNER_PROFILE } from '../data/portfolioData';
import { useLocalClock } from './Header';

interface FooterProps {
  onOpenDoor: (doorId: number) => void;
  onGoSection: (section: 'home' | 'works' | 'about') => void;
  onOpenHire: () => void;
}

export function Footer({ onOpenDoor, onGoSection, onOpenHire }: FooterProps) {
  const { timeStr } = useLocalClock();
  const [showPrivacy, setShowPrivacy] = useState(false);

  return (
    <div className="sfw">
      <footer className="sf" id="contact-footer">
        <div className="sf__word" aria-hidden="true">
          <span className="hidden md:inline-block">SANNITH REDDY</span>
          <span className="inline-block md:hidden">SANNITH</span>
        </div>

        <div className="shell relative z-10 pb-8 pt-20 sm:pt-28">
          <p className="sf__eye">
            <i aria-hidden="true" /> OPEN TO INTERNSHIPS &amp; HACKATHONS
          </p>

          <h2 className="sf__h" id="sfTitle">
            Have an idea or role?
            <span>Let&apos;s connect &amp; build.</span>
          </h2>

          <p className="sf__p">{OWNER_PROFILE.about}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenHire}
              className="group inline-flex min-h-[56px] items-center gap-3 rounded-full bg-[#E8E4E0] pl-6 pr-2 text-base font-semibold text-[#1A1818] transition-transform hover:-translate-y-0.5"
            >
              Contact me
              <b className="grid h-10 w-10 place-items-center rounded-full bg-[#1A1818] text-[#E8E4E0] transition-transform group-hover:translate-x-0.5">
                <ArrowRight size={17} />
              </b>
            </button>

            <button
              type="button"
              onClick={() => onGoSection('works')}
              className="inline-flex min-h-[56px] items-center rounded-full border border-[#E8E4E0]/25 px-6 text-base font-medium text-[#E8E4E0] transition-colors hover:bg-white/10"
            >
              See my skills
            </button>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-9 border-t border-[#E8E4E0]/15 pt-10 md:grid-cols-4">
            <div className="col-span-2">
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#E8E4E0]/65">
                SKILLS &amp; FOCUS
              </h3>
              <ul className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-3">
                {DOORS.map((door) => (
                  <li key={door.id}>
                    <button
                      type="button"
                      data-door={door.id}
                      onClick={() => onOpenDoor(door.id)}
                      className="min-h-[44px] text-left text-[15px] font-medium text-[#E8E4E0]/85 transition-colors hover:text-white"
                    >
                      {door.navLabel}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#E8E4E0]/65">
                NAVIGATE
              </h3>
              <ul className="flex flex-col gap-1">
                <li>
                  <button
                    type="button"
                    onClick={() => onGoSection('home')}
                    className="min-h-[44px] text-[15px] font-medium text-[#E8E4E0]/85 transition-colors hover:text-white"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onGoSection('about')}
                    className="min-h-[44px] text-[15px] font-medium text-[#E8E4E0]/85 transition-colors hover:text-white"
                  >
                    Education &amp; story
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenHire}
                    className="min-h-[44px] text-[15px] font-medium text-[#E8E4E0]/85 transition-colors hover:text-white"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#E8E4E0]/65">
                CONTACT &amp; STATUS
              </h3>
              <ul className="flex flex-col gap-2 text-[15px] text-[#E8E4E0]/85">
                <li>{OWNER_PROFILE.location}</li>
                <li>
                  <a
                    href={OWNER_PROFILE.phoneHref}
                    className="underline decoration-[#E8E4E0]/30 underline-offset-4 hover:text-white"
                  >
                    {OWNER_PROFILE.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${OWNER_PROFILE.email}`}
                    className="underline decoration-[#E8E4E0]/30 underline-offset-4 hover:text-white"
                  >
                    {OWNER_PROFILE.email}
                  </a>
                </li>
                <li className="tnum">Local time {timeStr}</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-[13px] text-[#E8E4E0]/70">
            <p>© 2026 {OWNER_PROFILE.fullName}. B.Tech CSE, SR University.</p>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setShowPrivacy(true)}
                className="underline decoration-[#E8E4E0]/35 underline-offset-4 hover:text-[#E8E4E0]"
              >
                Privacy &amp; credits
              </button>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="font-medium hover:text-[#E8E4E0]"
              >
                Back to top ↑
              </button>
            </div>
          </div>
        </div>
      </footer>

      {showPrivacy && (
        <div
          className="fixed inset-0 z-[116] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Privacy and credits"
          onClick={() => setShowPrivacy(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-6 text-[var(--foreground)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Privacy &amp; Credits</h3>
              <button
                type="button"
                onClick={() => setShowPrivacy(false)}
                className="rounded-full p-2 hover:bg-[var(--surface)]"
                aria-label="Close dialog"
              >
                <X size={16} />
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[rgba(var(--fg-rgb),0.75)]">
              Portfolio of {OWNER_PROFILE.fullName} ({OWNER_PROFILE.title},{' '}
              {OWNER_PROFILE.university}). Only theme and cookie banner preferences are stored
              locally in your browser.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [onDarkFooter, setOnDarkFooter] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setVisible(y > 380);
      setProgress(Math.min(1, Math.max(0, y / max)));
      const footer = document.getElementById('contact-footer');
      if (footer) {
        setOnDarkFooter(footer.getBoundingClientRect().top < window.innerHeight - 60);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const radius = 23;
  const circumference = 2 * Math.PI * radius;

  return (
    <button
      type="button"
      className={`totop ${visible ? 'opacity-100 translate-y-0 scale-100' : 'pointer-events-none opacity-0 translate-y-3 scale-90'}`}
      data-on={onDarkFooter ? 'dark' : 'light'}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
    >
      <svg className="pointer-events-none absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 52 52">
        <circle
          cx="26"
          cy="26"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeOpacity="0.85"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - progress)}
        />
      </svg>
      <ArrowUp size={18} />
    </button>
  );
}

export function CookieBanner() {
  const [choice, setChoice] = useState<'pending' | 'yes' | 'no'>(() => {
    try {
      const saved = localStorage.getItem('rishi-analytics');
      if (saved === 'yes' || saved === 'no') return saved;
    } catch {
      // ignore storage errors
    }
    return 'pending';
  });

  if (choice !== 'pending') return null;

  const choose = (val: 'yes' | 'no') => {
    try {
      localStorage.setItem('rishi-analytics', val);
    } catch {
      // ignore
    }
    setChoice(val);
  };

  return (
    <div
      className="fixed bottom-4 left-1/2 z-[90] flex w-[min(34rem,calc(100%-2rem))] -translate-x-1/2 flex-col items-stretch gap-3 rounded-[1.25rem] border border-[#E8E4E0]/15 bg-[#1A1818] p-3.5 px-4 text-sm text-[#E8E4E0] shadow-2xl sm:flex-row sm:items-center sm:gap-4"
      role="region"
      aria-label="Analytics choice"
    >
      <p className="m-0 flex-1 text-[13px] leading-snug text-[#E8E4E0]/85">
        May I count your visit with analytics? It sets a local preference.
      </p>
      <div className="flex flex-none gap-2">
        <button
          type="button"
          onClick={() => choose('no')}
          className="h-10 rounded-full border border-[#E8E4E0]/25 px-4 text-[13px] font-semibold text-[#E8E4E0] hover:bg-white/10"
        >
          No thanks
        </button>
        <button
          type="button"
          onClick={() => choose('yes')}
          className="h-10 rounded-full bg-[#E8E4E0] px-4 text-[13px] font-semibold text-[#1A1818] hover:bg-white"
        >
          Allow
        </button>
      </div>
    </div>
  );
}
