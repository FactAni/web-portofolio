import React, { useState } from 'react';
import {
  Box,
  Flame,
  Layers,
  RotateCw,
  Sun,
} from 'lucide-react';
import { PROJECTS_3D, type Project3DItem } from '../data/portfolioData';
import { ProjectModelViewer } from '../three/ProjectModelViewer';

export const Projects3DPanel: React.FC = () => {
  const [selectedId, setSelectedId] =
    useState<Project3DItem['id']>('solar-bike');
  const [solarFlowActive, setSolarFlowActive] = useState(true);
  const [motorCutaway, setMotorCutaway] = useState(true);
  const [thermalView, setThermalView] = useState(true);
  const [autoRotate, setAutoRotate] = useState(true);

  const project =
    PROJECTS_3D.find((p) => p.id === selectedId) ?? PROJECTS_3D[0];

  return (
    <div className="space-y-3.5">
      <div>
        <span className="font-mono-tech text-[11px] uppercase tracking-wider text-purple-400">
          INTERACTIVE 3D LAB • MODEL DAPAT DIPUTAR 360°
        </span>
        <h2 className="mt-1 font-display text-xl font-bold text-white">
          Proyek 3D & Tugas Akhir
        </h2>
      </div>

      {/* Project Tabs */}
      <div className="grid grid-cols-3 gap-1.5">
        {PROJECTS_3D.map((item) => {
          const active = item.id === selectedId;
          const shortNames: Record<Project3DItem['id'], string> = {
            'solar-bike': 'Sepeda Surya',
            'motor-200hp': 'Motor 200 HP',
            'thermal-panel': 'Panel Termovisi',
          };
          return (
            <button
              key={item.id}
              onClick={() => setSelectedId(item.id)}
              className={`px-2.5 py-2 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                active
                  ? 'bg-purple-500/20 border-purple-400 text-purple-200'
                  : 'bg-slate-900/70 border-slate-700/70 text-slate-400 hover:text-slate-200'
              }`}
            >
              {shortNames[item.id]}
            </button>
          );
        })}
      </div>

      {/* Dedicated Rotatable 3D Viewport */}
      <div className="relative h-[250px] sm:h-[270px] w-full">
        <ProjectModelViewer
          projectId={selectedId}
          solarFlowActive={solarFlowActive}
          motorCutaway={motorCutaway}
          thermalView={thermalView}
          autoRotate={autoRotate}
        />

        {/* Floating Interactive Controls Overlay inside 3D Viewer */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex flex-wrap items-center justify-between gap-1.5 pointer-events-none">
          <span className="px-2 py-1 rounded-md bg-slate-950/80 border border-slate-700/80 font-mono-tech text-[10px] text-sky-300">
            Seret = Putar 360° • Scroll = Zoom
          </span>

          <div className="flex items-center gap-1.5 pointer-events-auto">
            {selectedId === 'solar-bike' && (
              <button
                onClick={() => setSolarFlowActive((v) => !v)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold border transition cursor-pointer ${
                  solarFlowActive
                    ? 'bg-amber-400 text-slate-950 border-amber-300'
                    : 'bg-slate-900/90 text-slate-300 border-slate-700'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span>{solarFlowActive ? 'Aliran Surya ON' : 'Aliran Surya OFF'}</span>
              </button>
            )}

            {selectedId === 'motor-200hp' && (
              <>
                <button
                  onClick={() => setMotorCutaway((v) => !v)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold border transition cursor-pointer ${
                    motorCutaway
                      ? 'bg-purple-500 text-white border-purple-300'
                      : 'bg-slate-900/90 text-slate-300 border-slate-700'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>{motorCutaway ? 'Cutaway ON' : 'Casing Utuh'}</span>
                </button>
                <button
                  onClick={() => setThermalView((v) => !v)}
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold border transition cursor-pointer ${
                    thermalView
                      ? 'bg-orange-500 text-white border-orange-300'
                      : 'bg-slate-900/90 text-slate-300 border-slate-700'
                  }`}
                >
                  <Flame className="w-3.5 h-3.5" />
                  <span>Termal</span>
                </button>
              </>
            )}

            {selectedId === 'thermal-panel' && (
              <button
                onClick={() => setThermalView((v) => !v)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold border transition cursor-pointer ${
                  thermalView
                    ? 'bg-orange-500 text-white border-orange-300'
                    : 'bg-slate-900/90 text-slate-300 border-slate-700'
                }`}
              >
                <Flame className="w-3.5 h-3.5" />
                <span>{thermalView ? 'Mode Termovisi FLIR' : 'Tampilan Normal'}</span>
              </button>
            )}

            <button
              onClick={() => setAutoRotate((v) => !v)}
              title="Putar Otomatis"
              className={`p-1.5 rounded-md border transition cursor-pointer ${
                autoRotate
                  ? 'bg-sky-500/25 border-sky-400 text-sky-200'
                  : 'bg-slate-900/90 border-slate-700 text-slate-400'
              }`}
            >
              <RotateCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Project Specs & Description */}
      <div className="rounded-xl bg-slate-900/80 border border-purple-400/25 p-3.5 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-tech text-[10px] text-purple-300 uppercase tracking-wider">
            {project.category}
          </span>
          <span className="text-[11px] font-mono-tech text-slate-400">
            {project.year}
          </span>
        </div>

        <div>
          <h3 className="font-display text-base font-bold text-white">
            {project.title}
          </h3>
          <p className="text-xs text-slate-300 mt-1 leading-relaxed">
            {project.description}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {project.specs.map((sp) => (
            <div
              key={sp.label}
              className="rounded-lg bg-slate-950/75 border border-slate-800 px-2.5 py-1.5"
            >
              <div className="text-[10px] text-slate-400">{sp.label}</div>
              <div className="text-[11px] font-medium text-slate-100 mt-0.5">
                {sp.value}
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-start gap-1.5 text-[11px] text-purple-200/90 pt-1">
          <Box className="w-3.5 h-3.5 shrink-0 mt-0.5 text-purple-400" />
          <span>{project.interactiveHint}</span>
        </div>
      </div>
    </div>
  );
};
