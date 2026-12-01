import * as THREE from 'three';
import {
  createClinicalMaterials,
  createStethoscope,
  createScalpel,
  createGlassAmpoule,
  createPulseOximeter,
  createPenlight,
  createEncasementPod,
} from './MedicalInstruments';
import { createMedicalParticleSystem } from './MedicalParticles';
import { createFluidWaveLayer } from './FluidWaveShader';

export interface VisualizerControls {
  updateMouse: (x: number, y: number) => void;
  setCinematicProgress: (progress: number) => void;
  setCareProgress: (progress: number) => void;
  setServicesProgress: (progress: number, active: boolean) => void;
  setFacilityProgress: (progress: number) => void;
  setScrollState?: (progress: number, velocity: number) => void;
  setVisible: (visible: boolean) => void;
  destroy: () => void;
}

const HEARTBEAT_BPM = 72;
const HEARTBEAT_INTERVAL = 60 / HEARTBEAT_BPM;

function createHeartGeometry(): THREE.BufferGeometry {
  const geometry = new THREE.SphereGeometry(1, 96, 64);
  const positions = geometry.getAttribute('position');
  const widthProfile = [
    [0, 0.18],
    [0.1, 0.48],
    [0.22, 0.72],
    [0.38, 0.9],
    [0.53, 1],
    [0.68, 0.96],
    [0.82, 0.78],
    [0.94, 0.5],
    [1, 0.24],
  ] as const;

  for (let index = 0; index < positions.count; index += 1) {
    const x = positions.getX(index);
    const y = positions.getY(index);
    const z = positions.getZ(index);
    const t = (y + 1) / 2;
    const profileIndex = widthProfile.findIndex(([height]) => height >= t);
    const upper = widthProfile[Math.max(1, profileIndex)];
    const lower = widthProfile[Math.max(0, profileIndex - 1)];
    const progress = THREE.MathUtils.clamp((t - lower[0]) / (upper[0] - lower[0]), 0, 1);
    const width = THREE.MathUtils.lerp(lower[1], upper[1], progress);

    positions.setXYZ(
      index,
      x * width * 1.12 + (1 - t) * 0.18,
      y * 1.34 - 0.12,
      z * 0.64,
    );
  }

  positions.needsUpdate = true;
  geometry.computeVertexNormals();
  return geometry;
}

function createVessel(points: THREE.Vector3[], radius: number, material: THREE.Material): THREE.Mesh {
  const curve = new THREE.CatmullRomCurve3(points);
  return new THREE.Mesh(new THREE.TubeGeometry(curve, 32, radius, 8, false), material);
}

