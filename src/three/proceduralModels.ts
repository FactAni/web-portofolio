import * as THREE from 'three';

/**
 * Membuat tekstur kanvas tajam untuk papan nama / label di dunia 3D
 */
export function createSignTexture(
  title: string,
  subtitle?: string,
  accentColor = '#f59e0b',
  bgColor = '#0c1626'
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = subtitle ? 160 : 120;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Border glow
  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 6;
  ctx.strokeRect(6, 6, canvas.width - 12, canvas.height - 12);

  // Accent bar left
  ctx.fillStyle = accentColor;
  ctx.fillRect(16, 18, 10, canvas.height - 36);

  // Title
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 40px "Space Grotesk", system-ui, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, 42, subtitle ? 58 : canvas.height / 2, canvas.width - 66);

  if (subtitle) {
    ctx.fillStyle = accentColor;
    ctx.font = '600 22px "JetBrains Mono", monospace';
    ctx.fillText(subtitle, 42, 114, canvas.width - 66);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

/**
 * Membuat tekstur grid lantai industri prosedural (tanpa file gambar eksternal)
 */
export function createGroundGridTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#132033';
  ctx.fillRect(0, 0, 512, 512);

  // Fine grid
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 512; i += 32) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  // Major grid
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
  ctx.lineWidth = 2;
  ctx.strokeRect(0, 0, 512, 512);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(28, 28);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Membuat tekstur sel panel surya (grid fotovoltaik biru-gelap)
 */
export function createSolarPanelTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0f2854';
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 3;
  for (let x = 0; x <= 256; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 256);
    ctx.stroke();
  }
  for (let y = 0; y <= 256; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }

  // Silver busbar lines
  ctx.strokeStyle = 'rgba(226, 232, 240, 0.45)';
  ctx.lineWidth = 1;
  for (let x = 32; x < 256; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 256);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ============================================================================
// MODEL 1: SEPEDA HYBRID TENAGA SURYA (TUGAS AKHIR)
// ============================================================================
export interface SolarBikeRig {
  group: THREE.Group;
  frontWheel: THREE.Group;
  rearWheel: THREE.Group;
  energyOrbs: { mesh: THREE.Mesh; t: number }[];
  solarPanelMat: THREE.MeshStandardMaterial;
  hubMotorMat: THREE.MeshStandardMaterial;
}

