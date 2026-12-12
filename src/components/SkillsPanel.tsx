import React, { useState } from 'react';
import { Award, BadgeCheck, Cpu, Wrench } from 'lucide-react';
import { SKILLS_AND_CERTS, type SkillCard } from '../data/portfolioData';

type FilterGroup = 'all' | SkillCard['group'];

export const SkillsPanel: React.FC = () => {
  const [filter, setFilter] = useState<FilterGroup>('all');

  const items =
    filter === 'all'
      ? SKILLS_AND_CERTS
      : SKILLS_AND_CERTS.filter((s) => s.group === filter);

  const tabs: { id: FilterGroup; label: string }[] = [
    { id: 'all', label: 'Semua' },
    { id: 'sertifikat', label: 'Sertifikat' },
    { id: 'alat-ukur', label: 'Alat Ukur' },
    { id: 'kompetensi', label: 'Kompetensi' },
  ];

  const groupIcon = (group: SkillCard['group']) => {
    if (group === 'sertifikat') return <Award className="w-4 h-4 text-amber-400" />;
    if (group === 'alat-ukur') return <Wrench className="w-4 h-4 text-sky-400" />;
    return <Cpu className="w-4 h-4 text-emerald-400" />;
  };

  return (
    <div className="space-y-3.5">
      <div>
        <span className="font-mono-tech text-[11px] uppercase tracking-wider text-yellow-400">
          CREDENTIALS, INSTRUMENTS & SKILLS
        </span>
        <h2 className="mt-1 font-display text-xl font-bold text-white">
          Skill, Alat Ukur & Sertifikat
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          Kombinasi sertifikasi resmi (SKTTK & BNSP), penguasaan instrumen diagnostik, serta pengalaman praktis mesin listrik.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="grid grid-cols-4 gap-1.5">
        {tabs.map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-2 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                active
                  ? 'bg-amber-400/20 border-amber-400 text-amber-200'
                  : 'bg-slate-900/75 border-slate-700/70 text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Skill & Certificate Cards */}
      <div className="grid grid-cols-1 gap-2.5 max-h-[370px] overflow-y-auto scada-scroll pr-1">
        {items.map((item) => (
          <div
            key={item.id}
            className="rounded-xl bg-slate-900/80 border border-slate-700/70 hover:border-amber-400/40 p-3.5 transition space-y-2"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2.5">
                <div className="p-2 rounded-lg bg-slate-950 border border-slate-800 shrink-0 mt-0.5">
                  {groupIcon(item.group)}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono-tech text-[10px] text-slate-400">
                      {item.code}
                    </span>
                    {item.verified && (
                      <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-emerald-300">
                        <BadgeCheck className="w-3.5 h-3.5" />
                        Tersertifikasi
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-sm font-bold text-white leading-snug">
                    {item.title}
                  </h3>
                  <div className="text-[11px] text-amber-300/90 font-medium">
                    {item.issuerOrSpec}
                  </div>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              {item.description}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/80"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
