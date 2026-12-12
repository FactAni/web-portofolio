import React from 'react';
import { Compass, Sparkles, Target } from 'lucide-react';
import { LEARNING_ROADMAP } from '../data/portfolioData';

export const LearningPanel: React.FC = () => {
  return (
    <div className="space-y-4">
      <div>
        <span className="font-mono-tech text-[11px] uppercase tracking-wider text-cyan-400">
          CAREER TRAJECTORY • ACTIVE GROWTH
        </span>
        <h2 className="mt-1 font-display text-xl font-bold text-white">
          Sedang Saya Pelajari
        </h2>
      </div>

      {/* Career North Star Card */}
      <div className="rounded-xl bg-gradient-to-br from-cyan-500/15 via-slate-900/90 to-amber-500/10 border border-cyan-400/35 p-3.5 space-y-2">
        <div className="flex items-center gap-2 text-cyan-300 font-semibold text-xs sm:text-sm">
          <Target className="w-4 h-4 shrink-0" />
          <span>{LEARNING_ROADMAP.visionTitle}</span>
        </div>
        <p className="text-xs leading-relaxed text-slate-200">
          {LEARNING_ROADMAP.visionStatement}
        </p>
      </div>

      {/* Active Learning Pillars */}
      <div className="space-y-2.5">
        {LEARNING_ROADMAP.topics.map((topic) => (
          <div
            key={topic.id}
            className="rounded-xl bg-slate-900/80 border border-slate-700/70 p-3.5 space-y-2"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-cyan-400">
                  {topic.category}
                </span>
                <h3 className="font-display text-sm font-bold text-white mt-0.5">
                  {topic.title}
                </h3>
              </div>
              <span className="shrink-0 font-mono-tech text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-200">
                {topic.status}
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              {topic.description}
            </p>

            {/* Progress Bar */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[10px] font-mono-tech text-slate-400">
                <span>Tingkat Pendalaman</span>
                <span className="text-cyan-300 font-semibold">
                  {topic.progress}%
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-amber-400 transition-all duration-700"
                  style={{ width: `${topic.progress}%` }}
                />
              </div>
            </div>

            {/* Focus Tools */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {topic.tools.map((tool) => (
                <span
                  key={tool}
                  className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded bg-slate-800/90 text-slate-300 border border-slate-700"
                >
                  <Sparkles className="w-2.5 h-2.5 text-amber-400" />
                  {tool}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 text-[11px] text-slate-400">
        <Compass className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
        <span>
          Fokus transisi: dari respons reaktif di lapangan menjadi pencegahan kegagalan berbasis kondisi aset (Condition-Based & Predictive Maintenance).
        </span>
      </div>
    </div>
  );
};