export function buildSolarHybridBike(): SolarBikeRig {
  const group = new THREE.Group();

  const frameMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    metalness: 0.55,
    roughness: 0.3,
  });
  const darkMetal = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.7,
    roughness: 0.35,
  });
  const tireMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.85,
  });
  const rimMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    metalness: 0.8,
    roughness: 0.25,
  });
  const hubMotorMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.35,
    metalness: 0.7,
    roughness: 0.25,
  });

  const makeWheel = (withHubMotor: boolean) => {
    const wheel = new THREE.Group();
    const tire = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.085, 16, 36), tireMat);
    tire.castShadow = true;
    wheel.add(tire);

    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.61, 0.03, 12, 36), rimMat);
    wheel.add(rim);

    // Spokes
    const spokeGeo = new THREE.CylinderGeometry(0.008, 0.008, 1.2, 6);
    for (let i = 0; i < 8; i++) {
      const spoke = new THREE.Mesh(spokeGeo, rimMat);
      spoke.rotation.z = (i * Math.PI) / 8;
      wheel.add(spoke);
    }

    // Hub or BLDC Motor
    const hub = new THREE.Mesh(
      new THREE.CylinderGeometry(
        withHubMotor ? 0.21 : 0.08,
        withHubMotor ? 0.21 : 0.08,
        withHubMotor ? 0.17 : 0.14,
        24
      ),
      withHubMotor ? hubMotorMat : darkMetal
    );
    hub.rotation.x = Math.PI / 2;
    hub.castShadow = true;
    wheel.add(hub);

    return wheel;
  };

  const rearWheel = makeWheel(true);
  rearWheel.position.set(-1.15, 0.76, 0);
  group.add(rearWheel);

  const frontWheel = makeWheel(false);
  frontWheel.position.set(1.15, 0.76, 0);
  group.add(frontWheel);

  // Helper to create tube between two points
  const addTube = (p1: THREE.Vector3, p2: THREE.Vector3, radius: number, mat: THREE.Material) => {
    const dir = new THREE.Vector3().subVectors(p2, p1);
    const len = dir.length();
    const geo = new THREE.CylinderGeometry(radius, radius, len, 12);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(p1).addScaledVector(dir, 0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    mesh.castShadow = true;
    group.add(mesh);
    return mesh;
  };

  const bb = new THREE.Vector3(-0.18, 0.72, 0); // bottom bracket
  const seatCluster = new THREE.Vector3(-0.42, 1.56, 0);
  const headTop = new THREE.Vector3(0.74, 1.62, 0);
  const headBot = new THREE.Vector3(0.84, 1.38, 0);
  const rearAxle = new THREE.Vector3(-1.15, 0.76, 0);
  const frontAxle = new THREE.Vector3(1.15, 0.76, 0);

  // Main diamond frame
  addTube(bb, seatCluster, 0.04, frameMat);
  addTube(bb, headBot, 0.044, frameMat);
  addTube(seatCluster, headTop, 0.038, frameMat);
  addTube(headBot, headTop, 0.046, frameMat);

  // Rear stays (left & right)
  for (const side of [-0.11, 0.11]) {
    addTube(
      new THREE.Vector3(bb.x, bb.y, side * 0.4),
      new THREE.Vector3(rearAxle.x, rearAxle.y, side),
      0.024,
      frameMat
    );
    addTube(
      new THREE.Vector3(seatCluster.x, seatCluster.y, side * 0.4),
      new THREE.Vector3(rearAxle.x, rearAxle.y, side),
      0.022,
      frameMat
    );
    // Front fork
    addTube(
      new THREE.Vector3(headBot.x, headBot.y, side * 0.45),
      new THREE.Vector3(frontAxle.x, frontAxle.y, side),
      0.026,
      darkMetal
    );
  }

  // Handlebar stem & bars
  const stemTop = new THREE.Vector3(0.68, 1.85, 0);
  addTube(headTop, stemTop, 0.03, darkMetal);
  const handlebar = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.78, 12), darkMetal);
  handlebar.rotation.x = Math.PI / 2;
  handlebar.position.copy(stemTop);
  group.add(handlebar);

  // Grips & LCD dashboard
  const gripMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });
  for (const z of [-0.34, 0.34]) {
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.16, 12), gripMat);
    grip.rotation.x = Math.PI / 2;
    grip.position.set(stemTop.x, stemTop.y, z);
    group.add(grip);
  }
  const dash = new THREE.Mesh(
    new THREE.BoxGeometry(0.11, 0.05, 0.16),
    new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.65,
    })
  );
  dash.position.set(stemTop.x + 0.04, stemTop.y + 0.04, 0);
  group.add(dash);

  // Saddle
  const seatTop = new THREE.Vector3(-0.48, 1.78, 0);
  addTube(seatCluster, seatTop, 0.026, darkMetal);
  const saddle = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.08, 0.19), gripMat);
  saddle.position.set(seatTop.x - 0.03, seatTop.y + 0.03, 0);
  saddle.castShadow = true;
  group.add(saddle);

  // Li-Ion Battery pack mounted on downtube
  const battery = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.16, 0.16),
    new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.5,
      roughness: 0.35,
    })
  );
  battery.position.set(0.28, 1.07, 0);
  battery.rotation.z = 0.58;
  battery.castShadow = true;
  group.add(battery);

  // Battery charge indicator strip
  const batteryLed = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.03, 0.175),
    new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x10b981,
      emissiveIntensity: 0.9,
    })
  );
  batteryLed.position.set(0.28, 1.09, 0);
  batteryLed.rotation.z = 0.58;
  group.add(batteryLed);

  // Solar Charge Controller box under rear rack
  const controller = new THREE.Mesh(
    new THREE.BoxGeometry(0.26, 0.11, 0.2),
    new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.6,
      roughness: 0.35,
    })
  );
  controller.position.set(-0.98, 1.56, 0);
  group.add(controller);

  // Rear solar rack struts
  const rackFrontL = new THREE.Vector3(-0.55, 1.72, -0.22);
  const rackFrontR = new THREE.Vector3(-0.55, 1.72, 0.22);
  const rackBackL = new THREE.Vector3(-1.52, 1.86, -0.22);
  const rackBackR = new THREE.Vector3(-1.52, 1.86, 0.22);

  addTube(new THREE.Vector3(rearAxle.x, rearAxle.y, -0.11), rackBackL, 0.018, darkMetal);
  addTube(new THREE.Vector3(rearAxle.x, rearAxle.y, 0.11), rackBackR, 0.018, darkMetal);
  addTube(seatCluster, rackFrontL, 0.018, darkMetal);
  addTube(seatCluster, rackFrontR, 0.018, darkMetal);

  // Solar panel assembly on rear rack (tilted for irradiance)
  const solarTex = createSolarPanelTexture();
  const solarPanelMat = new THREE.MeshStandardMaterial({
    map: solarTex,
    metalness: 0.35,
    roughness: 0.18,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.18,
  });
  const panelFrame = new THREE.Mesh(
    new THREE.BoxGeometry(1.16, 0.045, 0.72),
    new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.8, roughness: 0.25 })
  );
  panelFrame.position.set(-1.05, 1.83, 0);
  panelFrame.rotation.z = -0.14;
  panelFrame.castShadow = true;
  group.add(panelFrame);

  const panelCells = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.052, 0.66), solarPanelMat);
  panelCells.position.copy(panelFrame.position);
  panelCells.rotation.copy(panelFrame.rotation);
  group.add(panelCells);

  // Animated energy orbs flowing Solar -> Controller -> Battery -> Rear Hub Motor
  const energyOrbs: { mesh: THREE.Mesh; t: number }[] = [];
  const orbGeo = new THREE.SphereGeometry(0.045, 12, 12);
  const orbMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  for (let i = 0; i < 6; i++) {
    const orb = new THREE.Mesh(orbGeo, orbMat);
    group.add(orb);
    energyOrbs.push({ mesh: orb, t: i / 6 });
  }

  return { group, frontWheel, rearWheel, energyOrbs, solarPanelMat, hubMotorMat };
}

