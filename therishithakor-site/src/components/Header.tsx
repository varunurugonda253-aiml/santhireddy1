import { Menu } from 'lucide-react';
import { useEffect, useState } from 'react';

interface HeaderProps {
  activeSection: string;
  onGoSection: (section: 'home' | 'works' | 'about') => void;
  onOpenDoor: (doorId: number) => void;
  onOpenHire: () => void;
  onOpenMenu: () => void;
  activeDoorId: number | null;
}

export function useLocalClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15000);
    return () => window.clearInterval(id);
  }, []);

  const hours = now.getHours();
  const h12 = hours % 12 === 0 ? 12 : hours % 12;
  const mins = String(now.getMinutes()).padStart(2, '0');
  const suffix = hours >= 12 ? 'pm' : 'am';
  const timeStr = `${h12}:${mins}${suffix}`;

  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
  const dateStr = `${now.getDate()} ${months[now.getMonth()]}, ${now.getFullYear()}`;
  return { timeStr, dateStr };
}

export function Header({
  activeSection,
  onGoSection,
  onOpenDoor,
  onOpenHire,
  onOpenMenu,
  activeDoorId,
}: HeaderProps) {
  const [stuck, setStuck] = useState(false);
  const { timeStr, dateStr } = useLocalClock();

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navDoors = [
    { label: 'Python Developer', doorId: 0 },
    { label: 'Full Stack', doorId: 1 },
    { label: 'Problem Solving', doorId: 2 },
    { label: 'Communication', doorId: 3 },
  ];

  return (
    <header className={`hdr ${stuck ? 'stuck' : ''}`}>
      <div className="shell hdr__in">
        <nav aria-label="Primary">
          <ul className="nav">
            <li>
              <button
                type="button"
                aria-current={activeDoorId === null && activeSection === 'home' ? 'page' : undefined}
                onClick={() => onGoSection('home')}
              >
                <span>Home</span>
              </button>
            </li>
            {navDoors.map((item) => (
              <li key={item.doorId}>
                <button
                  type="button"
                  data-door={item.doorId}
                  aria-current={activeDoorId === item.doorId ? 'page' : undefined}
                  onClick={() => onOpenDoor(item.doorId)}
                >
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
            <li>
              <button
                type="button"
                aria-current={activeDoorId === null && activeSection === 'about' ? 'page' : undefined}
                onClick={() => onGoSection('about')}
              >
                <span>My story</span>
              </button>
            </li>
            <li>
              <button type="button" onClick={onOpenHire}>
                <span>Contact</span>
              </button>
            </li>
          </ul>
        </nav>

        <div className="hdr__right">
          <div className="chip clock" aria-label="Local time">
            <span className="clock__lbl">Local time</span>
            <span className="clock__time tnum">{timeStr}</span>
            <span className="clock__sep" aria-hidden="true">
              •
            </span>
            <span className="clock__date">{dateStr}</span>
          </div>

          <button
            type="button"
            className="chip menu-btn"
            id="menuBtn"
            aria-haspopup="dialog"
            aria-controls="navm"
            aria-label="Menu"
            onClick={onOpenMenu}
          >
            <span>
              <Menu size={16} aria-hidden="true" />
              <span className="word">Menu</span>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
