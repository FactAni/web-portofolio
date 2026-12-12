import React, { useEffect, useState } from 'react';
import {
  Activity,
  ArrowRight,
  Compass,
  Flame,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import {
  HERO_METRICS,
  PROFILE,
  type HeroMetric,
  type ZoneId,
} from '../data/portfolioData';

interface HeroPanelProps {
  onNavigate: (zone: ZoneId) => void;
  onStartDrive: () => void;
}

const AnimatedMetricCard: React.FC<{ metric: HeroMetric; delayMs: number }> = ({
  metric,
  delayMs,
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (metric.displayText) return;
    let rafId = 0;
    const duration = 1250;
    const startTimeout = window.setTimeout(() => {
      const startTime = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.round(metric.value * eased));
        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };
      rafId = requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      clearTimeout(startTimeout);
      cancelAnimationFrame(rafId);
    };
  }, [metric.value, metric.displayText, delayMs]);

  const accentClasses: Record<HeroMetric['accent'], string> = {
    amber: 'border-amber-400/35 text-amber-300 bg-amber-500/10',
    cyan: 'border-sky-400/35 text-sky-300 bg-sky-500/10',
    emerald: 'border-emerald-400/35 text-emerald-300 bg-emerald-500/10',
    orange: 'border-orange-400/35 text-orange-300 bg-orange-500/10',
  };

  return (
    <div
      className={`rounded-xl border px-3.5 py-3 transition-transform duration-200 hover:-translate-y-0.5 ${accentClasses[metric.accent]}`}
    >
      <div className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white">
        {metric.displayText ? (
          <span className="text-emerald-300">{metric.displayText}</span>
        ) : (
          <>
            {metric.prefix ?? ''}
            {count}
            <span className="text-base sm:text-lg font-semibold opacity-90">
              {metric.suffix}
            </span>
          </>
        )}
      </div>
      <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-200">
        {metric.label}
      </div>
      <p className="mt-0.5 text-[11px] leading-snug text-slate-400">
        {metric.sublabel}
      </p>
    </div>
  );
};

export const HeroPanel: React.FC<HeroPanelProps> = ({
  onNavigate,
  onStartDrive,
}) => {
  return (
    <div className="space-y-4">
      {/* Identity Header with Casual-Professional Portrait */}
      <div className="flex items-start gap-4">
        <div className="relative shrink-0">
          {PROFILE.photoUrl ? (
            <img
              src={PROFILE.photoUrl}
              alt={PROFILE.name}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-amber-400/50 shadow-lg"
            />
          ) : (
            <div
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-2 border-amber-400/45 bg-gradient-to-br from-slate-800 via-slate-900 to-sky-950 flex items-center justify-center overflow-hidden shadow-lg"
              title="Ganti dengan foto santai-profesional di src/data/portfolioData.ts"
            >
              {/* Stylized casual-professional engineer avatar (neutral slate backdrop, NOT red formal) */}
              <svg viewBox="0 0 80 80" className="w-full h-full">
                <defs>
                  <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#1e293b" />
                    <stop offset="100%" stopColor="#0f172a" />
                  </linearGradient>
                </defs>
                <rect width="80" height="80" fill="url(#bgGrad)" />
                <circle cx="40" cy="30" r="13" fill="#e2b49a" />
                <path
                  d="M27 28c1-9 25-11 26 0-3-4-7-6-13-6s-10 2-13 6z"
                  fill="#1e293b"
                />
                {/* Smart-casual navy polo collar + safety accent */}
                <path
                  d="M16 78c2-18 12-26 24-26s22 8 24 26z"
                  fill="#0f3460"
                />
                <path d="M33 52l7 10 7-10" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
                <circle cx="52" cy="64" r="3" fill="#10b981" />
              </svg>
            </div>
          )}
          <span
            className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-slate-950"
            title="Siap untuk peluang Reliability & Predictive Maintenance"
          />
        </div>

        <div className="min-w-0">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400/15 border border-amber-400/35 text-amber-300 font-mono-tech text-[10px] tracking-wider uppercase">
            <Activity className="w-3 h-3" />
            RUANG KONTROL PEMBANGKIT
          </div>
          <h1 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
            {PROFILE.name}
          </h1>
          <p className="mt-0.5 text-xs sm:text-sm font-medium text-sky-300">
            {PROFILE.headline}
          </p>
        </div>
      </div>

      {/* Core Narrative */}
      <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
        {PROFILE.tagline}
      </p>

      {/* 4 Count-Up KPIs */}
      <div className="grid grid-cols-2 gap-2.5">
        {HERO_METRICS.map((m, idx) => (
          <AnimatedMetricCard key={m.id} metric={m} delayMs={idx * 120} />
        ))}
      </div>

      {/* 3 Differentiator Highlights */}
      <div className="rounded-xl bg-slate-900/75 border border-slate-700/60 p-3 space-y-2">
        <div className="text-[11px] font-mono-tech uppercase tracking-wider text-slate-400">
          Keunggulan Lapangan & Diagnostik
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <div className="flex items-center gap-2 text-slate-200">
            <Zap className="w-4 h-4 text-sky-400 shrink-0" />
            <span>Operator PLTSa 20 MW</span>
          </div>
          <div className="flex items-center gap-2 text-slate-200">
            <Flame className="w-4 h-4 text-orange-400 shrink-0" />
            <span>Uji Megger & Termovisi</span>
          </div>
          <div className="flex items-center gap-2 text-slate-200">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Rewinding s.d. 200 HP</span>
          </div>
        </div>
      </div>

      {/* CTA Buttons */}
      <div className="flex flex-wrap gap-2.5 pt-1">
        <button
          onClick={() => onNavigate('sld')}
          className="flex-1 min-w-[175px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold text-xs sm:text-sm transition cursor-pointer shadow-lg shadow-amber-500/20"
        >
          <span>Buka Diagram Satu Garis</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <button
          onClick={onStartDrive}
          className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/40 text-sky-200 font-medium text-xs sm:text-sm transition cursor-pointer"
        >
          <Compass className="w-4 h-4" />
          <span>Jelajah 3D (WASD)</span>
        </button>
      </div>
    </div>
  );
};