export function updateSolarBikeAnimation(rig: SolarBikeRig, dt: number, active: boolean) {
  const speed = active ? 5.2 : 0.8;
  rig.frontWheel.rotation.z -= dt * speed;
  rig.rearWheel.rotation.z -= dt * speed;
  rig.solarPanelMat.emissiveIntensity = active ? 0.45 : 0.15;
  rig.hubMotorMat.emissiveIntensity = active ? 0.75 : 0.25;

  const waypoints = [
    new THREE.Vector3(-1.05, 1.83, 0),
    new THREE.Vector3(-0.98, 1.56, 0),
    new THREE.Vector3(-0.42, 1.56, 0),
    new THREE.Vector3(0.28, 1.07, 0),
    new THREE.Vector3(-0.18, 0.72, 0),
    new THREE.Vector3(-1.15, 0.76, 0),
  ];

  for (const item of rig.energyOrbs) {
    item.mesh.visible = active;
    if (!active) continue;
    item.t = (item.t + dt * 0.42) % 1;
    const scaled = item.t * (waypoints.length - 1);
    const idx = Math.floor(scaled);
    const frac = scaled - idx;
    const pA = waypoints[idx];
    const pB = waypoints[Math.min(idx + 1, waypoints.length - 1)];
    item.mesh.position.lerpVectors(pA, pB, frac);
  }
}

// ============================================================================
// MODEL 2: MOTOR INDUKSI 3-FASA 200 HP (CUTAWAY / REWINDING)
// ============================================================================
export interface Motor200HPRig {
  group: THREE.Group;
  rotorGroup: THREE.Group;
  outerShell: THREE.Group;
  copperMat: THREE.MeshStandardMaterial;
  housingMat: THREE.MeshStandardMaterial;
}

