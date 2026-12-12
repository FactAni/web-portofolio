import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Eye,
  EyeOff,
  Flame,
  Gauge,
  Radio,
} from 'lucide-react';
import {
  PROFILE,
  ZONES,
  type CaseStudy,
  type SldNode,
  type ZoneId,
} from './data/portfolioData';
import {
  PlantWorldCanvas,
  type DriveControlsState,
  type RoverTelemetry,
} from './three/PlantWorldCanvas';
import { HeroPanel } from './components/HeroPanel';
import { SldPanel } from './components/SldPanel';
import { CaseStudiesPanel } from './components/CaseStudiesPanel';
import { TimelinePanel } from './components/TimelinePanel';
import { Projects3DPanel } from './components/Projects3DPanel';
import { LearningPanel } from './components/LearningPanel';
import { SkillsPanel } from './components/SkillsPanel';
import { ContactPanel } from './components/ContactPanel';
import { MinimapAndDriveHud } from './components/MinimapAndDriveHud';

export const App: React.FC = () => {
  const [activeZone, setActiveZone] = useState<ZoneId>('hero');
  const [selectedSldId, setSelectedSldId] = useState<SldNode['id']>('trafo');
  const [selectedCaseId, setSelectedCaseId] =
    useState<CaseStudy['id'] | null>('trafo-overheat');
  const [activeTimelineIdx, setActiveTimelineIdx] = useState<number>(2);
  const [thermalMode, setThermalMode] = useState<boolean>(false);
  const [panelVisible, setPanelVisible] = useState<boolean>(true);
  const [cameraFollowRover, setCameraFollowRover] = useState<boolean>(false);
  const [driveBanner, setDriveBanner] = useState<string | null>(null);
  const [clockText, setClockText] = useState<string>('');
  const [telemetry, setTelemetry] = useState<RoverTelemetry>({
    x: -22,
    z: 20.5,
    speed: 0,
    headingDeg: 180,
  });

  const externalDriveRef = useRef<DriveControlsState>({
    forward: false,
    backward: false,
    left: false,
    right: false,
  });

  // Live Control Room Clock (WIB)
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClockText(
        now.toLocaleTimeString('id-ID', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  const handleSelectZone = useCallback((zone: ZoneId, fromDrive = false) => {
    setActiveZone(zone);
    if (!fromDrive) {
      setCameraFollowRover(false);
      setPanelVisible(true);
    }
  }, []);

  const handleStartDrive = useCallback(() => {
    setCameraFollowRover(true);
    setPanelVisible(false);
    setDriveBanner(
      'Mode Jelajah Karakter 3D Aktif — Gunakan WASD / Panah untuk berjalan mengelilingi pembangkit, atau klik peralatan 3D.'
    );
    window.setTimeout(() => setDriveBanner(null), 5000);
  }, []);

  const handleDrivingChange = useCallback((driving: boolean) => {
    if (driving) {
      setCameraFollowRover(true);
    }
  }, []);

  // Keyboard shortcuts (1-8 zones, T thermal, H toggle panel)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName))
        return;
      const num = Number(e.key);
      if (num >= 1 && num <= ZONES.length) {
        handleSelectZone(ZONES[num - 1].id, false);
        return;
      }
      if (e.key.toLowerCase() === 't') {
        setThermalMode((v) => !v);
      } else if (e.key.toLowerCase() === 'h') {
        setPanelVisible((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleSelectZone]);

  const currentIdx = ZONES.findIndex((z) => z.id === activeZone);
  const currentZoneMeta = ZONES[currentIdx] ?? ZONES[0];

  const goPrev = () => {
    const prev = ZONES[(currentIdx - 1 + ZONES.length) % ZONES.length];
    handleSelectZone(prev.id, false);
  };

  const goNext = () => {
    const next = ZONES[(currentIdx + 1) % ZONES.length];
    handleSelectZone(next.id, false);
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#09111f] text-slate-100">
      {/* FULL-VIEWPORT 3D POWER PLANT WORLD */}
      <PlantWorldCanvas
        activeZone={activeZone}
        selectedSldId={selectedSldId}
        selectedCaseId={selectedCaseId}
        activeTimelineIdx={activeTimelineIdx}
        thermalMode={thermalMode}
        cameraFollowRover={cameraFollowRover}
        externalDriveRef={externalDriveRef}
        onSelectZone={handleSelectZone}
        onSelectSld={setSelectedSldId}
        onSelectCase={(id) => setSelectedCaseId(id)}
        onTelemetry={setTelemetry}
        onDrivingChange={handleDrivingChange}
      />

      {/* THERMAL VISION SCANLINE INDICATOR */}
      {thermalMode && (
        <div className="fixed inset-0 pointer-events-none z-10 border-4 border-orange-500/50">
          <div className="absolute top-16 right-4 px-3 py-1 rounded-md bg-orange-600/85 text-white font-mono-tech text-[11px] font-bold tracking-wider shadow-lg">
            FLIR THERMAL VIEW • IR SPECTRUM AKTIF
          </div>
        </div>
      )}

      {/* HUD OVERLAY LAYER */}
      <div className="fixed inset-0 z-20 pointer-events-none flex flex-col justify-between p-2.5 sm:p-4">
        {/* TOP SCADA CONTROL BAR */}
        <header className="flex flex-wrap items-center justify-between gap-2 pointer-events-auto">
          {/* Brand & Live Plant Status */}
          <div className="scada-panel rounded-xl px-3 py-2 flex items-center gap-3">
            <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-amber-400/15 border border-amber-400/40 text-amber-300">
              <Gauge className="w-4 h-4" />
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div className="leading-tight">
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-xs sm:text-sm tracking-wide text-white">
                  {PROFILE.name}
                </span>
                <span className="hidden sm:inline-block font-mono-tech text-[10px] px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-300 border border-sky-400/30">
                  {currentZoneMeta.code}
                </span>
              </div>
              <div className="font-mono-tech text-[10px] text-emerald-300/90 flex items-center gap-1.5">
                <Radio className="w-3 h-3" />
                <span className="hidden md:inline">{PROFILE.plantStatus}</span>
                <span className="md:hidden">PLTSa 20 MW • ZERO ACCIDENT</span>
              </div>
            </div>
          </div>

          {/* Right Controls: Thermal Toggle, Hide/Show Panel, Clock */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setThermalMode((v) => !v)}
              title="Aktifkan/Matikan Mode Termovisi 3D (Tombol T)"
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                thermalMode
                  ? 'bg-orange-500 text-white border-orange-300 shadow-lg shadow-orange-500/30'
                  : 'scada-panel text-slate-200 hover:border-orange-400/50'
              }`}
            >
              <Flame className="w-3.5 h-3.5 text-orange-300" />
              <span className="hidden sm:inline">
                {thermalMode ? 'Termovisi ON' : 'Termovisi'}
              </span>
            </button>

            <button
              onClick={() => {
                setPanelVisible((v) => !v);
                if (panelVisible) setCameraFollowRover(true);
              }}
              title="Tampilkan/Sembunyikan Panel HUD untuk eksplorasi 3D penuh (Tombol H)"
              className="scada-panel inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-200 hover:border-sky-400/60 transition cursor-pointer"
            >
              {panelVisible ? (
                <>
                  <EyeOff className="w-3.5 h-3.5 text-sky-300" />
                  <span className="hidden sm:inline">Fokus 3D</span>
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5 text-amber-300" />
                  <span>Buka Panel</span>
                </>
              )}
            </button>

            <div className="hidden lg:flex scada-panel rounded-xl px-3 py-2 items-center gap-2 font-mono-tech text-xs text-sky-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>{clockText} WIB</span>
            </div>
          </div>
        </header>

        {/* DRIVE MODE NOTIFICATION BANNER */}
        {driveBanner && (
          <div className="mx-auto mt-2 scada-panel-amber rounded-xl px-4 py-2 text-xs text-amber-200 flex items-center gap-2 pointer-events-auto">
            <Compass className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{driveBanner}</span>
          </div>
        )}

        {/* MIDDLE AREA: LEFT SCADA CONTENT DRAWER + RIGHT MINIMAP */}
        <div className="flex-1 flex items-center justify-between gap-4 my-2.5 min-h-0">
          {/* Active Zone Panel */}
          {panelVisible ? (
            <aside className="pointer-events-auto w-full max-w-[530px] max-h-full flex flex-col scada-panel rounded-2xl overflow-hidden">
              {/* Panel Chapter Sub-header */}
              <div className="px-4 py-2.5 border-b border-slate-700/70 bg-slate-950/55 flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: currentZoneMeta.accent }}
                  />
                  <span className="font-mono-tech text-[11px] font-semibold text-slate-300 truncate">
                    {currentZoneMeta.code} • {currentZoneMeta.title}
                  </span>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={goPrev}
                    className="p-1 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-slate-200 transition cursor-pointer"
                    title="Zona Sebelumnya"
                    aria-label="Zona Sebelumnya"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="font-mono-tech text-[10px] text-slate-400 px-1">
                    {currentIdx + 1}/{ZONES.length}
                  </span>
                  <button
                    onClick={goNext}
                    className="p-1 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-slate-200 transition cursor-pointer"
                    title="Zona Selanjutnya"
                    aria-label="Zona Selanjutnya"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Scrollable Panel Body */}
              <div className="p-4 sm:p-5 overflow-y-auto scada-scroll flex-1">
                {activeZone === 'hero' && (
                  <HeroPanel
                    onNavigate={(z) => handleSelectZone(z, false)}
                    onStartDrive={handleStartDrive}
                  />
                )}
                {activeZone === 'sld' && (
                  <SldPanel
                    selectedId={selectedSldId}
                    onSelect={setSelectedSldId}
                  />
                )}
                {activeZone === 'cases' && (
                  <CaseStudiesPanel
                    selectedCaseId={selectedCaseId}
                    onSelectCase={setSelectedCaseId}
                    thermalMode={thermalMode}
                    onToggleThermal={() => setThermalMode((v) => !v)}
                  />
                )}
                {activeZone === 'timeline' && (
                  <TimelinePanel
                    activeIdx={activeTimelineIdx}
                    onChangeIdx={setActiveTimelineIdx}
                  />
                )}
                {activeZone === 'projects' && <Projects3DPanel />}
                {activeZone === 'learning' && <LearningPanel />}
                {activeZone === 'skills' && <SkillsPanel />}
                {activeZone === 'contact' && <ContactPanel />}
              </div>
            </aside>
          ) : (
            <div className="pointer-events-auto self-end">
              <button
                onClick={() => setPanelVisible(true)}
                className="scada-panel-amber rounded-xl px-4 py-2.5 text-xs font-semibold text-amber-200 hover:bg-amber-500/20 flex items-center gap-2 transition cursor-pointer"
              >
                <Eye className="w-4 h-4 text-amber-400" />
                <span>
                  Buka Info Zona: {currentZoneMeta.title}
                </span>
              </button>
            </div>
          )}

          {/* Right Floating Minimap & Rover Controls */}
          <div className="self-end">
            <MinimapAndDriveHud
              activeZone={activeZone}
              telemetry={telemetry}
              cameraFollowRover={cameraFollowRover}
              onToggleFollow={() => setCameraFollowRover((v) => !v)}
              onSelectZone={(z) => handleSelectZone(z, false)}
              externalDriveRef={externalDriveRef}
            />
          </div>
        </div>

        {/* BOTTOM SCADA ZONE NAVIGATION DOCK */}
        <nav
          aria-label="Navigasi Zona Ruang Kontrol"
          className="pointer-events-auto mx-auto max-w-full"
        >
          <div className="scada-panel rounded-2xl px-2 py-1.5 flex items-center gap-1 overflow-x-auto scada-scroll">
            {ZONES.map((z, idx) => {
              const isAct = z.id === activeZone;
              return (
                <button
                  key={z.id}
                  onClick={() => handleSelectZone(z.id, false)}
                  className={`shrink-0 flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-medium transition cursor-pointer border ${
                    isAct
                      ? 'bg-slate-800/95 text-white border-amber-400/60 shadow-md'
                      : 'bg-transparent text-slate-300 border-transparent hover:bg-slate-800/60 hover:text-white'
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{
                      backgroundColor: z.accent,
                      opacity: isAct ? 1 : 0.55,
                    }}
                  />
                  <span className="font-mono-tech text-[10px] text-slate-400 hidden sm:inline">
                    {idx + 1}
                  </span>
                  <span>{z.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
};

export default App;
