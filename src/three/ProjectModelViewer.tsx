import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  buildMotor200HP,
  buildSolarHybridBike,
  buildThermalPanel,
  updateSolarBikeAnimation,
  type Motor200HPRig,
  type SolarBikeRig,
  type ThermalPanelRig,
} from './proceduralModels';

interface ProjectModelViewerProps {
  projectId: 'solar-bike' | 'motor-200hp' | 'thermal-panel';
  solarFlowActive: boolean;
  motorCutaway: boolean;
  thermalView: boolean;
  autoRotate: boolean;
}

export const ProjectModelViewer: React.FC<ProjectModelViewerProps> = ({
  projectId,
  solarFlowActive,
  motorCutaway,
  thermalView,
  autoRotate,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({
    solarFlowActive,
    motorCutaway,
    thermalView,
    autoRotate,
  });

  useEffect(() => {
    stateRef.current = { solarFlowActive, motorCutaway, thermalView, autoRotate };
  }, [solarFlowActive, motorCutaway, thermalView, autoRotate]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 340;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#091323');

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    let theta = 0.65;
    let phi = 1.18;
    let radius = projectId === 'solar-bike' ? 5.1 : 4.5;

    const updateCamera = () => {
      const targetY = projectId === 'solar-bike' ? 1.15 : 1.15;
      camera.position.set(
        Math.sin(theta) * Math.sin(phi) * radius,
        Math.cos(phi) * radius + targetY * 0.4,
        Math.cos(theta) * Math.sin(phi) * radius
      );
      camera.lookAt(0, targetY, 0);
    };
    updateCamera();

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lighting
    const hemi = new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 0.9);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.2);
    keyLight.position.set(5, 8, 6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.1);
    rimLight.position.set(-6, 4, -5);
    scene.add(rimLight);

    // Turntable pedestal
    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(2.35, 2.55, 0.24, 48),
      new THREE.MeshStandardMaterial({
        color: 0x111f36,
        metalness: 0.6,
        roughness: 0.35,
      })
    );
    pedestal.position.y = -0.12;
    pedestal.receiveShadow = true;
    scene.add(pedestal);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.38, 0.025, 10, 64),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.01;
    scene.add(ring);

    const grid = new THREE.GridHelper(10, 20, 0x1e3a5f, 0x102138);
    grid.position.y = -0.24;
    scene.add(grid);

    // Build selected project model
    let bikeRig: SolarBikeRig | null = null;
    let motorRig: Motor200HPRig | null = null;
    let panelRig: ThermalPanelRig | null = null;

    if (projectId === 'solar-bike') {
      bikeRig = buildSolarHybridBike();
      scene.add(bikeRig.group);
    } else if (projectId === 'motor-200hp') {
      motorRig = buildMotor200HP();
      scene.add(motorRig.group);
    } else {
      panelRig = buildThermalPanel();
      scene.add(panelRig.group);
    }

    // Orbit pointer controls
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      renderer.domElement.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      theta -= dx * 0.01;
      phi = Math.max(0.35, Math.min(1.48, phi - dy * 0.008));
      updateCamera();
    };
    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      try {
        renderer.domElement.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      radius = Math.max(2.6, Math.min(8.2, radius + e.deltaY * 0.003));
      updateCamera();
    };

    const dom = renderer.domElement;
    dom.style.cursor = 'grab';
    dom.addEventListener('pointerdown', onPointerDown);
    dom.addEventListener('pointermove', onPointerMove);
    dom.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('pointerleave', onPointerUp);
    dom.addEventListener('wheel', onWheel, { passive: false });

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      const {
        solarFlowActive: flow,
        motorCutaway: cut,
        thermalView: therm,
        autoRotate: autoRot,
      } = stateRef.current;

      if (autoRot && !isDragging) {
        theta += dt * 0.35;
        updateCamera();
      }

      if (bikeRig) {
        updateSolarBikeAnimation(bikeRig, dt, flow);
      }

      if (motorRig) {
        motorRig.rotorGroup.rotation.x += dt * 3.8;
        const targetShellY = cut ? 2.65 : 1.15;
        motorRig.outerShell.position.y +=
          (targetShellY - motorRig.outerShell.position.y) * Math.min(1, dt * 6);
        motorRig.outerShell.scale.setScalar(
          cut ? 0.92 : 1
        );
        if (therm) {
          motorRig.copperMat.color.setHex(0xffee58);
          motorRig.copperMat.emissive.setHex(0xff5500);
          motorRig.copperMat.emissiveIntensity = 1.1 + Math.sin(t * 4) * 0.2;
          motorRig.housingMat.color.setHex(0x3b1d7a);
          motorRig.housingMat.emissive.setHex(0x9333ea);
          motorRig.housingMat.emissiveIntensity = 0.25;
        } else {
          motorRig.copperMat.color.setHex(0xd97706);
          motorRig.copperMat.emissive.setHex(0xb45309);
          motorRig.copperMat.emissiveIntensity = 0.2;
          motorRig.housingMat.color.setHex(0x1e40af);
          motorRig.housingMat.emissive.setHex(0x000000);
          motorRig.housingMat.emissiveIntensity = 0;
        }
      }

      if (panelRig) {
        if (therm) {
          scene.background = new THREE.Color('#130726');
          panelRig.cabinetMat.color.setHex(0x1e1b4b);
          panelRig.normalBarMat.color.setHex(0x3b82f6);
          panelRig.normalBarMat.emissive.setHex(0x1d4ed8);
          panelRig.normalBarMat.emissiveIntensity = 0.45;
          panelRig.hotspotMat.color.setHex(0xfef08a);
          panelRig.hotspotMat.emissive.setHex(0xff3d00);
          panelRig.hotspotMat.emissiveIntensity = 1.5 + Math.sin(t * 6) * 0.3;
          panelRig.hotspotHalo.visible = true;
          const s = 1 + Math.sin(t * 5) * 0.16;
          panelRig.hotspotHalo.scale.set(s, s, s);
        } else {
          scene.background = new THREE.Color('#091323');
          panelRig.cabinetMat.color.setHex(0x334155);
          panelRig.normalBarMat.color.setHex(0xd97706);
          panelRig.normalBarMat.emissive.setHex(0x000000);
          panelRig.normalBarMat.emissiveIntensity = 0;
          panelRig.hotspotMat.color.setHex(0xd97706);
          panelRig.hotspotMat.emissive.setHex(0x000000);
          panelRig.hotspotMat.emissiveIntensity = 0;
          panelRig.hotspotHalo.visible = false;
        }
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      dom.removeEventListener('pointerdown', onPointerDown);
      dom.removeEventListener('pointermove', onPointerMove);
      dom.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('pointerleave', onPointerUp);
      dom.removeEventListener('wheel', onWheel);
      renderer.dispose();
    };
  }, [projectId]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full min-h-[260px] rounded-xl overflow-hidden border border-sky-400/25 bg-[#091323] select-none touch-none"
    />
  );
};
