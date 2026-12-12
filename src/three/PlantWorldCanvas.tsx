import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  PROFILE,
  SLD_NODES,
  ZONES,
  type CaseStudy,
  type SldNode,
  type ZoneId,
} from '../data/portfolioData';
import {
  animateEngineerCharacter,
  buildEngineerCharacter,
  buildSolarHybridBike,
  createGroundGridTexture,
  createSignTexture,
  createSolarPanelTexture,
  updateSolarBikeAnimation,
  type EngineerCharacterRig,
} from './proceduralModels';

export interface RoverTelemetry {
  x: number;
  z: number;
  speed: number;
  headingDeg: number;
}

export interface DriveControlsState {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
}

interface PlantWorldCanvasProps {
  activeZone: ZoneId;
  selectedSldId: SldNode['id'];
  selectedCaseId: CaseStudy['id'] | null;
  activeTimelineIdx: number;
  thermalMode: boolean;
  cameraFollowRover: boolean;
  externalDriveRef: React.MutableRefObject<DriveControlsState>;
  onSelectZone: (zone: ZoneId, fromDrive?: boolean) => void;
  onSelectSld: (id: SldNode['id']) => void;
  onSelectCase: (id: CaseStudy['id']) => void;
  onTelemetry: (t: RoverTelemetry) => void;
  onDrivingChange: (driving: boolean) => void;
}