export function buildMotor200HP(): Motor200HPRig {
  const group = new THREE.Group();

  const housingMat = new THREE.MeshStandardMaterial({
    color: 0x1e40af,
    metalness: 0.55,
    roughness: 0.35,
  });
  const ironMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    metalness: 0.75,
    roughness: 0.35,
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    metalness: 0.85,
    roughness: 0.2,
  });
  const copperMat = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    emissive: 0xb45309,
    emissiveIntensity: 0.2,
    metalness: 0.8,
    roughness: 0.25,
  });

  // Mounting base
  const base = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.22, 1.75), ironMat);
  base.position.y = 0.11;
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);

  // Outer shell group (slides up / opens in cutaway mode)
  const outerShell = new THREE.Group();
  outerShell.position.y = 1.15;

  const mainBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.88, 0.88, 1.9, 32),
    housingMat
  );
  mainBody.rotation.z = Math.PI / 2;
  mainBody.castShadow = true;
  outerShell.add(mainBody);

  // Cooling fins around body
  for (let i = 0; i < 18; i++) {
    const angle = (i / 18) * Math.PI * 2;
    const fin = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.04, 0.14), housingMat);
    fin.position.set(0, Math.cos(angle) * 0.91, Math.sin(angle) * 0.91);
    fin.rotation.x = -angle;
    outerShell.add(fin);
  }

  // End shields
  for (const x of [-1.02, 1.02]) {
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.86, 0.74, 0.22, 32),
      ironMat
    );
    cap.rotation.z = Math.PI / 2;
    cap.position.x = x;
    outerShell.add(cap);
  }

  // Terminal box on top
  const termBox = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.42, 0.55), housingMat);
  termBox.position.set(0, 1.04, 0);
  outerShell.add(termBox);

  // Lifting eye bolt
  const eyeBolt = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.035, 10, 20), steelMat);
  eyeBolt.position.set(-0.55, 1.05, 0);
  outerShell.add(eyeBolt);

  group.add(outerShell);

  // Internal Stator Core & Copper Rewinding Coils (always centered at y=1.15)
  const statorGroup = new THREE.Group();
  statorGroup.position.y = 1.15;

  const statorIron = new THREE.Mesh(
    new THREE.CylinderGeometry(0.75, 0.75, 1.25, 28, 1, true),
    ironMat
  );
  statorIron.rotation.z = Math.PI / 2;
  statorGroup.add(statorIron);

  // Copper end-windings (front & rear coils)
  for (const x of [-0.66, 0.66]) {
    const endCoil = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.13, 14, 32), copperMat);
    endCoil.rotation.y = Math.PI / 2;
    endCoil.position.x = x;
    statorGroup.add(endCoil);
  }

  // Individual copper slot bars around circumference
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.48, 8), copperMat);
    bar.rotation.z = Math.PI / 2;
    bar.position.set(0, Math.cos(a) * 0.58, Math.sin(a) * 0.58);
    statorGroup.add(bar);
  }

  group.add(statorGroup);

  // Spinning Rotor + Shaft
  const rotorGroup = new THREE.Group();
  rotorGroup.position.y = 1.15;

  const rotorCore = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.2, 24), steelMat);
  rotorCore.rotation.z = Math.PI / 2;
  rotorGroup.add(rotorCore);

  // Rotor cooling bars
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const rib = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.05, 0.05), ironMat);
    rib.position.set(0, Math.cos(a) * 0.42, Math.sin(a) * 0.42);
    rotorGroup.add(rib);
  }

  // Output shaft + keyway
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 3.1, 20), steelMat);
  shaft.rotation.z = Math.PI / 2;
  shaft.position.x = 0.25;
  rotorGroup.add(shaft);

  // Rear cooling fan blades
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.42, 0.12), steelMat);
    blade.position.set(-0.92, Math.cos(a) * 0.26, Math.sin(a) * 0.26);
    blade.rotation.x = -a + 0.35;
    rotorGroup.add(blade);
  }

  group.add(rotorGroup);

  return { group, rotorGroup, outerShell, copperMat, housingMat };
}

