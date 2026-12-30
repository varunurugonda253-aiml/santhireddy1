import { useState } from 'react';
import type { PhotoTile, ProjectEntry } from '../data/portfolioData';

export function ProjectMockup({ project }: { project: ProjectEntry }) {
  const [pyInput, setPyInput] = useState(5);

  const isPhone = project.mockupKind === 'mobile-app-vision';

  if (isPhone) {
    return (
      <div className="mx-auto flex w-[260px] flex-none flex-col items-center">
        <div className="relative aspect-[9/19] w-full rounded-[2.6rem] border-[7px] border-[#1B1A19] bg-[#101012] p-3 text-white shadow-[0_28px_60px_-18px_rgba(0,0,0,0.45)]">
          <div className="mb-3 flex items-center justify-between px-2 pt-0.5 text-[10px] font-semibold">
            <span>9:41</span>
            <span className="h-3.5 w-16 rounded-full bg-black" aria-hidden="true" />
            <span className="text-[9px] opacity-80">SRU</span>
          </div>

          <div className="flex h-[calc(100%-2rem)] flex-col justify-between text-left">
            <div>
              <p className="text-sm font-semibold">Utility App Concept</p>
              <p className="mt-1 text-[11px] text-white/60">
                Technology-driven ideas that simplify everyday tasks.
              </p>

              <div className="mt-4 space-y-2">
                {[
                  { title: 'Clean Interface', tag: 'HTML & CSS study' },
                  { title: 'Python Logic Core', tag: 'Problem Solving' },
                  { title: 'Data & Statistics', tag: 'Analytical interest' },
                ].map((item) => (
                  <div key={item.title} className="rounded-xl bg-white/8 p-2.5 text-[11px]">
                    <p className="font-medium text-white">{item.title}</p>
                    <p className="mt-0.5 text-[10px] text-pink-300/80">{item.tag}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-pink-600/80 py-2 text-center text-[11px] font-semibold">
              B.Tech CSE · 2025–2029
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="rounded-[1.25rem] border-[6px] border-[#1A1818] bg-[#141312] p-1 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.4)]">
        <div className="overflow-hidden rounded-[0.85rem] bg-[#F7F4F0] text-[#1A1818]">
          {project.mockupKind === 'python-logic' && (
            <div className="min-h-[250px] bg-[#0F172A] p-5 font-mono text-xs text-slate-200">
              <div className="mb-3 flex items-center justify-between text-[10px] text-sky-300">
                <span>python_fundamentals.py</span>
                <span className="rounded bg-sky-500/20 px-2 py-0.5">2025 STUDY</span>
              </div>
              <pre className="leading-relaxed text-slate-300">
{`def solve_sequence(n):
    steps = [i * i for i in range(1, n + 1)]
    return sum(steps)

print("Output:", solve_sequence(${pyInput}))`}
              </pre>
              <div className="mt-4 flex items-center justify-between rounded-lg bg-white/8 p-2.5">
                <span className="text-[11px] text-emerald-400">
                  → Result: {Array.from({ length: pyInput }, (_, i) => (i + 1) ** 2).reduce((a, b) => a + b, 0)}
                </span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setPyInput((v) => Math.max(1, v - 1))}
                    className="rounded bg-white/15 px-2 py-0.5 text-[10px]"
                  >
                    n - 1
                  </button>
                  <button
                    type="button"
                    onClick={() => setPyInput((v) => Math.min(10, v + 1))}
                    className="rounded bg-sky-500 px-2 py-0.5 text-[10px] font-semibold text-black"
                  >
                    n + 1
                  </button>
                </div>
              </div>
            </div>
          )}

          {project.mockupKind === 'data-stats-study' && (
            <div className="min-h-[250px] bg-white p-5">
              <div className="flex justify-between text-xs font-semibold">
                <span>Data &amp; Statistics Notes</span>
                <span className="text-sky-700">Analytical Focus</span>
              </div>
              <div className="mt-4 flex h-32 items-end gap-3 border-b border-black/15 px-2 pb-1">
                {[38, 62, 50, 78, 92, 68].map((h, idx) => (
                  <div key={idx} className="flex flex-1 flex-col items-center gap-1">
                    <div
                      className="w-full rounded-t bg-[#22304A]"
                      style={{ height: `${h}%` }}
                    />
                    <span className="text-[9px] text-black/50">S{idx + 1}</span>
                  </div>
                ))}
              </div>
              <p className="mt-2 text-[11px] text-black/65">
                Combining Python logical thinking with interest in data and statistics.
              </p>
            </div>
          )}

          {project.mockupKind === 'html-css-study' && (
            <div className="min-h-[250px] bg-[#FAF7F2] p-5">
              <div className="flex items-center justify-between border-b border-black/10 pb-2 text-xs font-semibold">
                <span>index.html &amp; style.css</span>
                <span className="text-purple-700">Web Basics (2025)</span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3 text-[11px]">
                <div className="rounded-xl bg-[#1A1818] p-3 font-mono text-white">
                  <p className="text-purple-300">&lt;header&gt;</p>
                  <p className="pl-3">&lt;h1&gt;Hello&lt;/h1&gt;</p>
                  <p className="text-purple-300">&lt;/header&gt;</p>
                </div>
                <div className="flex flex-col justify-between rounded-xl border border-black/10 bg-white p-3">
                  <div className="h-3 w-16 rounded bg-purple-600/25" />
                  <p className="font-semibold">Simple Webpage Design</p>
                  <div className="h-6 rounded bg-[#4A3540] text-center leading-6 text-[10px] text-white">
                    CSS Box Layout
                  </div>
                </div>
              </div>
            </div>
          )}

          {(project.mockupKind === 'hackathon-sprint' ||
            project.mockupKind === 'problem-steps') && (
            <div className="min-h-[250px] bg-[#131814] p-5 text-[#E8E4E0]">
              <div className="flex justify-between text-[10px] text-emerald-300">
                <span>SR UNIVERSITY · 2025</span>
                <span>HACKATHON &amp; LOGIC</span>
              </div>
              <p className="mt-2 text-xl font-semibold">{project.title}</p>
              <div className="mt-4 space-y-2 text-xs">
                {[
                  '01 · Analyze problem statement & constraints',
                  '02 · Outline logical steps & data requirements',
                  '03 · Build & iterate collaboratively with peers',
                ].map((line) => (
                  <div key={line} className="rounded-lg bg-white/8 px-3 py-2">
                    {line}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mx-auto h-6 w-12 bg-gradient-to-b from-[#B4B0AB] to-[#D8D4CF]" aria-hidden="true" />
      <div
        className="mx-auto h-2 w-28 rounded-full bg-gradient-to-r from-[#C8C3BE] via-[#EAE6E2] to-[#C8C3BE] shadow-sm"
        aria-hidden="true"
      />
    </div>
  );
}

export function PhotographyArtCard({ tile }: { tile: PhotoTile }) {
  const [c1, c2, c3] = tile.palette;
  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-lg border border-white/10"
      style={{
        background: `radial-gradient(circle at 30% 25%, ${c2}55, transparent 58%), linear-gradient(155deg, ${c1} 0%, #09090B 100%)`,
      }}
    >
      <svg
        viewBox="0 0 400 300"
        className="h-full w-full object-cover opacity-85"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`glow-${tile.id}`} cx="50%" cy="40%" r="55%">
            <stop offset="0%" stopColor={c3} stopOpacity="0.65" />
            <stop offset="55%" stopColor={c2} stopOpacity="0.25" />
            <stop offset="100%" stopColor={c1} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="300" fill={`url(#glow-${tile.id})`} />
        <rect x="115" y="45" width="170" height="210" rx="14" fill={c1} stroke={c3} strokeOpacity="0.4" />
        <circle cx="200" cy="145" r="34" fill={c2} opacity="0.45" />
      </svg>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-3.5 text-left">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-white/60">
          {tile.category}
        </span>
        <p className="text-sm font-semibold text-white">{tile.title}</p>
      </div>
    </div>
  );
}
