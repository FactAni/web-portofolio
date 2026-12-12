import React, { useRef } from 'react';
import { CheckCircle2, MapPin, Milestone } from 'lucide-react';
import { TIMELINE_ITEMS } from '../data/portfolioData';

interface TimelinePanelProps {
  activeIdx: number;
  onChangeIdx: (idx: number) => void;
}

export const TimelinePanel: React.FC<TimelinePanelProps> = ({
  activeIdx,
  onChangeIdx,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const cards = Array.from(el.querySelectorAll('[data-timeline-idx]'));
    const containerTop = el.getBoundingClientRect().top;
    let bestIdx = activeIdx;
    let bestDist = Infinity;

    cards.forEach((card) => {
      const idx = Number(card.getAttribute('data-timeline-idx'));
      const dist = Math.abs(card.getBoundingClientRect().top - containerTop - 24);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });

    if (bestIdx !== activeIdx) {
      onChangeIdx(bestIdx);
    }
  };

  const jumpTo = (idx: number) => {
    onChangeIdx(idx);
    const el = scrollRef.current?.querySelector(`[data-timeline-idx="${idx}"]`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  return (
    <div className="space-y-3.5">
      <div>
        <span className="font-mono-tech text-[11px] uppercase tracking-wider text-emerald-400">
          CAREER TIMELINE • SCROLL SYNCED 3D
        </span>
        <h2 className="mt-1 font-display text-xl font-bold text-white">
          Perjalanan 2023 → 2026
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          Gulir daftar di bawah atau klik tiap fase — kamera 3D akan bergeser mengikuti lintasan pilar karier dari PLTS hingga pelatihan di China.
        </p>
      </div>

      {/* Quick Phase Pills */}
      <div className="grid grid-cols-4 gap-1.5">
        {TIMELINE_ITEMS.map((item, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={item.id}
              onClick={() => jumpTo(idx)}
              className={`px-2 py-1.5 rounded-lg text-[11px] font-mono-tech font-semibold transition cursor-pointer border ${
                active
                  ? 'bg-emerald-400/20 border-emerald-400 text-emerald-200'
                  : 'bg-slate-900/70 border-slate-700/70 text-slate-400 hover:text-slate-200'
              }`}
            >
              {item.year}
            </button>
          );
        })}
      </div>

      {/* Scrollable Timeline Stream */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="max-h-[360px] overflow-y-auto scada-scroll pr-1.5 space-y-3 relative"
      >
        {TIMELINE_ITEMS.map((item, idx) => {
          const active = idx === activeIdx;
          return (
            <div
              key={item.id}
              data-timeline-idx={idx}
              onClick={() => onChangeIdx(idx)}
              className={`rounded-xl p-3.5 border transition cursor-pointer ${
                active
                  ? 'bg-slate-900/95 border-emerald-400/60 shadow-lg shadow-emerald-500/10'
                  : 'bg-slate-900/55 border-slate-800 hover:border-slate-600'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded"
                  style={{
                    backgroundColor: `${item.badgeColor}20`,
                    color: item.badgeColor,
                    border: `1px solid ${item.badgeColor}55`,
                  }}
                >
                  <Milestone className="w-3 h-3" />
                  {item.phase}
                </span>
                <span className="font-mono-tech text-xs font-bold text-slate-200">
                  {item.year}
                </span>
              </div>

              <h3 className="mt-2 font-display text-sm sm:text-base font-bold text-white">
                {item.title}
              </h3>

              <div className="mt-1 flex items-center gap-1.5 text-[11px] text-slate-400">
                <MapPin className="w-3 h-3 text-emerald-400" />
                <span>
                  {item.organization} • {item.location}
                </span>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                {item.summary}
              </p>

              <ul className="mt-2.5 space-y-1.5">
                {item.highlights.map((h, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-[11px] text-slate-300"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
};