// ============================================================================
// MODEL 3: PANEL DISTRIBUSI 380 V (SIMULASI TERMOVISI)
// ============================================================================
export interface ThermalPanelRig {
  group: THREE.Group;
  hotspotMat: THREE.MeshStandardMaterial;
  normalBarMat: THREE.MeshStandardMaterial;
  cabinetMat: THREE.MeshStandardMaterial;
  hotspotHalo: THREE.Mesh;
}

export function buildThermalPanel(): ThermalPanelRig {
  const group = new THREE.Group();

  const cabinetMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    metalness: 0.55,
    roughness: 0.4,
  });
  const backplateMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.4,
    roughness: 0.6,
  });
  const normalBarMat = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    metalness: 0.8,
    roughness: 0.25,
  });
  const hotspotMat = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    emissive: 0x000000,
    emissiveIntensity: 0,
    metalness: 0.7,
    roughness: 0.25,
  });

  // Open-front cabinet box
  const back = new THREE.Mesh(new THREE.BoxGeometry(1.9, 2.3, 0.1), cabinetMat);
  back.position.set(0, 1.15, -0.45);
  group.add(back);

  const left = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.3, 1.0), cabinetMat);
  left.position.set(-0.9, 1.15, 0);
  group.add(left);

  const right = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.3, 1.0), cabinetMat);
  right.position.set(0.9, 1.15, 0);
  group.add(right);

  const top = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.1, 1.0), cabinetMat);
  top.position.set(0, 2.25, 0);
  group.add(top);

  const bottom = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.14, 1.0), cabinetMat);
  bottom.position.set(0, 0.07, 0);
  group.add(bottom);

  // Mounting plate
  const plate = new THREE.Mesh(new THREE.BoxGeometry(1.62, 2.0, 0.05), backplateMat);
  plate.position.set(0, 1.15, -0.36);
  group.add(plate);

  // 3-Phase Vertical Busbars (R, S, T)
  const xs = [-0.42, 0, 0.42];
  xs.forEach((x, idx) => {
    const bar = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 1.65, 0.06),
      idx === 1 ? hotspotMat : normalBarMat
    );
    bar.position.set(x, 1.25, -0.2);
    group.add(bar);

    // Cable lug / breaker terminal block
    const breaker = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.42, 0.26),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5 })
    );
    breaker.position.set(x, 0.65, -0.1);
    group.add(breaker);

    // Lug bolt
    const lug = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065, 0.065, 0.14, 14),
      idx === 1 ? hotspotMat : normalBarMat
    );
    lug.rotation.x = Math.PI / 2;
    lug.position.set(x, 0.94, -0.12);
    group.add(lug);
  });

  // Pulsing thermal halo on Phase S lug (visible in Thermal Mode)
  const hotspotHalo = new THREE.Mesh(
    new THREE.SphereGeometry(0.26, 20, 20),
    new THREE.MeshBasicMaterial({
      color: 0xff5500,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
    })
  );
  hotspotHalo.position.set(0, 0.94, -0.06);
  hotspotHalo.visible = false;
  group.add(hotspotHalo);

  return { group, hotspotMat, normalBarMat, cabinetMat, hotspotHalo };
}

// ============================================================================
// MODEL 4: KARAKTER 3D OPERATOR / RELIABILITY ENGINEER (BERJALAN & TERMOVISI)
// ============================================================================
export interface EngineerCharacterRig {
  group: THREE.Group;
  bodyRoot: THREE.Group;
  headGroup: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  groundRing?: THREE.Mesh;
  headlampMat: THREE.MeshStandardMaterial;
}

export interface EngineerCharacterOptions {
  helmetColor?: number;
  vestColor?: number;
  shirtColor?: number;
  withPlayerRing?: boolean;
  scale?: number;
}