export const PlantWorldCanvas: React.FC<PlantWorldCanvasProps> = ({
  activeZone,
  selectedSldId,
  selectedCaseId,
  activeTimelineIdx,
  thermalMode,
  cameraFollowRover,
  externalDriveRef,
  onSelectZone,
  onSelectSld,
  onSelectCase,
  onTelemetry,
  onDrivingChange,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);

  const propsRef = useRef({
    activeZone,
    selectedSldId,
    selectedCaseId,
    activeTimelineIdx,
    thermalMode,
    cameraFollowRover,
    onSelectZone,
    onSelectSld,
    onSelectCase,
    onTelemetry,
    onDrivingChange,
  });

  useEffect(() => {
    propsRef.current = {
      activeZone,
      selectedSldId,
      selectedCaseId,
      activeTimelineIdx,
      thermalMode,
      cameraFollowRover,
      onSelectZone,
      onSelectSld,
      onSelectCase,
      onTelemetry,
      onDrivingChange,
    };
  }, [
    activeZone,
    selectedSldId,
    selectedCaseId,
    activeTimelineIdx,
    thermalMode,
    cameraFollowRover,
    onSelectZone,
    onSelectSld,
    onSelectCase,
    onTelemetry,
    onDrivingChange,
  ]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // ------------------------------------------------------------------------
    // SCENE, CAMERA & RENDERER
    // ------------------------------------------------------------------------
    const scene = new THREE.Scene();
    const normalBg = new THREE.Color('#091426');
    const thermalBg = new THREE.Color('#130728');
    scene.background = normalBg.clone();
    scene.fog = new THREE.FogExp2('#091426', 0.0072);

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.5, 260);
    camera.position.set(-10, 14, 36);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // ------------------------------------------------------------------------
    // LIGHTING
    // ------------------------------------------------------------------------
    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x1e293b, 0.9);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xffedd5, 2.2);
    sunLight.position.set(36, 52, 34);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(2048, 2048);
    sunLight.shadow.camera.near = 5;
    sunLight.shadow.camera.far = 180;
    const d = 66;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.bias = -0.0006;
    scene.add(sunLight);

    const cyanRim = new THREE.DirectionalLight(0x38bdf8, 0.65);
    cyanRim.position.set(-38, 20, -32);
    scene.add(cyanRim);

    // ------------------------------------------------------------------------
    // MATERIALS PALETTE
    // ------------------------------------------------------------------------
    const concreteMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.85 });
    const darkSteelMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6, roughness: 0.35 });
    const lightWallMat = new THREE.MeshStandardMaterial({ color: 0xdbe4ee, roughness: 0.55, metalness: 0.08 });
    const warmCreamMat = new THREE.MeshStandardMaterial({ color: 0xf1e7d6, roughness: 0.65 });
    const roofTerracottaMat = new THREE.MeshStandardMaterial({ color: 0xc2410c, roughness: 0.6 });
    const chinaRedMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.4, metalness: 0.15 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.7, roughness: 0.25 });
    const amberMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35, metalness: 0.3 });
    const warmWindowMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.65,
    });
    const cyanGlowMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.7,
      roughness: 0.25,
    });
    const emeraldGlowMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x059669,
      emissiveIntensity: 0.7,
    });
    const copperMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.8, roughness: 0.25 });
    const solarTex = createSolarPanelTexture();
    const solarMat = new THREE.MeshStandardMaterial({ map: solarTex, roughness: 0.2, metalness: 0.35 });

    // Thermal-reactive materials list
    const thermalHotMats: { mat: THREE.MeshStandardMaterial; baseColor: number; baseEmissive: number }[] = [];
    const registerThermalHot = (mat: THREE.MeshStandardMaterial) => {
      thermalHotMats.push({
        mat,
        baseColor: mat.color.getHex(),
        baseEmissive: mat.emissive.getHex(),
      });
      return mat;
    };

    // Clickable hit targets registry
    type ClickAction =
      | { type: 'zone'; zone: ZoneId }
      | { type: 'sld'; sldId: SldNode['id'] }
      | { type: 'case'; caseId: CaseStudy['id'] };

    const clickables: { mesh: THREE.Object3D; action: ClickAction }[] = [];
    const registerClickable = (obj: THREE.Object3D, action: ClickAction) => {
      obj.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          clickables.push({ mesh: child, action });
        }
      });
    };

    // ------------------------------------------------------------------------
    // OCEAN + TWO DISTINCT LANDMASSES (INDONESIA MAINLAND & PULAU CHINA 2026)
    // ------------------------------------------------------------------------
    const oceanMat = new THREE.MeshStandardMaterial({
      color: 0x0b2545,
      roughness: 0.25,
      metalness: 0.35,
    });
    const ocean = new THREE.Mesh(new THREE.PlaneGeometry(240, 220), oceanMat);
    ocean.rotation.x = -Math.PI / 2;
    ocean.position.y = -0.45;
    ocean.receiveShadow = true;
    scene.add(ocean);

    const groundTex = createGroundGridTexture();

    // 1. Daratan Utama (Rumah, Universitas, Bengkel, Pembangkit PLTSa)
    // Covers X: -36 .. 24 (width 60, center -6), Z: -32 .. 32 (depth 64, center 0)
    const mainland = new THREE.Mesh(
      new THREE.BoxGeometry(60, 0.9, 64),
      new THREE.MeshStandardMaterial({ map: groundTex, roughness: 0.9, metalness: 0.08 })
    );
    mainland.position.set(-6, -0.45, 0);
    mainland.receiveShadow = true;
    scene.add(mainland);

    // Subtle glowing shoreline edge on mainland
    const mainlandTrim = new THREE.Mesh(
      new THREE.BoxGeometry(60.5, 0.14, 64.5),
      new THREE.MeshBasicMaterial({ color: 0x1e40af, transparent: true, opacity: 0.45 })
    );
    mainlandTrim.position.set(-6, -0.32, 0);
    scene.add(mainlandTrim);

    // 2. Pulau China 2026 (Terpisah di Seberang Laut!)
    // Covers X: 32 .. 50 (width 18, center 41), Z: -26 .. 6 (depth 32, center -10)
    const chinaIsland = new THREE.Mesh(
      new THREE.BoxGeometry(18, 0.9, 32),
      new THREE.MeshStandardMaterial({
        color: 0x221b2b,
        roughness: 0.88,
        metalness: 0.1,
      })
    );
    chinaIsland.position.set(41, -0.45, -10);
    chinaIsland.receiveShadow = true;
    scene.add(chinaIsland);

    const chinaTrim = new THREE.Mesh(
      new THREE.BoxGeometry(18.6, 0.16, 32.6),
      new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.5 })
    );
    chinaTrim.position.set(41, -0.32, -10);
    scene.add(chinaTrim);

    // ------------------------------------------------------------------------
    // ROAD LOOP CONNECTING THE LIFE JOURNEY
    // Rumah -> Universitas -> Bengkel -> Pembangkit -> [Jembatan/Pesawat] China -> Jalur Pulang -> Balik ke Rumah
    // ------------------------------------------------------------------------
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x1e2b3e, roughness: 0.85 });
    const stripeMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });

    const addRoadSegment = (p1: [number, number], p2: [number, number], widthRoad = 3.4, isBridge = false) => {
      const dx = p2[0] - p1[0];
      const dz = p2[1] - p1[1];
      const len = Math.hypot(dx, dz);
      const angle = Math.atan2(dx, dz);

      const segGroup = new THREE.Group();
      segGroup.position.set((p1[0] + p2[0]) / 2, isBridge ? 0.16 : 0.03, (p1[1] + p2[1]) / 2);
      segGroup.rotation.y = angle;

      const deck = new THREE.Mesh(
        new THREE.BoxGeometry(widthRoad, isBridge ? 0.24 : 0.06, len + 1.2),
        isBridge ? darkSteelMat : roadMat
      );
      deck.receiveShadow = true;
      segGroup.add(deck);

      // Center dashes
      const dashCount = Math.max(2, Math.floor(len / 3.2));
      for (let i = 0; i < dashCount; i++) {
        const zOff = -len / 2 + 1.4 + i * (len / dashCount);
        const dash = new THREE.Mesh(
          new THREE.BoxGeometry(0.18, 0.07, 1.3),
          isBridge ? cyanGlowMat : stripeMat
        );
        dash.position.set(0, isBridge ? 0.14 : 0.04, zOff);
        segGroup.add(dash);
      }

      if (isBridge) {
        // Side safety rails on ocean walkway bridge
        for (const sx of [-widthRoad / 2 + 0.1, widthRoad / 2 - 0.1]) {
          const rail = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.45, len), cyanGlowMat);
          rail.position.set(sx, 0.32, 0);
          segGroup.add(rail);
        }
      }

      scene.add(segGroup);
    };

    // Mainland Journey Loop
    addRoadSegment([-22, 20], [-24, -4]); // 1. Rumah -> 2. Universitas
    addRoadSegment([-24, -4], [-8, -22]); // 2. Universitas -> 3. Bengkel
    addRoadSegment([-8, -22], [10, -14]); // 3. Bengkel -> 4. Pembangkit SLD
    addRoadSegment([10, -14], [12, 5]); // 4. Pembangkit SLD -> 5. Studi Kasus
    addRoadSegment([12, 5], [4, 22]); // 5. Pembangkit -> 7. Jalur Pulang
    addRoadSegment([4, 22], [-15, 22]); // 7. Jalur Pulang -> 8. Balik Rumah
    addRoadSegment([-15, 22], [-22, 20]); // 8. Balik Rumah -> 1. Rumah (Full Loop!)

    // Ocean Crossing Walkway Bridges to/from China Island so walking manually works too!
    addRoadSegment([22, -12], [34, -12], 3.0, true); // Departure Bridge Pembangkit -> China
    addRoadSegment([34, 2], [20, 14], 2.8, true); // Return Crossing China -> Jalur Pulang
    addRoadSegment([20, 14], [4, 22], 3.0, false); // Connect landing back to Jalur Pulang

    // Glowing Curved Flight Path + Animated 3D Airplane (Indonesia ⇄ China)
    const departCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(18, 2.5, -12),
      new THREE.Vector3(28, 12.5, -14),
      new THREE.Vector3(38, 2.8, -12)
    );
    const returnCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(38, 2.8, 0),
      new THREE.Vector3(25, 11.5, 12),
      new THREE.Vector3(8, 2.5, 20)
    );

    const addFlightArc = (curve: THREE.QuadraticBezierCurve3, colorHex: number) => {
      const pts = curve.getPoints(36);
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const line = new THREE.Line(
        geo,
        new THREE.LineDashedMaterial({
          color: colorHex,
          dashSize: 0.9,
          gapSize: 0.6,
        })
      );
      line.computeLineDistances();
      scene.add(line);
    };
    addFlightArc(departCurve, 0xf59e0b);
    addFlightArc(returnCurve, 0x34d399);

    // Cute stylized 3D Miniature Airplane flying Indonesia -> China -> Return!
    const airplane = new THREE.Group();
    const fuselage = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.24, 2.0, 12),
      lightWallMat
    );
    fuselage.rotation.x = Math.PI / 2;
    airplane.add(fuselage);

    const wings = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.08, 0.52), amberMat);
    wings.position.set(0, 0, 0.1);
    airplane.add(wings);

    const tailWing = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.06, 0.3), amberMat);
    tailWing.position.set(0, 0.05, -0.82);
    airplane.add(tailWing);

    const tailFin = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.55, 0.36), chinaRedMat);
    tailFin.position.set(0, 0.28, -0.82);
    airplane.add(tailFin);

    scene.add(airplane);

    // Zone ground pads + glowing perimeter rings
    const zoneRings = new Map<ZoneId, THREE.Mesh>();
    ZONES.forEach((zone) => {
      const pad = new THREE.Mesh(
        new THREE.CylinderGeometry(2.8, 3.05, 0.1, 32),
        new THREE.MeshStandardMaterial({ color: 0x162438, roughness: 0.8 })
      );
      pad.position.set(zone.worldPos[0], 0.05, zone.worldPos[1]);
      pad.receiveShadow = true;
      scene.add(pad);

      const ring = new THREE.Mesh(
        new THREE.RingGeometry(2.68, 2.95, 40),
        new THREE.MeshBasicMaterial({
          color: new THREE.Color(zone.accent),
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.55,
        })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(zone.worldPos[0], 0.12, zone.worldPos[1]);
      scene.add(ring);
      zoneRings.set(zone.id, ring);
    });

    // Helper: industrial/location signboard
    const addSignboard = (
      x: number,
      y: number,
      z: number,
      title: string,
      subtitle: string,
      accent: string,
      w = 6.2,
      h = 1.85,
      rotY = 0
    ) => {
      const signGroup = new THREE.Group();
      signGroup.position.set(x, y, z);
      signGroup.rotation.y = rotY;

      const board = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, 0.16),
        new THREE.MeshStandardMaterial({
          map: createSignTexture(title, subtitle, accent),
          roughness: 0.35,
        })
      );
      board.castShadow = true;
      signGroup.add(board);

      const poleH = y - h / 2;
      if (poleH > 0.2) {
        for (const px of [-w * 0.36, w * 0.36]) {
          const pole = new THREE.Mesh(
            new THREE.CylinderGeometry(0.07, 0.08, poleH, 10),
            darkSteelMat
          );
          pole.position.set(px, -h / 2 - poleH / 2, 0);
          pole.castShadow = true;
          signGroup.add(pole);
        }
      }
      scene.add(signGroup);
      return signGroup;
    };

    // ========================================================================
    // 01 & 08: RUMAH SAYA (START [-22, 20] & BALIK KE RUMAH [-15, 22])
    // ========================================================================
    const homeGroup = new THREE.Group();
    homeGroup.position.set(-22, 0, 26.2);

    // House yard slab
    const yard = new THREE.Mesh(
      new THREE.BoxGeometry(11.5, 0.16, 8.2),
      new THREE.MeshStandardMaterial({ color: 0x1e3a2f, roughness: 0.9 })
    );
    yard.position.y = 0.08;
    yard.receiveShadow = true;
    homeGroup.add(yard);

    // Main House Body
    const houseBody = new THREE.Mesh(new THREE.BoxGeometry(6.8, 3.2, 5.2), warmCreamMat);
    houseBody.position.set(-0.6, 1.75, 0);
    houseBody.castShadow = true;
    houseBody.receiveShadow = true;
    homeGroup.add(houseBody);

    // Pitched Terracotta Roof (4-sided pyramid / hip roof)
    const roof = new THREE.Mesh(new THREE.ConeGeometry(5.5, 2.3, 4), roofTerracottaMat);
    roof.position.set(-0.6, 4.45, 0);
    roof.rotation.y = Math.PI / 4;
    roof.castShadow = true;
    homeGroup.add(roof);

    // Front Porch Canopy + Wooden Door + Warm Glowing Windows
    const porchRoof = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.2, 1.8), darkSteelMat);
    porchRoof.position.set(-0.6, 2.35, -3.1);
    homeGroup.add(porchRoof);

    const door = new THREE.Mesh(
      new THREE.BoxGeometry(1.05, 2.0, 0.12),
      new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.65 })
    );
    door.position.set(-0.6, 1.15, -2.62);
    homeGroup.add(door);

    for (const wx of [-2.4, 1.2]) {
      const win = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.05, 0.12), warmWindowMat);
      win.position.set(wx, 1.85, -2.62);
      homeGroup.add(win);
    }

    // Small Rooftop Solar Panel (shows electrical engineer's home!)
    const homeSolar = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.08, 1.1), solarMat);
    homeSolar.position.set(1.2, 3.9, -1.2);
    homeSolar.rotation.x = -0.5;
    homeGroup.add(homeSolar);

    // Carport / Garage Side Wing
    const garage = new THREE.Mesh(new THREE.BoxGeometry(3.1, 2.4, 4.4), lightWallMat);
    garage.position.set(4.1, 1.35, 0.2);
    garage.castShadow = true;
    homeGroup.add(garage);

    scene.add(homeGroup);
    registerClickable(homeGroup, { type: 'zone', zone: 'hero' });

    addSignboard(
      -22,
      2.65,
      16.2,
      PROFILE.monumentName,
      '01 • RUMAH SAYA (MULAI PERJALANAN)',
      '#f59e0b',
      7.4,
      1.95
    );

    // 08: Balik ke Rumah — Communication Porch & Glowing Emerald Mailbox [-15, 22]
    const homeReturnKiosk = new THREE.Group();
    homeReturnKiosk.position.set(-14.2, 0, 25.4);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 3.6, 12), darkSteelMat);
    post.position.y = 1.8;
    post.castShadow = true;
    homeReturnKiosk.add(post);
    const homeBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 16), emeraldGlowMat);
    homeBeacon.position.y = 3.85;
    homeReturnKiosk.add(homeBeacon);
    scene.add(homeReturnKiosk);
    registerClickable(homeReturnKiosk, { type: 'zone', zone: 'contact' });

    addSignboard(
      -13.5,
      2.6,
      27.8,
      'BALIK KE RUMAH • KONTAK',
      '08 • LINKEDIN & EMAIL PROFESIONAL',
      '#34d399',
      6.8,
      1.85
    );

    // ========================================================================
    // 02: UNIVERSITAS — KAMPUS & PROYEK 3D SEPEDA HYBRID SURYA [-24, -4]
    // ========================================================================
    const uniGroup = new THREE.Group();
    uniGroup.position.set(-29.5, 0, -5.5);

    // Main Academic Hall
    const campusHall = new THREE.Mesh(new THREE.BoxGeometry(7.2, 4.4, 10.2), lightWallMat);
    campusHall.position.set(0, 2.2, 0);
    campusHall.castShadow = true;
    campusHall.receiveShadow = true;
    uniGroup.add(campusHall);

    // Academic purple/blue roof trim
    const uniRoof = new THREE.Mesh(
      new THREE.BoxGeometry(7.6, 0.55, 10.6),
      new THREE.MeshStandardMaterial({ color: 0x4c1d95, roughness: 0.45 })
    );
    uniRoof.position.set(0, 4.6, 0);
    uniGroup.add(uniRoof);

    // Classical front columns facing east (+X toward the road)
    for (const cz of [-3.4, -1.2, 1.2, 3.4]) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 4.0, 12), warmCreamMat);
      col.position.set(3.85, 2.0, cz);
      col.castShadow = true;
      uniGroup.add(col);
    }

    // Glowing lecture windows
    for (const wz of [-2.4, 0, 2.4]) {
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.5, 1.5), cyanGlowMat);
      win.position.set(3.62, 2.4, wz);
      uniGroup.add(win);
    }

    // Solar Lab Courtyard Pedestal with 3D Solar-Hybrid Bike (Tugas Akhir!)
    const turntable = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.9, 0.45, 32), darkSteelMat);
    turntable.position.set(7.5, 0.22, 4.2);
    turntable.receiveShadow = true;
    uniGroup.add(turntable);

    const bikePreview = buildSolarHybridBike();
    bikePreview.group.position.set(7.5, 0.48, 4.2);
    bikePreview.group.scale.setScalar(1.15);
    uniGroup.add(bikePreview.group);

    scene.add(uniGroup);
    registerClickable(uniGroup, { type: 'zone', zone: 'projects' });

    addSignboard(
      -26.8,
      3.5,
      -12.5,
      'UNIVERSITAS • PROYEK 3D',
      '02 • TUGAS AKHIR SEPEDA HYBRID SURYA',
      '#a855f7',
      7.8,
      1.9
    );

    // ========================================================================
    // 03: BENGKEL MOTOR — REWINDING s.d. 200 HP & SKILL [-8, -22]
    // ========================================================================
    const workshopGroup = new THREE.Group();
    workshopGroup.position.set(-8.5, 0, -27.2);

    // Workshop building shell
    const wsBack = new THREE.Mesh(new THREE.BoxGeometry(10.2, 4.2, 4.8), darkSteelMat);
    wsBack.position.set(0, 2.1, 0);
    wsBack.castShadow = true;
    wsBack.receiveShadow = true;
    workshopGroup.add(wsBack);

    // Yellow-amber industrial workshop roof & hazard header
    const wsRoof = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.42, 5.6), amberMat);
    wsRoof.position.set(0, 4.35, 0.3);
    wsRoof.rotation.x = 0.08;
    workshopGroup.add(wsRoof);

    // Open workshop apron & giant copper 200 HP stator sculpture on inspection bench
    const apron = new THREE.Mesh(new THREE.BoxGeometry(10.2, 0.16, 4.2), concreteMat);
    apron.position.set(0, 0.08, 4.1);
    workshopGroup.add(apron);

    const bench = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.85, 1.8), darkSteelMat);
    bench.position.set(-2.2, 0.5, 3.6);
    bench.castShadow = true;
    workshopGroup.add(bench);

    // Gleaming copper rewound stator (200 HP symbol!)
    const bigStator = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.32, 16, 28), copperMat);
    bigStator.position.set(-2.2, 1.85, 3.6);
    bigStator.castShadow = true;
    workshopGroup.add(bigStator);

    // Certification & Diagnostic Monoliths (SKTTK / BNSP / Megger)
    const certCols = [0xeab308, 0x38bdf8, 0x10b981];
    certCols.forEach((colHex, i) => {
      const rack = new THREE.Mesh(new THREE.BoxGeometry(1.15, 2.1, 0.65), darkSteelMat);
      rack.position.set(1.4 + i * 1.45, 1.1, 3.3);
      rack.castShadow = true;
      workshopGroup.add(rack);

      const led = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 0.22, 0.7),
        new THREE.MeshBasicMaterial({ color: colHex })
      );
      led.position.set(1.4 + i * 1.45, 1.9, 3.3);
      workshopGroup.add(led);
    });

    scene.add(workshopGroup);
    registerClickable(workshopGroup, { type: 'zone', zone: 'skills' });

    addSignboard(
      -8.5,
      3.8,
      -30.8,
      'BENGKEL MOTOR • SKILL & SERTIF',
      '03 • REWINDING 200 HP • MEGGER • SKTTK • BNSP',
      '#eab308',
      9.0,
      1.95
    );

    // ========================================================================
    // 04: PEMBANGKIT PLTSa 20 MW — MAIN PLANT + 5 CLICKABLE SLD BAYS [10, -14]
    // ========================================================================
    const plantGroup = new THREE.Group();
    plantGroup.position.set(11.5, 0, -24.5);

    const boilerHall = new THREE.Mesh(new THREE.BoxGeometry(10.5, 5.2, 5.8), lightWallMat);
    boilerHall.position.set(0, 2.6, 0);
    boilerHall.castShadow = true;
    boilerHall.receiveShadow = true;
    plantGroup.add(boilerHall);

    const fascia = new THREE.Mesh(new THREE.BoxGeometry(10.7, 0.5, 6.0), amberMat);
    fascia.position.set(0, 4.95, 0);
    plantGroup.add(fascia);

    // Control Room glass bay
    const ctrlBay = new THREE.Mesh(new THREE.BoxGeometry(4.6, 2.4, 2.4), darkSteelMat);
    ctrlBay.position.set(-4.6, 2.6, 1.6);
    plantGroup.add(ctrlBay);

    const ctrlGlass = new THREE.Mesh(new THREE.BoxGeometry(4.1, 1.25, 2.52), cyanGlowMat);
    ctrlGlass.position.set(-4.6, 2.8, 1.6);
    plantGroup.add(ctrlGlass);

    // Tall PLTSa Chimney Stack
    const chimney = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 1.02, 11.4, 20), lightWallMat);
    chimney.position.set(4.5, 5.7, -1.2);
    chimney.castShadow = true;
    plantGroup.add(chimney);

    for (const cy of [8.2, 10.1]) {
      const band = new THREE.Mesh(
        new THREE.CylinderGeometry(0.75, 0.79, 0.62, 20),
        new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xea580c, emissiveIntensity: 0.35 })
      );
      band.position.set(4.5, cy, -1.2);
      plantGroup.add(band);
    }

    scene.add(plantGroup);
    registerClickable(plantGroup, { type: 'zone', zone: 'sld' });

    // Chimney Steam Puffs
    const steamPuffs: { mesh: THREE.Mesh; offset: number }[] = [];
    const steamGeo = new THREE.SphereGeometry(0.55, 10, 10);
    const steamMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      transparent: true,
      opacity: 0.38,
      roughness: 1,
    });
    for (let i = 0; i < 8; i++) {
      const puff = new THREE.Mesh(steamGeo, steamMat.clone());
      puff.position.set(16.0, 11.8 + i * 1.1, -25.7);
      scene.add(puff);
      steamPuffs.push({ mesh: puff, offset: i / 8 });
    }

    // 5 Clickable 3D SLD Electrical Bays (GIS -> 10 kV -> Trafo -> 380 V -> MCC/VFD)
    const sldBaseX = 10.5;
    const sldBaseZ = -17.8;
    const sldSpacing = 3.55;

    addSignboard(
      sldBaseX,
      3.5,
      -21.0,
      'PEMBANGKIT PLTSa • DIAGRAM SLD',
      '04 • KLIK RUANG: GIS → 10 kV → TRAFO → 380 V → MCC',
      '#38bdf8',
      9.4,
      1.95
    );

    const sldBayHalos = new Map<SldNode['id'], THREE.Mesh>();

    SLD_NODES.forEach((node, idx) => {
      const bx = sldBaseX - 7.1 + idx * sldSpacing;
      const bz = sldBaseZ;

      const bayGroup = new THREE.Group();
      bayGroup.position.set(bx, 0, bz);

      const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.26, 2.9), concreteMat);
      plinth.position.y = 0.13;
      plinth.receiveShadow = true;
      bayGroup.add(plinth);

      if (node.id === 'gis') {
        const gisMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8, roughness: 0.25 });
        for (const gz of [-0.65, 0, 0.65]) {
          const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 2.0, 16), gisMat);
          tank.rotation.z = Math.PI / 2;
          tank.position.set(0, 1.25, gz);
          tank.castShadow = true;
          bayGroup.add(tank);
        }
      } else if (node.id === 'mv10kv') {
        for (const cx of [-0.7, 0, 0.7]) {
          const cub = new THREE.Mesh(new THREE.BoxGeometry(0.62, 2.15, 1.6), darkSteelMat);
          cub.position.set(cx, 1.35, 0);
          cub.castShadow = true;
          bayGroup.add(cub);
          const strip = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.15, 1.64), amberMat);
          strip.position.set(cx, 2.1, 0);
          bayGroup.add(strip);
        }
      } else if (node.id === 'trafo') {
        const trafoMat = registerThermalHot(
          new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.6, roughness: 0.4 })
        );
        const body = new THREE.Mesh(new THREE.BoxGeometry(1.65, 1.85, 1.5), trafoMat);
        body.position.y = 1.2;
        body.castShadow = true;
        bayGroup.add(body);
        for (const bxOff of [-0.46, 0, 0.46]) {
          const bush = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.68, 12), copperMat);
          bush.position.set(bxOff, 2.45, 0);
          bayGroup.add(bush);
        }
      } else if (node.id === 'lv380v') {
        const mainBox = new THREE.Mesh(new THREE.BoxGeometry(2.15, 2.0, 1.35), concreteMat);
        mainBox.position.y = 1.25;
        mainBox.castShadow = true;
        bayGroup.add(mainBox);
        const screen = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.32, 1.4), cyanGlowMat);
        screen.position.y = 1.82;
        bayGroup.add(screen);
      } else {
        const vfdMat = registerThermalHot(
          new THREE.MeshStandardMaterial({ color: 0x1e3a5f, metalness: 0.55, roughness: 0.35 })
        );
        for (const mx of [-0.6, 0.6]) {
          const cab = new THREE.Mesh(new THREE.BoxGeometry(0.98, 2.1, 1.35), vfdMat);
          cab.position.set(mx, 1.3, 0);
          cab.castShadow = true;
          bayGroup.add(cab);
          const led = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.14, 1.4), emeraldGlowMat);
          led.position.set(mx, 1.98, 0);
          bayGroup.add(led);
        }
      }

      const halo = new THREE.Mesh(
        new THREE.RingGeometry(1.58, 1.85, 32),
        new THREE.MeshBasicMaterial({
          color: 0x38bdf8,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.25,
        })
      );
      halo.rotation.x = -Math.PI / 2;
      halo.position.y = 0.3;
      bayGroup.add(halo);
      sldBayHalos.set(node.id, halo);

      const placard = new THREE.Mesh(
        new THREE.PlaneGeometry(2.25, 0.62),
        new THREE.MeshBasicMaterial({
          map: createSignTexture(node.roomTag, node.code, '#38bdf8'),
        })
      );
      placard.position.set(0, 0.58, 1.58);
      placard.rotation.x = -0.35;
      bayGroup.add(placard);

      scene.add(bayGroup);
      registerClickable(bayGroup, { type: 'sld', sldId: node.id });
    });

    const busbar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, sldSpacing * 4, 12),
      cyanGlowMat
    );
    busbar.rotation.z = Math.PI / 2;
    busbar.position.set(sldBaseX, 2.85, sldBaseZ);
    scene.add(busbar);

    const sldPulses: { mesh: THREE.Mesh; t: number }[] = [];
    const pulseGeo = new THREE.SphereGeometry(0.2, 12, 12);
    const pulseMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
    for (let i = 0; i < 6; i++) {
      const orb = new THREE.Mesh(pulseGeo, pulseMat);
      orb.position.set(sldBaseX, 2.85, sldBaseZ);
      scene.add(orb);
      sldPulses.push({ mesh: orb, t: i / 6 });
    }

    // ========================================================================
    // 05: PEMBANGKIT — STUDI KASUS RELIABILITY (CRANE GRABBER & TRAFO 380V) [12, 5]
    // ========================================================================
    addSignboard(
      17.2,
      3.4,
      -1.2,
      'PEMBANGKIT • STUDI KASUS',
      '05 • KLIK CRANE GRABBER ATAU TRAFO 380 V',
      '#f97316',
      8.2,
      1.9
    );

    // Case 1: Bunker Grabber Crane
    const craneGroup = new THREE.Group();
    craneGroup.position.set(16.8, 0, 2.6);

    const craneYellow = new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.45, roughness: 0.35 });
    for (const lx of [-2.2, 2.2]) {
      for (const lz of [-1.3, 1.3]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.3, 5.0, 0.3), craneYellow);
        leg.position.set(lx, 2.5, lz);
        leg.castShadow = true;
        craneGroup.add(leg);
      }
    }
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.5, 3.0), craneYellow);
    bridge.position.y = 5.1;
    bridge.castShadow = true;
    craneGroup.add(bridge);

    const hoistTrolley = new THREE.Group();
    hoistTrolley.position.set(0, 4.7, 0);
    const grabberMotorMat = registerThermalHot(
      new THREE.MeshStandardMaterial({ color: 0x2563eb, metalness: 0.6, roughness: 0.3 })
    );
    const hoistMotor = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.15, 18), grabberMotorMat);
    hoistMotor.rotation.z = Math.PI / 2;
    hoistMotor.position.y = 0.8;
    hoistTrolley.add(hoistMotor);

    const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.3, 8), darkSteelMat);
    cable.position.y = -1.15;
    hoistTrolley.add(cable);

    const grabberHead = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.45, 0.75), darkSteelMat);
    grabberHead.position.y = -2.4;
    hoistTrolley.add(grabberHead);

    for (const side of [-1, 1]) {
      const claw = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.78, 0.66), amberMat);
      claw.position.set(side * 0.38, -2.92, 0);
      claw.rotation.z = side * 0.32;
      hoistTrolley.add(claw);
    }
    craneGroup.add(hoistTrolley);
    scene.add(craneGroup);
    registerClickable(craneGroup, { type: 'case', caseId: 'grabber-trip' });

    // Case 2: Overheated 380V Transformer Room + AC Cooling Unit
    const trafoCaseGroup = new THREE.Group();
    trafoCaseGroup.position.set(18.5, 0, 8.8);

    const roomPad = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.26, 4.0), concreteMat);
    roomPad.position.y = 0.13;
    trafoCaseGroup.add(roomPad);

    const hotTrafoMat = registerThermalHot(
      new THREE.MeshStandardMaterial({
        color: 0x475569,
        emissive: 0xea580c,
        emissiveIntensity: 0.22,
        metalness: 0.55,
        roughness: 0.4,
      })
    );
    const caseTrafo = new THREE.Mesh(new THREE.BoxGeometry(2.0, 2.3, 1.7), hotTrafoMat);
    caseTrafo.position.set(-0.4, 1.4, 0);
    caseTrafo.castShadow = true;
    trafoCaseGroup.add(caseTrafo);

    for (const bxOff of [-0.55, 0, 0.55]) {
      const bush = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.13, 0.75, 12), copperMat);
      bush.position.set(-0.4 + bxOff, 2.88, 0);
      trafoCaseGroup.add(bush);
    }

    const acBox = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.3, 0.8), lightWallMat);
    acBox.position.set(1.38, 1.78, 0.2);
    acBox.castShadow = true;
    trafoCaseGroup.add(acBox);

    const acFan = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.12, 16), darkSteelMat);
    acFan.rotation.x = Math.PI / 2;
    acFan.position.set(1.38, 1.78, 0.62);
    trafoCaseGroup.add(acFan);

    const heatAura = new THREE.Mesh(
      new THREE.SphereGeometry(1.55, 20, 20),
      new THREE.MeshBasicMaterial({
        color: 0xf97316,
        transparent: true,
        opacity: 0.16,
        blending: THREE.AdditiveBlending,
      })
    );
    heatAura.position.set(-0.4, 1.7, 0);
    trafoCaseGroup.add(heatAura);

    scene.add(trafoCaseGroup);
    registerClickable(trafoCaseGroup, { type: 'case', caseId: 'trafo-overheat' });

    // ========================================================================
    // 06: CHINA 2026 — PULAU TERPISAH DI SEBERANG LAUT [40, -12]
    // ========================================================================
    const chinaGroup = new THREE.Group();
    chinaGroup.position.set(42, 0, -16.5);

    // Iconic Red & Gold Chinese Gate (Paifang) at Island Entrance
    const gateGroup = new THREE.Group();
    gateGroup.position.set(-5.2, 0, 4.5);
    gateGroup.rotation.y = Math.PI / 2;

    for (const gx of [-2.0, 2.0]) {
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 4.2, 14), chinaRedMat);
      pillar.position.set(gx, 2.1, 0);
      pillar.castShadow = true;
      gateGroup.add(pillar);
    }
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.45, 0.48), goldMat);
    lintel.position.set(0, 3.8, 0);
    gateGroup.add(lintel);

    // Pagoda-style double tiered roof on Gate
    const gateRoof1 = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.35, 1.3), chinaRedMat);
    gateRoof1.position.set(0, 4.35, 0);
    gateRoof1.castShadow = true;
    gateGroup.add(gateRoof1);

    const gateRoof2 = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.32, 0.95), goldMat);
    gateRoof2.position.set(0, 4.82, 0);
    gateGroup.add(gateRoof2);

    // Glowing red lanterns hanging under gate
    const lanternMat = new THREE.MeshStandardMaterial({
      color: 0xff3b30,
      emissive: 0xff4500,
      emissiveIntensity: 1.2,
    });
    for (const lx of [-1.2, 1.2]) {
      const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 12), lanternMat);
      lantern.position.set(lx, 3.25, 0);
      gateGroup.add(lantern);
    }
    chinaGroup.add(gateGroup);

    // Modern China Waste-to-Energy Training Center Building
    const chinaHall = new THREE.Mesh(new THREE.BoxGeometry(7.6, 5.2, 6.2), lightWallMat);
    chinaHall.position.set(1.2, 2.6, -2.0);
    chinaHall.castShadow = true;
    chinaHall.receiveShadow = true;
    chinaGroup.add(chinaHall);

    const chinaHeader = new THREE.Mesh(new THREE.BoxGeometry(7.9, 0.65, 6.5), chinaRedMat);
    chinaHeader.position.set(1.2, 5.1, -2.0);
    chinaGroup.add(chinaHeader);

    const chinaGlass = new THREE.Mesh(new THREE.BoxGeometry(5.8, 2.6, 6.35), cyanGlowMat);
    chinaGlass.position.set(1.2, 2.7, -2.0);
    chinaGroup.add(chinaGlass);

    // International Wireframe Tech Globe on roof
    const chinaGlobe = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.15, 1),
      new THREE.MeshStandardMaterial({
        color: 0xf59e0b,
        emissive: 0xd97706,
        emissiveIntensity: 0.55,
        wireframe: true,
      })
    );
    chinaGlobe.position.set(1.2, 6.8, -2.0);
    chinaGroup.add(chinaGlobe);

    scene.add(chinaGroup);
    registerClickable(chinaGroup, { type: 'zone', zone: 'timeline' });

    addSignboard(
      41.5,
      3.7,
      -23.2,
      'CHINA 2026 • PELATIHAN PLTSa',
      '06 • PULAU PELATIHAN INTERNASIONAL & TIMELINE',
      '#ef4444',
      8.8,
      1.95
    );

    // ========================================================================
    // 07: JALUR PULANG — SEDANG SAYA PELAJARI (RELIABILITY RADAR) [4, 22]
    // ========================================================================
    const radarGroup = new THREE.Group();
    radarGroup.position.set(4.5, 0, 26.8);

    const domeBase = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.8, 1.25, 24), darkSteelMat);
    domeBase.position.y = 0.62;
    domeBase.castShadow = true;
    radarGroup.add(domeBase);

    const radarDishGroup = new THREE.Group();
    radarDishGroup.position.y = 2.3;
    const dish = new THREE.Mesh(
      new THREE.ConeGeometry(1.45, 0.72, 24, 1, true),
      new THREE.MeshStandardMaterial({
        color: 0x22d3ee,
        emissive: 0x0891b2,
        emissiveIntensity: 0.35,
        side: THREE.DoubleSide,
        metalness: 0.6,
      })
    );
    dish.rotation.x = Math.PI * 0.72;
    radarDishGroup.add(dish);
    radarGroup.add(radarDishGroup);

    const holoRing = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.05, 8, 40), cyanGlowMat);
    holoRing.rotation.x = Math.PI / 2;
    holoRing.position.y = 2.5;
    radarGroup.add(holoRing);

    scene.add(radarGroup);
    registerClickable(radarGroup, { type: 'zone', zone: 'learning' });

    addSignboard(
      4.5,
      3.5,
      30.2,
      'JALUR PULANG • SEDANG DIPELAJARI',
      '07 • MENUJU RELIABILITY & PREDICTIVE MAINTENANCE',
      '#22d3ee',
      8.4,
      1.9
    );

    // Stylized Trees around Mainland & Red Blossom Trees on China Island
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.9 });
    const greenLeafMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.75 });
    const blossomLeafMat = new THREE.MeshStandardMaterial({ color: 0xf43f5e, roughness: 0.7 });

    const mainlandTrees: [number, number][] = [
      [-31, 24], [-31, 14], [-13, 14], [-14, 4], [-32, -16], [-18, -24],
      [2, -26], [20, -28], [22, 18], [-4, 28], [-28, 28],
    ];
    mainlandTrees.forEach(([tx, tz]) => {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.22, 1.25, 8), trunkMat);
      trunk.position.set(tx, 0.62, tz);
      trunk.castShadow = true;
      scene.add(trunk);

      const foliage = new THREE.Mesh(new THREE.ConeGeometry(1.1, 2.3, 7), greenLeafMat);
      foliage.position.set(tx, 2.25, tz);
      foliage.castShadow = true;
      scene.add(foliage);
    });

    const chinaTrees: [number, number][] = [
      [35, -22], [47, -21], [47, -6], [36, 3], [46, 2],
    ];
    chinaTrees.forEach(([tx, tz]) => {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 1.2, 8), trunkMat);
      trunk.position.set(tx, 0.6, tz);
      trunk.castShadow = true;
      scene.add(trunk);

      const canopy = new THREE.Mesh(new THREE.SphereGeometry(1.05, 10, 8), blossomLeafMat);
      canopy.position.set(tx, 2.1, tz);
      canopy.castShadow = true;
      scene.add(canopy);
    });

    // ========================================================================
    // KARAKTER 3D OPERATOR / RELIABILITY ENGINEER (MULAI DARI RUMAH SAYA!)
    // ========================================================================
    const playerRig = buildEngineerCharacter({
      helmetColor: 0xf59e0b,
      vestColor: 0xfacc15,
      shirtColor: 0x1d4ed8,
      withPlayerRing: true,
      scale: 1.32,
    });
    const player = playerRig.group;
    // Start right in front of Rumah Saya!
    player.position.set(-22, 0, 20.5);
    scene.add(player);

    // Karakter orang tambahan di Universitas, Bengkel, Pembangkit & China
    const ambientCrew: { rig: EngineerCharacterRig; phase: number }[] = [];
    const crewSpecs: {
      pos: [number, number];
      rotY: number;
      helmetColor: number;
      vestColor: number;
      shirtColor: number;
      zone: ZoneId;
    }[] = [
      // Mahasiswa/Peneliti di Universitas dekat Sepeda Surya
      {
        pos: [-20.5, -2.5],
        rotY: -1.1,
        helmetColor: 0xa855f7,
        vestColor: 0x38bdf8,
        shirtColor: 0x1e293b,
        zone: 'projects',
      },
      // Teknisi Rewinding di Bengkel Motor 200 HP
      {
        pos: [-10.5, -21.5],
        rotY: Math.PI,
        helmetColor: 0xeab308,
        vestColor: 0xf97316,
        shirtColor: 0x1e3a5f,
        zone: 'skills',
      },
      // Operator Inspeksi di Ruang SLD Pembangkit
      {
        pos: [10.5, -14.2],
        rotY: Math.PI,
        helmetColor: 0x38bdf8,
        vestColor: 0xfacc15,
        shirtColor: 0x0f172a,
        zone: 'sld',
      },
      // Engineer Termovisi di Studi Kasus Trafo 380 V
      {
        pos: [14.8, 7.6],
        rotY: 1.2,
        helmetColor: 0xf8fafc,
        vestColor: 0x10b981,
        shirtColor: 0x0f172a,
        zone: 'cases',
      },
      // Instruktur Pelatihan di Pulau China 2026
      {
        pos: [38.5, -13.2],
        rotY: -1.4,
        helmetColor: 0xef4444,
        vestColor: 0xf59e0b,
        shirtColor: 0x1e293b,
        zone: 'timeline',
      },
    ];

    crewSpecs.forEach((spec, i) => {
      const rig = buildEngineerCharacter({
        helmetColor: spec.helmetColor,
        vestColor: spec.vestColor,
        shirtColor: spec.shirtColor,
        withPlayerRing: false,
        scale: 1.16,
      });
      rig.group.position.set(spec.pos[0], 0, spec.pos[1]);
      rig.group.rotation.y = spec.rotY;
      scene.add(rig.group);
      registerClickable(rig.group, { type: 'zone', zone: spec.zone });
      ambientCrew.push({ rig, phase: i * 1.7 });
    });

    // ------------------------------------------------------------------------
    // INPUT: KEYBOARD WALKING + MOUSE ORBIT + RAYCASTING CLICKS
    // ------------------------------------------------------------------------
    const keys: DriveControlsState = {
      forward: false,
      backward: false,
      left: false,
      right: false,
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;
      const k = e.key.toLowerCase();
      if (k === 'w' || e.key === 'ArrowUp') keys.forward = true;
      if (k === 's' || e.key === 'ArrowDown') keys.backward = true;
      if (k === 'a' || e.key === 'ArrowLeft') keys.left = true;
      if (k === 'd' || e.key === 'ArrowRight') keys.right = true;
    };

    const onKeyUp = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (k === 'w' || e.key === 'ArrowUp') keys.forward = false;
      if (k === 's' || e.key === 'ArrowDown') keys.backward = false;
      if (k === 'a' || e.key === 'ArrowLeft') keys.left = false;
      if (k === 'd' || e.key === 'ArrowRight') keys.right = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let dragging = false;
    let dragDistance = 0;
    let lastPX = 0;
    let lastPY = 0;
    let orbitYawOffset = 0;
    let orbitPitchOffset = 0;

    const dom = renderer.domElement;

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      dragDistance = 0;
      lastPX = e.clientX;
      lastPY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = dom.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (dragging) {
        const dx = e.clientX - lastPX;
        const dy = e.clientY - lastPY;
        dragDistance += Math.hypot(dx, dy);
        lastPX = e.clientX;
        lastPY = e.clientY;
        orbitYawOffset -= dx * 0.0055;
        orbitPitchOffset = Math.max(-0.35, Math.min(0.45, orbitPitchOffset + dy * 0.004));
      } else {
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(
          clickables.map((c) => c.mesh),
          false
        );
        dom.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;

      if (dragDistance < 7) {
        const rect = dom.getBoundingClientRect();
        pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(
          clickables.map((c) => c.mesh),
          false
        );
        if (hits.length > 0) {
          const matched = clickables.find((c) => c.mesh === hits[0].object);
          if (matched) {
            if (matched.action.type === 'zone') {
              propsRef.current.onSelectZone(matched.action.zone, false);
            } else if (matched.action.type === 'sld') {
              propsRef.current.onSelectZone('sld', false);
              propsRef.current.onSelectSld(matched.action.sldId);
            } else if (matched.action.type === 'case') {
              propsRef.current.onSelectZone('cases', false);
              propsRef.current.onSelectCase(matched.action.caseId);
            }
          }
        }
      }
    };

    const onPointerCancel = () => {
      dragging = false;
      keys.forward = false;
      keys.backward = false;
      keys.left = false;
      keys.right = false;
      externalDriveRef.current.forward = false;
      externalDriveRef.current.backward = false;
      externalDriveRef.current.left = false;
      externalDriveRef.current.right = false;
    };

    const onVisibilityChange = () => {
      if (document.hidden) onPointerCancel();
    };

    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerCancel);
    window.addEventListener('blur', onPointerCancel);
    document.addEventListener('visibilitychange', onVisibilityChange);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // ------------------------------------------------------------------------
    // MAIN SIMULATION & ANIMATION LOOP (ROCK-STEADY CAMERA + WALKING)
    // ------------------------------------------------------------------------
    let charVelX = 0;
    let charVelZ = 0;
    let charSpeed = 0;
    let charHeading = Math.PI;
    let lastTriggeredZone: ZoneId = activeZone;
    let prevActiveZone: ZoneId = activeZone;
    let wasFollowing = cameraFollowRover;
    let followBaseYaw = Math.atan2(12, 16);
    let telemetryTimer = 0;

    const currentCamLook = new THREE.Vector3(-22, 1.8, 22);
    const desiredCamPos = new THREE.Vector3();
    const desiredCamLook = new THREE.Vector3();
    const camForward = new THREE.Vector3();
    const camRight = new THREE.Vector3();
    const moveDir = new THREE.Vector3();
    const planeNextPos = new THREE.Vector3();

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      const p = propsRef.current;

      // Reset manual orbit offset ONLY when explicitly changing zone
      if (p.activeZone !== prevActiveZone) {
        prevActiveZone = p.activeZone;
        if (!p.cameraFollowRover) {
          orbitYawOffset = 0;
          orbitPitchOffset = 0;
        }
      }

      const ext = externalDriveRef.current;
      const fwd = keys.forward || ext.forward;
      const bwd = keys.backward || ext.backward;
      const lft = keys.left || ext.left;
      const rgt = keys.right || ext.right;
      const anyWalkInput = fwd || bwd || lft || rgt;

      if (anyWalkInput && !p.cameraFollowRover) {
        p.onDrivingChange(true);
      }

      moveDir.set(0, 0, 0);
      if (anyWalkInput) {
        camera.getWorldDirection(camForward);
        camForward.y = 0;
        if (camForward.lengthSq() > 0.0001) camForward.normalize();
        else camForward.set(0, 0, -1);

        camRight.set(-camForward.z, 0, camForward.x).normalize();

        if (fwd) moveDir.add(camForward);
        if (bwd) moveDir.sub(camForward);
        if (rgt) moveDir.add(camRight);
        if (lft) moveDir.sub(camRight);
      }

      const maxWalkSpeed = 10.5;
      if (moveDir.lengthSq() > 0.001) {
        moveDir.normalize();
        const targetVx = moveDir.x * maxWalkSpeed;
        const targetVz = moveDir.z * maxWalkSpeed;
        const accelFactor = Math.min(1, dt * 10);
        charVelX += (targetVx - charVelX) * accelFactor;
        charVelZ += (targetVz - charVelZ) * accelFactor;

        const targetHeading = Math.atan2(moveDir.x, moveDir.z);
        const angleDiff = Math.atan2(
          Math.sin(targetHeading - charHeading),
          Math.cos(targetHeading - charHeading)
        );
        charHeading += angleDiff * Math.min(1, dt * 11);
      } else {
        const damping = Math.pow(0.001, dt);
        charVelX *= damping;
        charVelZ *= damping;
      }

      player.position.x += charVelX * dt;
      player.position.z += charVelZ * dt;

      // Clamp to full map bounds (Mainland + China Island)
      player.position.x = Math.max(-35, Math.min(49, player.position.x));
      player.position.z = Math.max(-31, Math.min(31, player.position.z));
      player.rotation.y = charHeading;

      charSpeed = Math.hypot(charVelX, charVelZ);
      if (charSpeed < 0.04) charSpeed = 0;

      // Proximity zone trigger when actively walking
      if (charSpeed > 0.4) {
        let closest: ZoneId | null = null;
        let minDist = 5.6;
        for (const z of ZONES) {
          const dist = Math.hypot(
            player.position.x - z.worldPos[0],
            player.position.z - z.worldPos[1]
          );
          if (dist < minDist) {
            minDist = dist;
            closest = z.id;
          }
        }
        if (closest && closest !== lastTriggeredZone && closest !== p.activeZone) {
          lastTriggeredZone = closest;
          p.onSelectZone(closest, true);
        }
      } else {
        lastTriggeredZone = p.activeZone;
      }

      let visualWalkSpeed = charSpeed;

      // Camera positioning: Follow Character OR Focus Active Zone
      const useFollow = p.cameraFollowRover || anyWalkInput;
      if (useFollow && !wasFollowing) {
        followBaseYaw = Math.atan2(
          camera.position.x - player.position.x,
          camera.position.z - player.position.z
        );
        orbitYawOffset = 0;
        orbitPitchOffset = 0;
      }
      wasFollowing = useFollow;

      if (useFollow) {
        const camDist = 13.5;
        const followAngle = followBaseYaw + orbitYawOffset;
        desiredCamPos.set(
          player.position.x + Math.sin(followAngle) * camDist,
          Math.max(5.5, 9.8 + orbitPitchOffset * 8),
          player.position.z + Math.cos(followAngle) * camDist
        );
        desiredCamLook.set(player.position.x, 1.5, player.position.z);
      } else {
        const zone = ZONES.find((z) => z.id === p.activeZone) || ZONES[0];
        const [wx, wz] = zone.worldPos;
        const [ox, oy, oz] = zone.cameraOffset;

        const baseRadius = Math.hypot(ox, oz);
        const baseAngle = Math.atan2(ox, oz) + orbitYawOffset;
        desiredCamPos.set(
          wx + Math.sin(baseAngle) * baseRadius,
          Math.max(5.5, oy + orbitPitchOffset * 10),
          wz + Math.cos(baseAngle) * baseRadius
        );

        let lookX = wx;
        let lookZ = wz;
        if (zone.id === 'hero') {
          lookZ = wz + 3.2;
        } else if (zone.id === 'projects') {
          lookX = -25.5;
          lookZ = -4.0;
        } else if (zone.id === 'skills') {
          lookX = -8.5;
          lookZ = -25.0;
        } else if (zone.id === 'sld') {
          lookX = sldBaseX;
          lookZ = sldBaseZ - 1.5;
        } else if (zone.id === 'cases') {
          lookX = p.selectedCaseId === 'trafo-overheat' ? 18.2 : 16.5;
          lookZ = p.selectedCaseId === 'trafo-overheat' ? 8.2 : 3.2;
        } else if (zone.id === 'timeline') {
          lookX = 41.2;
          lookZ = -15.5;
        } else if (zone.id === 'learning') {
          lookX = 4.5;
          lookZ = 25.5;
        } else if (zone.id === 'contact') {
          lookX = -16.5;
          lookZ = 24.5;
        }
        desiredCamLook.set(lookX, 2.0, lookZ);

        // Smoothly walk (or fast-travel across sea) character to active zone
        if (!anyWalkInput && charSpeed < 0.05) {
          const targetPx = wx + 1.4;
          const targetPz = wz + 1.2;
          const dx = targetPx - player.position.x;
          const dz = targetPz - player.position.z;
          const dist = Math.hypot(dx, dz);
          if (dist > 0.35) {
            const autoSpeed = dist > 26 ? 24 : 8.5;
            const step = Math.min(dist, dt * autoSpeed);
            player.position.x += (dx / dist) * step;
            player.position.z += (dz / dist) * step;
            const targetAngle = Math.atan2(dx, dz);
            const diff = Math.atan2(
              Math.sin(targetAngle - charHeading),
              Math.cos(targetAngle - charHeading)
            );
            charHeading += diff * Math.min(1, dt * 8);
            player.rotation.y = charHeading;
            visualWalkSpeed = Math.min(10, autoSpeed);
          }
        }
      }

      // Animate player & ambient crew
      animateEngineerCharacter(playerRig, t, visualWalkSpeed);
      ambientCrew.forEach(({ rig, phase }) => {
        animateEngineerCharacter(rig, t + phase, 0);
      });

      const camSmooth = Math.min(1, dt * 5.0);
      camera.position.lerp(desiredCamPos, camSmooth);
      currentCamLook.lerp(desiredCamLook, camSmooth);
      camera.lookAt(currentCamLook);

      // Animate 3D Airplane flying Indonesia -> China -> Return Home!
      const cycle = (t * 0.09) % 2;
      if (cycle < 1) {
        const pos = departCurve.getPoint(cycle);
        planeNextPos.copy(departCurve.getPoint(Math.min(0.999, cycle + 0.02)));
        airplane.position.copy(pos);
        airplane.lookAt(planeNextPos);
      } else {
        const u = cycle - 1;
        const pos = returnCurve.getPoint(u);
        planeNextPos.copy(returnCurve.getPoint(Math.min(0.999, u + 0.02)));
        airplane.position.copy(pos);
        airplane.lookAt(planeNextPos);
      }

      // Animate Chimney Steam
      steamPuffs.forEach((puff) => {
        const prog = (t * 0.16 + puff.offset) % 1;
        puff.mesh.position.set(
          16.0 + Math.sin(t + puff.offset * 6) * 0.45 + prog * 1.6,
          11.6 + prog * 7.2,
          -25.7 + prog * 0.8
        );
        const s = 0.65 + prog * 1.45;
        puff.mesh.scale.setScalar(s);
        (puff.mesh.material as THREE.MeshStandardMaterial).opacity = (1 - prog) * 0.38;
      });

      // Animate SLD Energy Pulses
      sldPulses.forEach((item) => {
        item.t = (item.t + dt * 0.24) % 1;
        const startX = sldBaseX - 7.1;
        const endX = sldBaseX + 7.1;
        item.mesh.position.x = THREE.MathUtils.lerp(startX, endX, item.t);
      });

      // Highlight selected SLD bay halo
      sldBayHalos.forEach((halo, id) => {
        const active = id === p.selectedSldId;
        const mat = halo.material as THREE.MeshBasicMaterial;
        mat.opacity = active ? 0.85 : 0.2;
        mat.color.setHex(active ? 0xf59e0b : 0x38bdf8);
        halo.scale.setScalar(active ? 1.08 + Math.sin(t * 5) * 0.06 : 1);
      });

      // Animate Crane, AC fan, Heat aura, Solar Bike, China Globe, Radar, Home Beacon
      hoistTrolley.position.x = Math.sin(t * 0.7) * 1.2;
      acFan.rotation.z += dt * 4.5;
      heatAura.scale.setScalar(1 + Math.sin(t * 4) * 0.12);
      (heatAura.material as THREE.MeshBasicMaterial).opacity = p.thermalMode ? 0.45 : 0.16;

      bikePreview.group.rotation.y += dt * 0.45;
      updateSolarBikeAnimation(bikePreview, dt, true);
      chinaGlobe.rotation.y += dt * 0.6;
      radarDishGroup.rotation.y += dt * 0.85;
      holoRing.position.y = 2.5 + Math.sin(t * 2.2) * 0.22;
      homeBeacon.scale.setScalar(1 + Math.sin(t * 3.5) * 0.16);

      // Highlight active zone pad ring
      zoneRings.forEach((ring, id) => {
        const active = id === p.activeZone;
        const mat = ring.material as THREE.MeshBasicMaterial;
        mat.opacity = active ? 0.92 : 0.32;
        ring.scale.setScalar(active ? 1.06 + Math.sin(t * 4) * 0.04 : 1);
      });

      // Global Thermal Vision Mode
      const targetBg = p.thermalMode ? thermalBg : normalBg;
      (scene.background as THREE.Color).lerp(targetBg, Math.min(1, dt * 5));
      (scene.fog as THREE.FogExp2).color.copy(scene.background as THREE.Color);

      thermalHotMats.forEach(({ mat, baseColor, baseEmissive }) => {
        if (p.thermalMode) {
          mat.color.setHex(0xfef08a);
          mat.emissive.setHex(0xff3d00);
          mat.emissiveIntensity = 1.25 + Math.sin(t * 5) * 0.25;
        } else {
          mat.color.setHex(baseColor);
          mat.emissive.setHex(baseEmissive);
          mat.emissiveIntensity = baseEmissive ? 0.22 : 0;
        }
      });

      // Telemetry (~10Hz)
      telemetryTimer += dt;
      if (telemetryTimer > 0.1) {
        telemetryTimer = 0;
        p.onTelemetry({
          x: Number(player.position.x.toFixed(1)),
          z: Number(player.position.z.toFixed(1)),
          speed: Number(visualWalkSpeed.toFixed(1)),
          headingDeg: Math.round((((charHeading * 180) / Math.PI) % 360 + 360) % 360),
        });
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerCancel);
      window.removeEventListener('blur', onPointerCancel);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('resize', onResize);
      dom.removeEventListener('pointerdown', onPointerDown);
      renderer.dispose();
    };
  }, [externalDriveRef]);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 w-full h-full select-none touch-none"
      aria-label="Peta 3D Perjalanan: Rumah, Universitas, Bengkel, Pembangkit PLTSa, China 2026, dan Kembali ke Rumah"
    />
  );
};
