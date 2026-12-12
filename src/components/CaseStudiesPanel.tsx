import React from 'react';
import {
  AlertTriangle,
  CheckCircle,
  ChevronRight,
  Eye,
  Flame,
  Lightbulb,
  Search,
  Shield,
  Wrench,
} from 'lucide-react';
import { CASE_STUDIES, PROFILE, type CaseStudy } from '../data/portfolioData';

interface CaseStudiesPanelProps {
  selectedCaseId: CaseStudy['id'] | null;
  onSelectCase: (id: CaseStudy['id'] | null) => void;
  thermalMode: boolean;
  onToggleThermal: () => void;
}

const STEP_META = [
  {
    key: 'gejala' as const,
    num: '01',
    label: 'Gejala',
    color: 'text-rose-300 border-rose-400/35 bg-rose-500/10',
    icon: AlertTriangle,
  },
  {
    key: 'pengecekan' as const,
    num: '02',
    label: 'Pengecekan',
    color: 'text-sky-300 border-sky-400/35 bg-sky-500/10',
    icon: Search,
  },
  {
    key: 'temuan' as const,
    num: '03',
    label: 'Temuan',
    color: 'text-amber-300 border-amber-400/35 bg-amber-500/10',
    icon: Eye,
  },
  {
    key: 'tindakan' as const,
    num: '04',
    label: 'Tindakan',
    color: 'text-emerald-300 border-emerald-400/35 bg-emerald-500/10',
    icon: Wrench,
  },
  {
    key: 'pelajaran' as const,
    num: '05',
    label: 'Pelajaran (Reliability)',
    color: 'text-purple-300 border-purple-400/35 bg-purple-500/10',
    icon: Lightbulb,
  },
];

export const CaseStudiesPanel: React.FC<CaseStudiesPanelProps> = ({
  selectedCaseId,
  onSelectCase,
  thermalMode,
  onToggleThermal,
}) => {
  const activeCase = CASE_STUDIES.find((c) => c.id === selectedCaseId) ?? null;

  return (
    <div className="space-y-4">
      <div>
        <span className="font-mono-tech text-[11px] uppercase tracking-wider text-orange-400">
          RELIABILITY CASE LOG • FORMAT 5 LANGKAH
        </span>
        <h2 className="mt-1 font-display text-xl font-bold text-white">
          Studi Kasus Gangguan & Deteksi Dini
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          Klik kartu kasus (atau klik langsung Crane Grabber / Ruang Trafo di dunia 3D) untuk membuka alur analisis: <span className="text-slate-200">Gejala → Pengecekan → Temuan → Tindakan → Pelajaran</span>.
        </p>
      </div>

      {/* Case Selector Cards */}
      <div className="grid grid-cols-1 gap-2.5">
        {CASE_STUDIES.map((cs) => {
          const isOpen = cs.id === selectedCaseId;
          return (
            <button
              key={cs.id}
              onClick={() => onSelectCase(isOpen ? null : cs.id)}
              className={`w-full text-left rounded-xl p-3.5 border transition cursor-pointer ${
                isOpen
                  ? 'bg-orange-500/15 border-orange-400/60 shadow-lg shadow-orange-500/10'
                  : 'bg-slate-900/75 border-slate-700/70 hover:border-orange-400/40'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-wider text-orange-300">
                    {cs.badge}
                  </span>
                  <h3 className="mt-1 font-display text-sm sm:text-base font-bold text-white">
                    {cs.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {cs.equipment}
                  </p>
                </div>
                <span
                  className={`shrink-0 inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-lg ${
                    isOpen
                      ? 'bg-orange-400 text-slate-950 font-semibold'
                      : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  <span>{isOpen ? 'Terbuka' : 'Buka'}</span>
                  <ChevronRight
                    className={`w-3.5 h-3.5 transition-transform ${
                      isOpen ? 'rotate-90' : ''
                    }`}
                  />
                </span>
              </div>

              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {cs.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] px-2 py-0.5 rounded bg-slate-800/90 text-slate-300 border border-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </button>
          );
        })}
      </div>

      {/* Expanded 5-Step Reliability Analysis */}
      {activeCase ? (
        <div className="rounded-xl bg-slate-950/85 border border-orange-400/35 p-3.5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800">
            <div className="text-xs font-semibold text-orange-300">
              Alur Analisis Reliability: {activeCase.id === 'trafo-overheat' ? 'Predictive Maintenance' : 'Root Cause Troubleshooting'}
            </div>
            {activeCase.id === 'trafo-overheat' && (
              <button
                onClick={onToggleThermal}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition cursor-pointer ${
                  thermalMode
                    ? 'bg-orange-500 text-white'
                    : 'bg-orange-500/15 text-orange-300 border border-orange-400/40 hover:bg-orange-500/25'
                }`}
              >
                <Flame className="w-3.5 h-3.5" />
                <span>{thermalMode ? 'Mode Termovisi 3D Aktif' : 'Lihat Efek Termovisi 3D'}</span>
              </button>
            )}
          </div>

          {/* 5 Steps */}
          <div className="space-y-2.5">
            {STEP_META.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.key}
                  className={`rounded-lg border p-3 ${step.color}`}
                >
                  <div className="flex items-center gap-2 font-mono-tech text-[11px] font-bold uppercase tracking-wider">
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {step.num}. {step.label}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-200">
                    {activeCase.steps[step.key]}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Impact Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
            {activeCase.metricsImpact.map((m) => (
              <div
                key={m.label}
                className="rounded-lg bg-slate-900 border border-slate-800 px-2.5 py-2"
              >
                <div className="text-[10px] text-slate-400">{m.label}</div>
                <div className="mt-0.5 text-xs font-semibold text-emerald-300 flex items-center gap-1">
                  <CheckCircle className="w-3 h-3 shrink-0" />
                  <span>{m.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="rounded-xl bg-slate-900/60 border border-dashed border-slate-700 p-4 text-center text-xs text-slate-400">
          Pilih salah satu studi kasus di atas (atau klik objek 3D Crane Grabber / Trafo di layar) untuk membuka detail 5 langkah reliability.
        </div>
      )}

      <div className="flex items-start gap-2 text-[11px] text-slate-400">
        <Shield className="w-3.5 h-3.5 shrink-0 mt-0.5 text-slate-500" />
        <span>{PROFILE.confidentialityNote}</span>
      </div>
    </div>
  );
};