export function buildEngineerCharacter(
  options: EngineerCharacterOptions = {}
): EngineerCharacterRig {
  const {
    helmetColor = 0xf59e0b,
    vestColor = 0xfacc15,
    shirtColor = 0x1e3a5f,
    withPlayerRing = false,
    scale = 1.25,
  } = options;

  const group = new THREE.Group();

  const skinMat = new THREE.MeshStandardMaterial({ color: 0xe6b89c, roughness: 0.65 });
  const shirtMat = new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.6 });
  const vestMat = new THREE.MeshStandardMaterial({ color: vestColor, roughness: 0.45 });
  const stripeMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    emissive: 0x94a3b8,
    emissiveIntensity: 0.35,
    roughness: 0.3,
  });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.75 });
  const bootMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.85 });
  const helmetMat = new THREE.MeshStandardMaterial({
    color: helmetColor,
    roughness: 0.28,
    metalness: 0.15,
  });
  const glassesMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.25,
    roughness: 0.15,
    metalness: 0.8,
  });
  const headlampMat = new THREE.MeshStandardMaterial({
    color: 0xfef9c3,
    emissive: 0xfde047,
    emissiveIntensity: 1.1,
  });

  // Animated body root (for vertical walk bounce & idle breathing)
  const bodyRoot = new THREE.Group();
  bodyRoot.scale.setScalar(scale);
  group.add(bodyRoot);

  // --- LEGS (pivoting at hip y = 0.78) ---
  const makeLeg = (xOffset: number) => {
    const legPivot = new THREE.Group();
    legPivot.position.set(xOffset, 0.78, 0);

    const legMesh = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.64, 0.26), pantsMat);
    legMesh.position.y = -0.32;
    legMesh.castShadow = true;
    legPivot.add(legMesh);

    // Safety boot
    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.18, 0.36), bootMat);
    boot.position.set(0, -0.69, 0.05);
    boot.castShadow = true;
    legPivot.add(boot);

    return legPivot;
  };

  const leftLeg = makeLeg(-0.16);
  const rightLeg = makeLeg(0.16);
  bodyRoot.add(leftLeg);
  bodyRoot.add(rightLeg);

  // --- TORSO + HIGH-VIS SAFETY VEST ---
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.74, 0.36), shirtMat);
  torso.position.y = 1.15;
  torso.castShadow = true;
  bodyRoot.add(torso);

  // Safety vest overlay
  const vest = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.62, 0.4), vestMat);
  vest.position.y = 1.14;
  vest.castShadow = true;
  bodyRoot.add(vest);

  // Reflective horizontal strips
  for (const sy of [0.98, 1.24]) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.06, 0.42), stripeMat);
    strip.position.y = sy;
    bodyRoot.add(strip);
  }

  // Diagnostic tool backpack + radio antenna on back (-Z)
  const backpack = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.48, 0.22),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.6 })
  );
  backpack.position.set(0, 1.16, -0.27);
  backpack.castShadow = true;
  bodyRoot.add(backpack);

  const radioAnt = new THREE.Mesh(
    new THREE.CylinderGeometry(0.018, 0.018, 0.42, 8),
    bootMat
  );
  radioAnt.position.set(0.14, 1.54, -0.3);
  bodyRoot.add(radioAnt);

  // --- ARMS (pivoting at shoulder y = 1.44) ---
  const leftArm = new THREE.Group();
  leftArm.position.set(-0.44, 1.44, 0);
  const lSleeve = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.54, 0.22), shirtMat);
  lSleeve.position.y = -0.24;
  lSleeve.castShadow = true;
  leftArm.add(lSleeve);
  const lHand = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.16), skinMat);
  lHand.position.y = -0.56;
  leftArm.add(lHand);
  bodyRoot.add(leftArm);

  const rightArm = new THREE.Group();
  rightArm.position.set(0.44, 1.44, 0);
  const rSleeve = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.54, 0.22), shirtMat);
  rSleeve.position.y = -0.24;
  rSleeve.castShadow = true;
  rightArm.add(rSleeve);
  const rHand = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.16), skinMat);
  rHand.position.y = -0.56;
  rightArm.add(rHand);

  // Handheld FLIR Thermal Camera / Megger Scanner in right hand
  const scannerBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.2, 0.24),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4 })
  );
  scannerBody.position.set(0, -0.56, 0.18);
  rightArm.add(scannerBody);

  const scannerScreen = new THREE.Mesh(
    new THREE.BoxGeometry(0.13, 0.12, 0.03),
    new THREE.MeshStandardMaterial({
      color: 0xf97316,
      emissive: 0xf97316,
      emissiveIntensity: 0.9,
    })
  );
  scannerScreen.position.set(0, -0.54, 0.06);
  rightArm.add(scannerScreen);
  bodyRoot.add(rightArm);

  // --- HEAD + SAFETY HELMET ---
  const headGroup = new THREE.Group();
  headGroup.position.y = 1.66;

  const head = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.42), skinMat);
  head.position.y = 0.12;
  head.castShadow = true;
  headGroup.add(head);

  // Safety glasses / visor facing +Z
  const glasses = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.11, 0.08), glassesMat);
  glasses.position.set(0, 0.15, 0.2);
  headGroup.add(glasses);

  // Hard Hat Dome + Front Brim
  const helmetDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.29, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.58),
    helmetMat
  );
  helmetDome.position.y = 0.24;
  helmetDome.castShadow = true;
  headGroup.add(helmetDome);

  const helmetBrim = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.045, 0.22), helmetMat);
  helmetBrim.position.set(0, 0.26, 0.22);
  headGroup.add(helmetBrim);

  // Headlamp on front of helmet
  const headlamp = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.08, 0.07), headlampMat);
  headlamp.position.set(0, 0.34, 0.26);
  headGroup.add(headlamp);

  bodyRoot.add(headGroup);

  // Optional player glowing foot ring so user always spots their character
  let groundRing: THREE.Mesh | undefined;
  if (withPlayerRing) {
    groundRing = new THREE.Mesh(
      new THREE.RingGeometry(0.75, 0.98, 32),
      new THREE.MeshBasicMaterial({
        color: 0xf59e0b,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.75,
      })
    );
    groundRing.rotation.x = -Math.PI / 2;
    groundRing.position.y = 0.08;
    group.add(groundRing);
  }

  return {
    group,
    bodyRoot,
    headGroup,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    groundRing,
    headlampMat,
  };
}

