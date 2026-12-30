import { Check } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { DOORS, type DoorConfig } from '../data/portfolioData';

interface DoorsSectionProps {
  onOpenDoor: (doorId: number) => void;
}

export function DoorsSection({ onOpenDoor }: DoorsSectionProps) {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [pressingId, setPressingId] = useState<number | null>(null);
  const [enteringId, setEnteringId] = useState<number | null>(null);
  const [mobileActiveIdx, setMobileActiveIdx] = useState(0);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number; visible: boolean }>({
    x: 0,
    y: 0,
    visible: false,
  });

  const rowRef = useRef<HTMLUListElement>(null);

  // Track horizontal swipe on mobile to update active dot and info panel
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const onScroll = () => {
      if (window.innerWidth > 900) return;
      const center = row.scrollLeft + row.clientWidth / 2;
      const items = Array.from(row.children) as HTMLElement[];
      let best = 0;
      let bestDist = Infinity;
      items.forEach((el, idx) => {
        const elCenter = el.offsetLeft + el.offsetWidth / 2;
        const dist = Math.abs(center - elCenter);
        if (dist < bestDist) {
          bestDist = dist;
          best = idx;
        }
      });
      setMobileActiveIdx(best);
    };
    row.addEventListener('scroll', onScroll, { passive: true });
    return () => row.removeEventListener('scroll', onScroll);
  }, []);

  const handleDoorClick = (door: DoorConfig) => {
    setPressingId(door.id);
    window.setTimeout(() => {
      setPressingId(null);
      setEnteringId(door.id);
      window.setTimeout(() => {
        setEnteringId(null);
        setCursorPos((c) => ({ ...c, visible: false }));
        onOpenDoor(door.id);
      }, 360);
    }, 150);
  };

  const activeDoorForInfo: DoorConfig =
    hoveredId !== null
      ? DOORS[hoveredId]
      : DOORS[mobileActiveIdx] ?? DOORS[0];

  // Position #dinfo on the opposite side of the hovered door so it sits cleanly over ghosted neighbors
  const dinfoSideStyle: React.CSSProperties =
    hoveredId !== null
      ? hoveredId <= 1
        ? { left: '46%', right: 'auto' }
        : { left: '4%', right: 'auto' }
      : { left: '46%', right: 'auto' };

  return (
    <section id="works" className="doors" aria-labelledby="doorsTitle">
      <div className="shell doors__wall">
        <h2 className="sr-only" id="doorsTitle">
          My work, one door per skill
        </h2>
        <p className="paint" aria-hidden="true">
          Magic happens behind the doors
        </p>

        {/* Live scope card: floating over adjacent doors on desktop hover, static banner on mobile */}
        <div className="doors__stage">
          <div
            className={`dinfo ${hoveredId !== null ? 'on' : ''}`}
            id="dinfo"
            aria-live="polite"
            style={window.innerWidth > 900 ? dinfoSideStyle : undefined}
          >
            <h3 className="dinfo__h">{activeDoorForInfo.hoverTitle}</h3>
            <p className="dinfo__t">{activeDoorForInfo.hoverEyebrow}</p>
            <ul className="dinfo__p">
              {activeDoorForInfo.hoverPoints.map((pt) => (
                <li key={pt}>
                  <span
                    className="inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-[#6B5C5C] text-[#F4F1EE]"
                    aria-hidden="true"
                  >
                    <Check size={12} strokeWidth={2.75} />
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-3 flex items-center gap-1.5 md:hidden" aria-hidden="true">
            {DOORS.map((d, idx) => (
              <i
                key={d.id}
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  mobileActiveIdx === idx
                    ? 'w-5 bg-[var(--foreground)]'
                    : 'w-1.5 bg-[rgba(var(--fg-rgb),0.22)]'
                }`}
              />
            ))}
          </div>

          <ul
            ref={rowRef}
            className={`doors__row ${hoveredId !== null ? 'has-active' : ''}`}
          >
            {DOORS.map((door) => {
              const isOn = hoveredId === door.id;
              const isPress = pressingId === door.id;
              const isEntering = enteringId === door.id;
              return (
                <li
                  key={door.id}
                  className={`unit ${isOn ? 'on' : ''} ${isPress ? 'press' : ''} ${
                    isEntering ? 'entering' : ''
                  }`}
                  style={
                    {
                      '--i': door.id,
                      '--door': door.color,
                      '--door-dk': door.colorDark,
                      '--glow': door.glowRgb,
                      '--o': isOn ? 1 : 0,
                    } as React.CSSProperties
                  }
                >
                  <button
                    type="button"
                    className="doorway"
                    aria-label={`Open the ${door.hoverTitle} door`}
                    aria-description={`${door.hoverEyebrow}: ${door.hoverPoints.join(', ')}`}
                    onMouseEnter={(e) => {
                      setHoveredId(door.id);
                      setCursorPos({ x: e.clientX, y: e.clientY, visible: true });
                    }}
                    onMouseMove={(e) => {
                      setCursorPos({ x: e.clientX, y: e.clientY, visible: true });
                    }}
                    onMouseLeave={() => {
                      setHoveredId(null);
                      setCursorPos((c) => ({ ...c, visible: false }));
                    }}
                    onFocus={() => setHoveredId(door.id)}
                    onBlur={() => setHoveredId((prev) => (prev === door.id ? null : prev))}
                    onClick={() => handleDoorClick(door)}
                  >
                    <span className="casing" aria-hidden="true" />
                    <span className="opening">
                      <span className="room" aria-hidden="true" />
                      <span className="door">
                        <span className="door__flute" aria-hidden="true" />
                        <span className="plate">{door.plateTitle}</span>
                        <span className="handle" aria-hidden="true">
                          <span className="handle__lever" />
                          <span className="handle__lock" />
                        </span>
                      </span>
                      <span className="sill" aria-hidden="true" />
                    </span>
                    {/* Visible mobile / hover assistive tap cue */}
                    <span className="pointer-events-none absolute inset-x-0 bottom-4 z-10 flex justify-center md:hidden">
                      <span className="rounded-full bg-[var(--btn-bg)] px-4 py-1.5 text-xs font-medium text-[var(--btn-fg)] shadow-lg">
                        Click to enter
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Custom cursor badge on desktop fine pointer devices */}
      <div
        className={`door-cursor ${cursorPos.visible && hoveredId !== null ? 'opacity-100' : 'opacity-0'}`}
        style={{
          transform: `translate(${cursorPos.x + 14}px, ${cursorPos.y - 18}px)`,
        }}
        aria-hidden="true"
      >
        Click to enter
      </div>
    </section>
  );
}
