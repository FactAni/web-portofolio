import React, { useCallback, useEffect } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Navigation,
  User,
} from 'lucide-react';
import { ZONES, type ZoneId } from '../data/portfolioData';
import type {
  DriveControlsState,
  RoverTelemetry,
} from '../three/PlantWorldCanvas';

interface MinimapAndDriveHudProps {
  activeZone: ZoneId;
  telemetry: RoverTelemetry;
  cameraFollowRover: boolean;
  onToggleFollow: () => void;
  onSelectZone: (zone: ZoneId) => void;
  externalDriveRef: React.MutableRefObject<DriveControlsState>;
}

export const MinimapAndDriveHud: React.FC<MinimapAndDriveHudProps> = ({
  activeZone,
  telemetry,
  cameraFollowRover,
  onToggleFollow,
  onSelectZone,
  externalDriveRef,
}) => {
  // World X spans [-38 .. 52] (Mainland [-36..24] + Sea [24..32] + China [32..50])
  // World Z spans [-34 .. 34]
  const toX = (x: number) => Math.max(5, Math.min(95, ((x + 38) / 90) * 100));
  const toZ = (z: number) => Math.max(6, Math.min(94, ((z + 34) / 68) * 100));

  const stopAllWalk = useCallback(() => {
    externalDriveRef.current.forward = false;
    externalDriveRef.current.backward = false;
    externalDriveRef.current.left = false;
    externalDriveRef.current.right = false;
  }, [externalDriveRef]);

  // Global failsafe: releasing mouse/touch anywhere or losing window focus always stops walking
  useEffect(() => {
    window.addEventListener('pointerup', stopAllWalk);
    window.addEventListener('pointercancel', stopAllWalk);
    window.addEventListener('mouseup', stopAllWalk);
    window.addEventListener('blur', stopAllWalk);
    return () => {
      window.removeEventListener('pointerup', stopAllWalk);
      window.removeEventListener('pointercancel', stopAllWalk);
      window.removeEventListener('mouseup', stopAllWalk);
      window.removeEventListener('blur', stopAllWalk);
      stopAllWalk();
    };
  }, [stopAllWalk]);

  const handleWalkStart = (
    key: keyof DriveControlsState,
    e: React.PointerEvent<HTMLButtonElement>
  ) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore if capture unavailable
    }
    stopAllWalk();
    externalDriveRef.current[key] = true;
  };

  // Build SVG route path connecting zones 1 -> 2 -> 3 -> 4 -> 5 -> 6(China) -> 7 -> 8 -> 1
  const orderedPts = [...ZONES, ZONES[0]].map((z) => ({
    x: toX(z.worldPos[0]),
    y: toZ(z.worldPos[1]),
  }));

  return (
    <div className="hidden md:flex flex-col items-end gap-2.5 pointer-events-auto">
      {/* Compact Journey Minimap (Mainland + Sea + Separate China Island) */}
      <div className="scada-panel rounded-2xl p-2.5 w-[212px]">
        <div className="flex items-center justify-between mb-1.5 px-0.5">
          <span className="font-mono-tech text-[10px] uppercase tracking-wider text-sky-300 flex items-center gap-1">
            <Navigation className="w-3 h-3" />
            PETA PERJALANAN
          </span>
          <span className="font-mono-tech text-[9px] text-slate-400">
            {telemetry.x},{telemetry.z}
          </span>
        </div>

        <div className="relative w-full h-[142px] rounded-xl bg-[#071a33] border border-sky-400/25 overflow-hidden">
          {/* Indonesia Mainland Block */}
          <div
            className="absolute rounded-md bg-[#12243a] border border-sky-500/25"
            style={{
              left: `${toX(-36)}%`,
              top: `${toZ(-32)}%`,
              width: `${toX(24) - toX(-36)}%`,
              height: `${toZ(32) - toZ(-32)}%`,
            }}
          />

          {/* Separate China 2026 Island across the Sea */}
          <div
            className="absolute rounded-md bg-[#261729] border border-red-400/45"
            style={{
              left: `${toX(32)}%`,
              top: `${toZ(-26)}%`,
              width: `${toX(50) - toX(32)}%`,
              height: `${toZ(6) - toZ(-26)}%`,
            }}
          />

          {/* Tiny Island Labels */}
          <span className="absolute left-2 bottom-1 font-mono-tech text-[8px] text-slate-400/80 pointer-events-none">
            RUMAH • KAMPUS • PLTSa
          </span>
          <span className="absolute right-1.5 top-1 font-mono-tech text-[8px] text-red-300/90 pointer-events-none">
            CHINA ✈
          </span>

          {/* Route Loop SVG Lines */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            {orderedPts.slice(0, -1).map((pt, i) => {
              const next = orderedPts[i + 1];
              const isFlight = i === 4 || i === 5; // Pembangkit -> China -> Jalur Pulang
              return (
                <line
                  key={i}
                  x1={pt.x}
                  y1={pt.y}
                  x2={next.x}
                  y2={next.y}
                  stroke={isFlight ? '#f59e0b' : '#38bdf8'}
                  strokeWidth={isFlight ? '1.1' : '1.0'}
                  strokeDasharray={isFlight ? '2.5 2' : undefined}
                  strokeOpacity={isFlight ? '0.85' : '0.45'}
                />
              );
            })}
          </svg>

          {/* Clickable Zone Dots */}
          {ZONES.map((z) => {
            const left = toX(z.worldPos[0]);
            const top = toZ(z.worldPos[1]);
            const isAct = z.id === activeZone;
            return (
              <button
                key={z.id}
                onClick={() => onSelectZone(z.id)}
                title={`${z.code}: ${z.title}`}
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                  backgroundColor: z.accent,
                }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition cursor-pointer ${
                  isAct
                    ? 'w-3.5 h-3.5 ring-4 ring-white/30 z-10'
                    : 'w-2 h-2 opacity-80 hover:opacity-100 hover:scale-125'
                }`}
              />
            );
          })}

          {/* Live Character Position Dot */}
          <div
            style={{
              left: `${toX(telemetry.x)}%`,
              top: `${toZ(telemetry.z)}%`,
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none"
            title="Posisi Karakter Operator 3D"
          >
            <div className="w-3.5 h-3.5 rounded-full bg-amber-300 border-2 border-slate-950 shadow-md shadow-amber-400/70" />
          </div>
        </div>

        {/* Camera Mode & Walk Controls */}
        <div className="mt-2 flex items-center justify-between gap-1.5">
          <button
            onClick={onToggleFollow}
            className={`flex-1 inline-flex items-center justify-center gap-1 px-2 py-1 rounded-lg font-mono-tech text-[10px] font-semibold border transition cursor-pointer ${
              cameraFollowRover
                ? 'bg-amber-400 text-slate-950 border-amber-300'
                : 'bg-slate-900/90 text-slate-300 border-slate-700 hover:border-sky-400/40'
            }`}
          >
            <User className="w-3 h-3" />
            <span>{cameraFollowRover ? 'Ikuti Karakter' : 'Mode Karakter'}</span>
          </button>
          <span className="font-mono-tech text-[10px] text-amber-300 px-1.5">
            {telemetry.speed.toFixed(0)} m/s
          </span>
        </div>

        {/* Interactive Click/Hold Walk Pad */}
        <div
          className="mt-2 flex flex-col items-center gap-1 select-none touch-none"
          onContextMenu={(e) => e.preventDefault()}
        >
          <button
            type="button"
            draggable={false}
            onPointerDown={(e) => handleWalkStart('forward', e)}
            onPointerUp={stopAllWalk}
            onPointerCancel={stopAllWalk}
            onLostPointerCapture={stopAllWalk}
            onPointerLeave={stopAllWalk}
            onBlur={stopAllWalk}
            className="w-8 h-7 rounded-md bg-slate-800/90 hover:bg-amber-400/25 active:bg-amber-400 active:text-slate-950 border border-slate-700 flex items-center justify-center text-slate-200 cursor-pointer"
            title="Jalan Maju (W / ↑)"
          >
            <ArrowUp className="w-3.5 h-3.5 pointer-events-none" />
          </button>
          <div className="flex items-center gap-1">
            <button
              type="button"
              draggable={false}
              onPointerDown={(e) => handleWalkStart('left', e)}
              onPointerUp={stopAllWalk}
              onPointerCancel={stopAllWalk}
              onLostPointerCapture={stopAllWalk}
              onPointerLeave={stopAllWalk}
              onBlur={stopAllWalk}
              className="w-8 h-7 rounded-md bg-slate-800/90 hover:bg-amber-400/25 active:bg-amber-400 active:text-slate-950 border border-slate-700 flex items-center justify-center text-slate-200 cursor-pointer"
              title="Jalan Kiri (A / ←)"
            >
              <ArrowLeft className="w-3.5 h-3.5 pointer-events-none" />
            </button>
            <button
              type="button"
              draggable={false}
              onPointerDown={(e) => handleWalkStart('backward', e)}
              onPointerUp={stopAllWalk}
              onPointerCancel={stopAllWalk}
              onLostPointerCapture={stopAllWalk}
              onPointerLeave={stopAllWalk}
              onBlur={stopAllWalk}
              className="w-8 h-7 rounded-md bg-slate-800/90 hover:bg-amber-400/25 active:bg-amber-400 active:text-slate-950 border border-slate-700 flex items-center justify-center text-slate-200 cursor-pointer"
              title="Jalan Mundur (S / ↓)"
            >
              <ArrowDown className="w-3.5 h-3.5 pointer-events-none" />
            </button>
            <button
              type="button"
              draggable={false}
              onPointerDown={(e) => handleWalkStart('right', e)}
              onPointerUp={stopAllWalk}
              onPointerCancel={stopAllWalk}
              onLostPointerCapture={stopAllWalk}
              onPointerLeave={stopAllWalk}
              onBlur={stopAllWalk}
              className="w-8 h-7 rounded-md bg-slate-800/90 hover:bg-amber-400/25 active:bg-amber-400 active:text-slate-950 border border-slate-700 flex items-center justify-center text-slate-200 cursor-pointer"
              title="Jalan Kanan (D / →)"
            >
              <ArrowRight className="w-3.5 h-3.5 pointer-events-none" />
            </button>
          </div>
          <span className="text-[9px] font-mono-tech text-slate-400 mt-0.5">
            Gunakan WASD / Panah untuk berjalan
          </span>
        </div>
      </div>
    </div>
  );
};