export function initCardiacVisualizer(canvas: HTMLCanvasElement): VisualizerControls {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 12);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: window.innerWidth >= 768,
    powerPreference: 'high-performance',
  });

  const getPixelRatio = () => Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.25 : 1.75);
  renderer.setPixelRatio(getPixelRatio());
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.autoClear = false;

  const fluidWave = createFluidWaveLayer(window.innerWidth, window.innerHeight);

  // ==========================================
  // 1. CINEMATIC LIGHTING RIG (IGLOO.INC STYLE)
  // ==========================================
  // Hemisphere ambient for rich medical shadows
  const hemiLight = new THREE.HemisphereLight(0xf2fbff, 0x122428, 2.2);
  scene.add(hemiLight);

  // Key directional light: crisp, hospital cleanroom overhead spotlight
  const keyLight = new THREE.DirectionalLight(0xffffff, 3.6);
  keyLight.position.set(-5, 6, 8);
  scene.add(keyLight);

  // Signature Igloo cyan rim light: carves out silhouettes from behind
  const rimLight = new THREE.DirectionalLight(0x38bdf8, 3.8);
  rimLight.position.set(5, 2, -6);
  scene.add(rimLight);

  // Soft clinical teal fill light
  const fillLight = new THREE.DirectionalLight(0x2dd4bf, 1.8);
  fillLight.position.set(-4, -3, 5);
  scene.add(fillLight);

  // Specular glint point light
  const pointLight = new THREE.PointLight(0xe0f2fe, 1.6, 20);
  pointLight.position.set(2, 4, 4);
  scene.add(pointLight);

  // ==========================================
  // 2. CLINICAL MATERIALS & ASSET ENGINE
  // ==========================================
  const materials = createClinicalMaterials();

  // Root container for 3D elements
  const stageRoot = new THREE.Group();
  stageRoot.name = 'CinematicStageRoot';
  scene.add(stageRoot);

  // --- Doctor's Instrument 1: Acoustic Stethoscope ---
  const stethoscope = createStethoscope(materials);
  stageRoot.add(stethoscope);

  // --- Doctor's Instrument 2: Surgical Scalpel ---
  const scalpel = createScalpel(materials);
  stageRoot.add(scalpel);

  // --- Doctor's Instrument 3 & Encasement: Glass Ampoule inside Igloo Pod ---
  const podContainer = new THREE.Group();
  podContainer.name = 'SpecialtyPodContainer';
  const encasementPod = createEncasementPod(materials);
  const glassAmpoule = createGlassAmpoule(materials);
  podContainer.add(encasementPod);
  podContainer.add(glassAmpoule);
  stageRoot.add(podContainer);

  // --- Doctor's Instrument 4: Biometric Pulse-Oximeter ---
  const pulseOximeter = createPulseOximeter(materials);
  stageRoot.add(pulseOximeter);

  // --- Doctor's Instrument 5: Diagnostic Penlight ---
  const penlight = createPenlight(materials);
  stageRoot.add(penlight);

  // --- Anatomical Heart Model ---
  const heart = new THREE.Group();
  heart.name = 'AnatomicalHeart';
  heart.position.set(0, 0.15, 0);
  heart.rotation.set(0.06, -0.15, -0.08);
  stageRoot.add(heart);

  const heartGeometry = createHeartGeometry();
  const myocardium = new THREE.MeshStandardMaterial({
    color: 0x3d9c98,
    roughness: 0.65,
    metalness: 0.05,
    envMapIntensity: 1.2,
  });
  const heartBody = new THREE.Mesh(heartGeometry, myocardium);
  heart.add(heartBody);

  const vesselMaterial = new THREE.MeshStandardMaterial({
    color: 0x6ac5bf,
    roughness: 0.48,
    metalness: 0.04,
  });
  const pulmonaryMaterial = new THREE.MeshStandardMaterial({
    color: 0x277d80,
    roughness: 0.52,
    metalness: 0.06,
  });

  const chamberGeometry = new THREE.SphereGeometry(1, 40, 28);
  const leftAtrium = new THREE.Mesh(chamberGeometry, pulmonaryMaterial);
  leftAtrium.position.set(-0.48, 0.67, 0.04);
  leftAtrium.scale.set(0.52, 0.55, 0.42);
  heart.add(leftAtrium);

  const rightAtrium = new THREE.Mesh(chamberGeometry, myocardium);
  rightAtrium.position.set(0.43, 0.64, 0.06);
  rightAtrium.scale.set(0.5, 0.58, 0.43);
  heart.add(rightAtrium);

  heart.add(createVessel([
    new THREE.Vector3(-0.66, 0.86, 0),
    new THREE.Vector3(-0.68, 1.26, 0),
    new THREE.Vector3(-0.64, 1.72, 0),
    new THREE.Vector3(-0.58, 1.92, 0),
  ], 0.17, pulmonaryMaterial));

  heart.add(createVessel([
    new THREE.Vector3(0.04, 0.75, 0.02),
    new THREE.Vector3(0.12, 1.1, 0.02),
    new THREE.Vector3(0.34, 1.38, 0.02),
    new THREE.Vector3(0.64, 1.45, 0.02),
    new THREE.Vector3(0.82, 1.28, 0.02),
    new THREE.Vector3(0.8, 0.94, 0.02),
  ], 0.19, vesselMaterial));

  heart.add(createVessel([
    new THREE.Vector3(-0.2, 0.77, 0.04),
    new THREE.Vector3(0.02, 1.08, 0.04),
    new THREE.Vector3(0.32, 1.14, 0.04),
    new THREE.Vector3(0.65, 1.04, 0.04),
    new THREE.Vector3(1.02, 0.91, 0.04),
  ], 0.13, pulmonaryMaterial));

  for (const [x, height] of [[0.3, 1.83], [0.54, 1.87], [0.77, 1.78]]) {
    heart.add(createVessel([
      new THREE.Vector3(x, 1.38, 0.02),
      new THREE.Vector3(x - 0.04, height, 0.02),
    ], 0.055, vesselMaterial));
  }

  heart.add(createVessel([
    new THREE.Vector3(-0.46, -1.12, 0),
    new THREE.Vector3(-0.44, -1.43, 0),
    new THREE.Vector3(-0.42, -1.72, 0),
  ], 0.15, pulmonaryMaterial));

  const grooveMaterial = new THREE.MeshStandardMaterial({
    color: 0x1d5d62,
    roughness: 0.68,
    transparent: true,
    opacity: 0.72,
  });

  const coronaryBranches = [
    [
      [-0.12, 0.54, 0.54], [-0.34, 0.31, 0.62], [-0.48, 0.03, 0.66],
      [-0.44, -0.35, 0.62], [-0.28, -0.75, 0.5], [0.02, -1.12, 0.32],
    ],
    [
      [-0.35, 0.3, 0.63], [-0.7, 0.23, 0.5], [-0.88, 0.02, 0.38],
    ],
    [
      [-0.46, -0.02, 0.65], [-0.68, -0.28, 0.54], [-0.72, -0.56, 0.43],
    ],
    [
      [-0.12, 0.54, 0.56], [0.16, 0.37, 0.62], [0.38, 0.12, 0.62],
      [0.46, -0.24, 0.56], [0.37, -0.62, 0.44], [0.2, -1.03, 0.3],
    ],
    [
      [0.36, 0.12, 0.62], [0.68, 0.18, 0.5], [0.82, 0.03, 0.36],
    ],
    [
      [0.45, -0.22, 0.57], [0.7, -0.39, 0.44], [0.75, -0.62, 0.34],
    ],
  ];

  coronaryBranches.forEach((branch, index) => {
    heart.add(createVessel(
      branch.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
      index === 0 || index === 3 ? 0.025 : 0.016,
      grooveMaterial,
    ));
  });

  // Track all heart materials for fading
  const heartMaterials: Array<{
    material: THREE.Material;
    opacity: number;
    transparent: boolean;
    depthWrite: boolean;
  }> = [];

  heart.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return;
    const mats = Array.isArray(object.material) ? object.material : [object.material];
    mats.forEach((mat) => {
      heartMaterials.push({
        material: mat,
        opacity: mat.opacity,
        transparent: mat.transparent,
        depthWrite: mat.depthWrite,
      });
    });
  });

  // --- Particles: Ambient Dust & Interactive Bio-Swarm ---
  const particles = createMedicalParticleSystem();
  scene.add(particles.group);

  // ==========================================
  // 3. RESPONSIVE RESIZE
  // ==========================================
  const resize = () => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(getPixelRatio());
    renderer.setSize(width, height);
    fluidWave.resize(width, height);
  };
  window.addEventListener('resize', resize, { passive: true });

  // ==========================================
  // 4. ANIMATION & CAMERA LOOP
  // ==========================================
  let visible = true;
  let animationFrame = 0;
  let lastFrameTime: number | null = null;
  let elapsedTime = 0;
  let heartbeatPhase = 0;
  let targetMouseX = 0;
  let targetMouseY = 0;
  let mouseX = 0;
  let mouseY = 0;

  // Scroll timeline states
  let cinematicProgress = 0; // Hero
  let careProgress = 0;      // Doctor & Nursing
  let servicesProgress = 0;  // Specialties
  let servicesActive = false;
  let facilityProgress = 0;  // Tour & ICU
  let scrollProgress = 0;    // Overall Page
  let scrollVelocity = 0;

  const render = (time: number) => {
    if (!visible) return;
    animationFrame = requestAnimationFrame(render);

    const delta = lastFrameTime === null ? 0 : Math.min((time - lastFrameTime) / 1000, 0.05);
    lastFrameTime = time;
    elapsedTime += delta;
    heartbeatPhase += delta;

    if (heartbeatPhase >= HEARTBEAT_INTERVAL) {
      heartbeatPhase %= HEARTBEAT_INTERVAL;
      window.dispatchEvent(new Event('bhagat:heartbeat'));
    }

    // Heartbeat expansion curve
    const phase = heartbeatPhase / HEARTBEAT_INTERVAL;
    const firstBeat = phase < 0.16 ? Math.sin((phase / 0.16) * Math.PI) * 0.045 : 0;
    const secondBeat = phase > 0.22 && phase < 0.34
      ? Math.sin(((phase - 0.22) / 0.12) * Math.PI) * 0.022
      : 0;
    const scale = 1 + firstBeat + secondBeat;
    const displayScale = scale * 1.32;

    // Mouse lerp (silky inertia)
    mouseX += (targetMouseX - mouseX) * 0.045;
    mouseY += (targetMouseY - mouseY) * 0.045;

    // Compute layout scaling according to viewport
    const horizontalScale = THREE.MathUtils.clamp(camera.aspect / 1.6, 0.28, 1.2);
    const isMobile = window.innerWidth < 768;

    // Timeline phases
    const heroTurnProgress = Math.min(1, cinematicProgress / 0.42);
    const heroExitProgress = Math.max(0, Math.min(1, (cinematicProgress - 0.68) / 0.32));
    const doctorProgress = Math.min(1, careProgress * 2);
    const nursingProgress = Math.max(0, Math.min(1, (careProgress - 0.5) * 2));

    // Zero-g floating breathing
    const zeroGBob = Math.sin(elapsedTime * 0.8) * 0.08;
    const zeroGDrift = Math.cos(elapsedTime * 0.6) * 0.05;

    // ----------------------------------------------------
    // SCENE 1: HERO (Heart + Acoustic Stethoscope in Zero-G)
    // ----------------------------------------------------
    const heroHeartX = heroExitProgress * 3.1 * horizontalScale;
    const doctorHeartX = (3.2 + doctorProgress * 0.35) * horizontalScale;
    const careHeartX = careProgress > 0
      ? THREE.MathUtils.lerp(doctorHeartX, -2.6 * horizontalScale, nursingProgress)
      : heroHeartX;

    // Stethoscope positioning (Floats gracefully in front of heart in hero, then tucks aside)
    const stethHeroX = (heroHeartX + 0.35) + mouseX * 0.25;
    const stethHeroY = 0.1 + zeroGBob + mouseY * 0.2;
    const stethHeroZ = 1.4 + zeroGDrift;

    stethoscope.position.set(
      careProgress > 0 ? careHeartX + 0.4 : stethHeroX,
      stethHeroY,
      stethHeroZ
    );
    stethoscope.rotation.set(
      0.15 + mouseY * 0.2 + Math.sin(elapsedTime * 0.5) * 0.06,
      -0.25 + heroTurnProgress * 0.8 + mouseX * 0.3,
      -0.08 + Math.cos(elapsedTime * 0.4) * 0.04
    );

    // Stethoscope scale adjusts with hero/care progression
    const stethScale = (1.0 - careProgress * 0.65) * (isMobile ? 0.65 : 0.88);
    stethoscope.scale.setScalar(Math.max(0.001, stethScale));

    // ----------------------------------------------------
    // SCENE 2: CARE / DOCTOR (Surgical Scalpel & Penlight)
    // ----------------------------------------------------
    // Scalpel slides in from right with dramatic rim-light glint
    const scalpelActive = careProgress > 0.05 && facilityProgress === 0 && !servicesActive;
    const scalpelTargetX = (1.8 + mouseX * 0.3) * horizontalScale;
    const scalpelTargetY = 0.2 + zeroGBob;
    const scalpelEnter = scalpelActive ? Math.min(1, Math.max(0, (careProgress - 0.05) * 3.0)) : 0;

    scalpel.position.set(
      THREE.MathUtils.lerp(8.0, scalpelTargetX, scalpelEnter),
      scalpelTargetY,
      2.0
    );
    scalpel.rotation.set(
      0.35 + mouseY * 0.25,
      -0.6 + careProgress * 0.5 + mouseX * 0.35,
      0.25 + Math.sin(elapsedTime * 0.7) * 0.05
    );
    const scalpelScale = scalpelEnter * (isMobile ? 0.7 : 1.05);
    scalpel.scale.setScalar(Math.max(0.001, scalpelScale));

    // Penlight hovers diagonally above, casting soft volumetric cone
    const penlightTargetX = (-2.2 + mouseX * 0.2) * horizontalScale;
    penlight.position.set(
      THREE.MathUtils.lerp(-9.0, penlightTargetX, scalpelEnter),
      1.6 + zeroGBob,
      1.2
    );
    penlight.rotation.set(
      -0.5 + mouseY * 0.15,
      0.4 + mouseX * 0.2,
      -0.35 + Math.cos(elapsedTime * 0.5) * 0.05
    );
    penlight.scale.setScalar(Math.max(0.001, scalpelScale * 0.95));

    // ----------------------------------------------------
    // SCENE 3: SPECIALTIES (Igloo Refractive Glass Encasement Pod)
    // ----------------------------------------------------
    if (servicesActive) {
      const podOrbit = servicesProgress * Math.PI * 2;
      podContainer.position.set(
        (0.8 + Math.sin(podOrbit) * 0.3) * horizontalScale,
        0.1 + Math.cos(podOrbit) * 0.15,
        1.2
      );
      podContainer.rotation.set(
        0.15 + mouseY * 0.12 + Math.sin(elapsedTime * 0.6) * 0.04,
        servicesProgress * Math.PI + mouseX * 0.35 + elapsedTime * 0.25,
        Math.sin(elapsedTime * 0.4) * 0.08
      );
      podContainer.scale.setScalar(isMobile ? 0.62 : 0.92);

      // Glass ampoule floating gracefully inside the pod
      glassAmpoule.position.set(0, Math.sin(elapsedTime * 1.2) * 0.12, 0);
      glassAmpoule.rotation.y = elapsedTime * 0.5;
    } else {
      // Hide offscreen when not active
      podContainer.position.set(15, 0, 0);
      podContainer.scale.setScalar(0.001);
    }

    // ----------------------------------------------------
    // SCENE 4: FACILITY / ICU (Biometric Pulse-Oximeter)
    // ----------------------------------------------------
    if (facilityProgress > 0) {
      const oximeterEnter = Math.min(1, facilityProgress * 2.2);
      pulseOximeter.position.set(
        THREE.MathUtils.lerp(-7.0, (-1.2 + mouseX * 0.25) * horizontalScale, oximeterEnter),
        0.2 + zeroGBob,
        1.8
      );
      pulseOximeter.rotation.set(
        0.25 + mouseY * 0.2,
        0.45 + mouseX * 0.3 + Math.sin(elapsedTime * 0.5) * 0.05,
        -0.12 + Math.cos(elapsedTime * 0.4) * 0.04
      );
      pulseOximeter.scale.setScalar(oximeterEnter * (isMobile ? 0.72 : 1.1));
    } else {
      pulseOximeter.position.set(-15, 0, 0);
      pulseOximeter.scale.setScalar(0.001);
    }

    // ----------------------------------------------------
    // HEART BEHAVIOR ACROSS TIMELINE
    // ----------------------------------------------------
    heartMaterials.forEach(({ material, opacity, transparent, depthWrite }) => {
      const faded = facilityProgress > 0 || servicesActive;
      const nextTransparent = faded || transparent;
      if (material.transparent !== nextTransparent) {
        material.transparent = nextTransparent;
        material.needsUpdate = true;
      }
      material.opacity = opacity * (1 - facilityProgress * 0.85);
      material.depthWrite = faded ? false : depthWrite;
    });

    if (facilityProgress > 0) {
      heart.position.x = -2.35 * horizontalScale;
      heart.position.y = 0.15;
      heart.rotation.y = 0.05;
      heart.rotation.z = 0;
      heart.scale.set(displayScale * 0.65, displayScale * 0.65, displayScale * 0.65);
      camera.position.set(0, 0, 12);
    } else if (servicesActive) {
      const orbitPhase = servicesProgress * Math.PI * 2;
      heart.position.x = (-2.35 + Math.sin(orbitPhase) * 0.22) * horizontalScale;
      heart.position.y = 0.15 + Math.cos(orbitPhase) * 0.05;
      heart.rotation.y = 0.05 + servicesProgress * 0.15 + mouseX * 0.08;
      heart.rotation.x = 0.06 + mouseY * 0.055 + Math.sin(elapsedTime * 0.45) * 0.012;
      heart.rotation.z = -0.07 + servicesProgress * 0.14;
      heart.scale.set(displayScale * 0.72, displayScale * 0.72, displayScale * 0.72);
      camera.position.set(Math.sin(orbitPhase) * 0.22, Math.cos(orbitPhase) * 0.1, 12);
    } else {
      heart.position.x = careProgress > 0 ? careHeartX : heroHeartX;
      heart.position.y = 0.15 + zeroGBob;
      heart.rotation.y = -0.15 + (careProgress > 0 ? THREE.MathUtils.lerp(0.7, 0.2, nursingProgress) : heroTurnProgress * 1.05) + mouseX * 0.08;
      heart.rotation.x = 0.06 + mouseY * 0.055 + Math.sin(elapsedTime * 0.45) * 0.012;
      heart.rotation.z = careProgress > 0 ? -nursingProgress * 0.08 : 0;
      const heartCareScale = careProgress > 0 ? THREE.MathUtils.lerp(0.66, 0.75, nursingProgress) : 1;
      heart.scale.set(displayScale * heartCareScale, displayScale * heartCareScale, displayScale * heartCareScale);

      camera.position.set(
        0,
        0,
        careProgress > 0
          ? THREE.MathUtils.lerp(9.8, 12, doctorProgress)
          : 12 - heroTurnProgress * 2.2,
      );
    }

    camera.lookAt(0, 0, 0);

    // ----------------------------------------------------
    // SCENE 5: PARTICLES (Ambient Dust & Igloo Swarm Footer)
    // ----------------------------------------------------
    particles.update(
      delta,
      elapsedTime,
      mouseX,
      mouseY,
      scrollVelocity,
      scrollProgress
    );

    renderer.clear();
    fluidWave.update(elapsedTime, mouseX, mouseY);
    renderer.render(fluidWave.scene, fluidWave.camera);
    renderer.clearDepth();
    renderer.render(scene, camera);
  };

  const setVisible = (nextVisible: boolean) => {
    if (visible === nextVisible) return;
    visible = nextVisible;

    if (visible) {
      lastFrameTime = null;
      animationFrame = requestAnimationFrame(render);
    } else {
      cancelAnimationFrame(animationFrame);
      lastFrameTime = null;
    }
  };

  animationFrame = requestAnimationFrame(render);

  return {
    updateMouse: (x, y) => {
      targetMouseX = x;
      targetMouseY = y;
    },
    setCinematicProgress: (progress) => {
      cinematicProgress = Math.min(1, Math.max(0, progress));
    },
    setCareProgress: (progress) => {
      careProgress = Math.min(1, Math.max(0, progress));
    },
    setServicesProgress: (progress, active) => {
      servicesProgress = Math.min(1, Math.max(0, progress));
      servicesActive = active;
    },
    setFacilityProgress: (progress) => {
      facilityProgress = Math.min(1, Math.max(0, progress));
    },
    setScrollState: (progress, velocity) => {
      scrollProgress = progress;
      scrollVelocity = velocity;
    },
    setVisible,
    destroy: () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', resize);

      particles.destroy();
      fluidWave.dispose();

      stageRoot.traverse((object) => {
        if (!(object instanceof THREE.Mesh) && !(object instanceof THREE.LineSegments)) return;
        object.geometry.dispose();
        const mats = Array.isArray(object.material) ? object.material : [object.material];
        mats.forEach((mat) => mat.dispose());
      });

      renderer.renderLists.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