export function animateEngineerCharacter(
  rig: EngineerCharacterRig,
  t: number,
  speed: number
) {
  const isMoving = speed > 0.2;
  if (isMoving) {
    const walkFreq = Math.min(13, 6 + speed * 0.85);
    const swing = Math.sin(t * walkFreq);
    const amp = Math.min(0.72, 0.28 + speed * 0.045);

    rig.leftLeg.rotation.x = swing * amp;
    rig.rightLeg.rotation.x = -swing * amp;
    rig.leftArm.rotation.x = -swing * amp * 0.8;
    // Right arm holds the handheld thermal scanner forward while swinging slightly
    rig.rightArm.rotation.x = -0.38 + swing * amp * 0.35;
    rig.bodyRoot.position.y = Math.abs(Math.sin(t * walkFreq)) * 0.14;
    rig.headGroup.rotation.y = Math.sin(t * walkFreq * 0.5) * 0.08;
  } else {
    // Relaxed idle breathing & subtle inspection look-around
    rig.leftLeg.rotation.x *= 0.82;
    rig.rightLeg.rotation.x *= 0.82;
    rig.leftArm.rotation.x = Math.sin(t * 1.8) * 0.05;
    rig.rightArm.rotation.x = -0.45 + Math.sin(t * 2.1) * 0.06;
    rig.bodyRoot.position.y = Math.sin(t * 2.4) * 0.03;
    rig.headGroup.rotation.y = Math.sin(t * 0.9) * 0.24;
  }

  if (rig.groundRing) {
    const s = 1 + Math.sin(t * 4) * 0.06;
    rig.groundRing.scale.setScalar(s);
  }
}

