import React from 'react';
import {
  CheckCircle2,
  Gauge,
  Info,
  ShieldAlert,
  Wrench,
  Zap,
} from 'lucide-react';
import {
  PROFILE,
  SLD_NODES,
  type SldNode,
} from '../data/portfolioData';

interface SldPanelProps {
  selectedId: SldNode['id'];
  onSelect: (id: SldNode['id']) => void;
}

export const SldPanel: React.FC<SldPanelProps> = ({ selectedId, onSelect }) => {
  const activeNode =
    SLD_NODES.find((n) => n.id === selectedId) ?? SLD_NODES[0];

  const nodePositions = [
    { id: 'gis' as const, x: 56, label: 'GIS', sub: 'HV Grid' },
    { id: 'mv10kv' as const, x: 162, label: '10 kV', sub: 'MV Bus' },
    { id: 'trafo' as const, x: 268, label: 'TRAFO', sub: '10kV/380V' },
    { id: 'lv380v' as const, x: 374, label: '380 V', sub: 'LV MDB' },
    { id: 'mccvfd' as const, x: 480, label: 'MCC/VFD', sub: 'Motors' },
  ];

  return (
    <div className="space-y-4">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-tech text-[11px] uppercase tracking-wider text-sky-400">
            INTERACTIVE SINGLE-LINE DIAGRAM (SLD)
          </span>
          <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 font-mono-tech text-[10px]">
            GENERIK • AMAN PUBLIK
          </span>
        </div>
        <h2 className="mt-1 font-display text-xl font-bold text-white">
          Diagram Satu Garis Distribusi PLTSa
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          Klik tiap ruang pada diagram di bawah — atau klik langsung peralatan 3D di sebelah — untuk melihat tugas operasional saya di ruangan tersebut.
        </p>
      </div>

      {/* Interactive Engineering SVG Single Line Diagram */}
      <div className="rounded-xl bg-[#07101e] border border-sky-400/25 p-2.5 scada-grid-bg overflow-x-auto">
        <svg
          viewBox="0 0 536 126"
          className="w-full min-w-[440px] h-auto select-none"
          role="img"
          aria-label="Diagram satu garis interaktif GIS ke 10 kV ke Trafo ke 380 V ke MCC dan VFD"
        >
          {/* Main energized bus line */}
          <line
            x1="56"
            y1="52"
            x2="480"
            y2="52"
            stroke="#1e3a5f"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <line
            x1="56"
            y1="52"
            x2="480"
            y2="52"
            stroke="#38bdf8"
            strokeWidth="2.5"
            className="animate-sld-flow"
          />

          {/* Circuit breaker symbols between nodes */}
          {[109, 215, 321, 427].map((cx) => (
            <g key={cx}>
              <rect
                x={cx - 6}
                y={46}
                width="12"
                height="12"
                rx="2"
                fill="#0b172a"
                stroke="#f59e0b"
                strokeWidth="1.6"
              />
              <line
                x1={cx - 3}
                y1={49}
                x2={cx + 3}
                y2={55}
                stroke="#f59e0b"
                strokeWidth="1.4"
              />
            </g>
          ))}

          {/* Clickable SLD Nodes */}
          {nodePositions.map((np) => {
            const isActive = np.id === selectedId;
            return (
              <g
                key={np.id}
                onClick={() => onSelect(np.id)}
                className="cursor-pointer group"
              >
                {/* Selection ring */}
                {isActive && (
                  <circle
                    cx={np.x}
                    cy={52}
                    r="28"
                    fill="rgba(245, 158, 11, 0.14)"
                    stroke="#f59e0b"
                    strokeWidth="1.8"
                    strokeDasharray="4 3"
                  />
                )}

                {/* Node symbol container */}
                <circle
                  cx={np.x}
                  cy={52}
                  r="22"
                  fill={isActive ? '#17253d' : '#0d1a2e'}
                  stroke={isActive ? '#f59e0b' : '#38bdf8'}
                  strokeWidth={isActive ? '2.5' : '1.6'}
                />

                {/* Distinct IEC-inspired electrical symbols */}
                {np.id === 'gis' && (
                  <g stroke={isActive ? '#fbbf24' : '#7dd3fc'} strokeWidth="1.8" fill="none">
                    <rect x={np.x - 10} y={44} width="20" height="16" rx="3" />
                    <line x1={np.x - 10} y1={52} x2={np.x + 10} y2={52} />
                  </g>
                )}
                {np.id === 'mv10kv' && (
                  <g stroke={isActive ? '#fbbf24' : '#7dd3fc'} strokeWidth="2" fill="none">
                    <line x1={np.x - 9} y1={44} x2={np.x + 9} y2={44} />
                    <line x1={np.x - 9} y1={52} x2={np.x + 9} y2={52} />
                    <line x1={np.x - 9} y1={60} x2={np.x + 9} y2={60} />
                  </g>
                )}
                {np.id === 'trafo' && (
                  <g stroke={isActive ? '#fbbf24' : '#7dd3fc'} strokeWidth="1.9" fill="none">
                    <circle cx={np.x - 5} cy={52} r="8" />
                    <circle cx={np.x + 5} cy={52} r="8" />
                  </g>
                )}
                {np.id === 'lv380v' && (
                  <g stroke={isActive ? '#fbbf24' : '#7dd3fc'} strokeWidth="1.8" fill="none">
                    <path d={`M ${np.x - 8} 44 H ${np.x + 8} V 60 H ${np.x - 8} Z`} />
                    <path d={`M ${np.x - 4} 52 H ${np.x + 4} M ${np.x} 48 V 56`} />
                  </g>
                )}
                {np.id === 'mccvfd' && (
                  <g>
                    <circle
                      cx={np.x}
                      cy={52}
                      r="11"
                      fill="none"
                      stroke={isActive ? '#fbbf24' : '#34d399'}
                      strokeWidth="1.8"
                    />
                    <text
                      x={np.x}
                      y={56}
                      textAnchor="middle"
                      fill={isActive ? '#fbbf24' : '#34d399'}
                      fontSize="11"
                      fontWeight="700"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      M
                    </text>
                  </g>
                )}

                {/* Labels */}
                <text
                  x={np.x}
                  y={96}
                  textAnchor="middle"
                  fill={isActive ? '#fbbf24' : '#f1f5f9'}
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="Space Grotesk, sans-serif"
                >
                  {np.label}
                </text>
                <text
                  x={np.x}
                  y={111}
                  textAnchor="middle"
                  fill="#94a3b8"
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {np.sub}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Room Detail Card */}
      <div className="rounded-xl bg-slate-900/80 border border-amber-400/30 p-3.5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono-tech text-[10px] px-2 py-0.5 rounded bg-amber-400/15 text-amber-300 border border-amber-400/30">
              {activeNode.code} • {activeNode.voltage}
            </span>
            <h3 className="mt-1.5 font-display text-base sm:text-lg font-bold text-white">
              {activeNode.name}
            </h3>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono-tech text-emerald-300 bg-emerald-500/10 border border-emerald-400/30 px-2.5 py-1 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {activeNode.status}
          </span>
        </div>

        <p className="text-xs leading-relaxed text-slate-300">
          {activeNode.summary}
        </p>

        {/* Monitored Parameters */}
        <div className="grid grid-cols-3 gap-2">
          {activeNode.monitoredParams.map((param) => (
            <div
              key={param.label}
              className="rounded-lg bg-slate-950/70 border border-slate-700/60 px-2.5 py-2"
            >
              <div className="text-[10px] text-slate-400 truncate">
                {param.label}
              </div>
              <div className="mt-0.5 font-mono-tech text-[11px] font-semibold text-sky-300 flex items-center gap-1">
                <Gauge className="w-3 h-3 shrink-0" />
                <span className="truncate">{param.value}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Duties List */}
        <div>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-300 mb-2">
            <Zap className="w-3.5 h-3.5" />
            <span>Tugas & Fokus Operasi Saya di Ruang Ini:</span>
          </div>
          <ul className="space-y-1.5">
            {activeNode.duties.map((duty, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-xs text-slate-200 leading-relaxed"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>{duty}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Instruments & Safety */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-800">
          <Wrench className="w-3.5 h-3.5 text-sky-400 mr-1" />
          {activeNode.instruments.map((inst) => (
            <span
              key={inst}
              className="text-[11px] px-2 py-0.5 rounded-md bg-sky-500/10 border border-sky-400/25 text-sky-200"
            >
              {inst}
            </span>
          ))}
        </div>

        <div className="flex items-start gap-2 rounded-lg bg-amber-500/10 border border-amber-400/25 px-3 py-2 text-[11px] text-amber-200">
          <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <span>{activeNode.safetyNote}</span>
        </div>
      </div>

      <p className="flex items-start gap-1.5 text-[11px] text-slate-400">
        <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-slate-500" />
        <span>{PROFILE.confidentialityNote}</span>
      </p>
    </div>
  );
};
