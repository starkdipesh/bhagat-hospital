import * as THREE from 'three';

/**
 * High-end cinematic PBR materials for Doctor's Daily Instruments
 * Inspired by igloo.inc's optical clarity, metallic reflections, and sterile atmosphere.
 */
export interface ClinicalMaterials {
  titanium: THREE.MeshStandardMaterial;
  surgicalSteel: THREE.MeshStandardMaterial;
  siliconeTubing: THREE.MeshStandardMaterial;
  borosilicateGlass: THREE.MeshPhysicalMaterial;
  medicineLiquid: THREE.MeshPhysicalMaterial;
  acrylicPlastic: THREE.MeshPhysicalMaterial;
  emissiveCyan: THREE.MeshBasicMaterial;
  emissiveRed: THREE.MeshBasicMaterial;
  glassEncasement: THREE.MeshPhysicalMaterial;
  measurementMark: THREE.MeshBasicMaterial;
}

export function createClinicalMaterials(): ClinicalMaterials {
  // Surgical Grade Brushed Titanium (Acoustic Stethoscope Chestpiece & Binaural)
  const titanium = new THREE.MeshStandardMaterial({
    color: 0x98a8ab,
    metalness: 0.92,
    roughness: 0.22,
    envMapIntensity: 1.8,
  });

  // Mirror-Polished Surgical Steel (Scalpel Blade, Needle Tips)
  const surgicalSteel = new THREE.MeshStandardMaterial({
    color: 0xe2e8eb,
    metalness: 0.98,
    roughness: 0.08,
    envMapIntensity: 2.4,
  });

  // Clinical Matte Medical Silicone (Stethoscope Tubing, Oximeter Pads)
  const siliconeTubing = new THREE.MeshStandardMaterial({
    color: 0x182c30,
    metalness: 0.05,
    roughness: 0.55,
  });

  // Pure Borosilicate Medical Glass (Ampoules, Vials, Syringes)
  const borosilicateGlass = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transmission: 0.94,
    opacity: 1.0,
    transparent: true,
    roughness: 0.06,
    ior: 1.52,
    thickness: 1.2,
    specularIntensity: 1.0,
    specularColor: new THREE.Color(0xdffffb),
  });

  // Translucent Sterile Medicine Fluid (Inside Ampoule / Vial)
  const medicineLiquid = new THREE.MeshPhysicalMaterial({
    color: 0x22c2b6,
    transmission: 0.72,
    opacity: 0.9,
    transparent: true,
    roughness: 0.12,
    ior: 1.33,
    thickness: 0.8,
  });

  // Medical-Grade Acrylic / Polycarbonate (Penlight, Syringe Barrel)
  const acrylicPlastic = new THREE.MeshPhysicalMaterial({
    color: 0xebf8fa,
    transmission: 0.88,
    opacity: 0.95,
    transparent: true,
    roughness: 0.15,
    ior: 1.49,
    thickness: 0.9,
  });

  // Glowing Emissive Accents (OLED displays, Pulse sensors, Laser guides)
  const emissiveCyan = new THREE.MeshBasicMaterial({
    color: 0x4ef5e4,
  });

  const emissiveRed = new THREE.MeshBasicMaterial({
    color: 0xff3b56,
  });

  // The Igloo-style Refractive Encasement Pod Material
  const glassEncasement = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transmission: 0.96,
    opacity: 0.85,
    transparent: true,
    roughness: 0.04,
    ior: 1.54,
    thickness: 2.2,
    specularIntensity: 1.3,
    specularColor: new THREE.Color(0xafeeee),
  });

  const measurementMark = new THREE.MeshBasicMaterial({
    color: 0x61a0a8,
    transparent: true,
    opacity: 0.8,
  });

  return {
    titanium,
    surgicalSteel,
    siliconeTubing,
    borosilicateGlass,
    medicineLiquid,
    acrylicPlastic,
    emissiveCyan,
    emissiveRed,
    glassEncasement,
    measurementMark,
  };
}

/**
 * 1. ACOUSTIC STETHOSCOPE
 * Features: Dual-sided chest piece (bell & diaphragm), stem, flexible acoustic tubing,
 * binaural tubes with tension spring, and silicone ear tips.
 */
export function createStethoscope(materials: ClinicalMaterials): THREE.Group {
  const group = new THREE.Group();
  group.name = 'Stethoscope';

  // Chestpiece: Diaphragm head (large disk)
  const diaphragmGeom = new THREE.CylinderGeometry(0.72, 0.72, 0.14, 48);
  const diaphragmMesh = new THREE.Mesh(diaphragmGeom, materials.titanium);
  diaphragmMesh.rotation.x = Math.PI / 2;
  group.add(diaphragmMesh);

  // Diaphragm rim ring (outer chill ring)
  const rimGeom = new THREE.TorusGeometry(0.72, 0.05, 16, 48);
  const rimMesh = new THREE.Mesh(rimGeom, materials.siliconeTubing);
  group.add(rimMesh);

  // Diaphragm membrane (inner acoustic surface)
  const membraneGeom = new THREE.CircleGeometry(0.66, 36);
  const membraneMesh = new THREE.Mesh(membraneGeom, materials.acrylicPlastic);
  membraneMesh.position.z = 0.075;
  group.add(membraneMesh);

  // Concentric acoustic rings on membrane
  for (let r = 0.22; r <= 0.55; r += 0.16) {
    const ringGeom = new THREE.RingGeometry(r, r + 0.015, 36);
    const ringMesh = new THREE.Mesh(ringGeom, materials.emissiveCyan);
    ringMesh.position.z = 0.078;
    group.add(ringMesh);
  }

  // Bell head (smaller opposing disk on rear)
  const bellGeom = new THREE.CylinderGeometry(0.48, 0.54, 0.22, 36);
  const bellMesh = new THREE.Mesh(bellGeom, materials.titanium);
  bellMesh.rotation.x = Math.PI / 2;
  bellMesh.position.z = -0.16;
  group.add(bellMesh);

  // Chestpiece stem connector
  const stemGeom = new THREE.CylinderGeometry(0.12, 0.12, 0.5, 24);
  const stemMesh = new THREE.Mesh(stemGeom, materials.titanium);
  stemMesh.position.set(0, -0.75, -0.08);
  group.add(stemMesh);

  // Flexible acoustic tubing: CatmullRom spline gracefully draping in 3D
  const tubeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.98, -0.08),
    new THREE.Vector3(0.3, -1.5, 0.15),
    new THREE.Vector3(0.8, -2.1, 0.35),
    new THREE.Vector3(0.4, -2.8, 0.1),
    new THREE.Vector3(-0.4, -3.2, -0.1),
    new THREE.Vector3(-0.9, -2.7, 0.2),
    new THREE.Vector3(-0.7, -1.8, 0.4),
    new THREE.Vector3(-0.35, -1.1, 0.2),
    new THREE.Vector3(0, -0.5, 0.1),
    new THREE.Vector3(0, 0.3, 0.0),
  ]);
  const tubeGeom = new THREE.TubeGeometry(tubeCurve, 64, 0.09, 16, false);
  const tubeMesh = new THREE.Mesh(tubeGeom, materials.siliconeTubing);
  group.add(tubeMesh);

  // Y-Yoke Connector
  const yokeGeom = new THREE.CylinderGeometry(0.12, 0.14, 0.28, 20);
  const yokeMesh = new THREE.Mesh(yokeGeom, materials.titanium);
  yokeMesh.position.set(0, 0.3, 0.0);
  group.add(yokeMesh);

  // Binaural metal tubes (left & right branches)
  const leftEarCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.4, 0),
    new THREE.Vector3(-0.5, 0.9, 0.1),
    new THREE.Vector3(-0.85, 1.6, 0.15),
    new THREE.Vector3(-0.6, 2.3, 0.05),
    new THREE.Vector3(-0.35, 2.5, -0.1),
  ]);
  const leftEarTube = new THREE.Mesh(
    new THREE.TubeGeometry(leftEarCurve, 32, 0.055, 16, false),
    materials.titanium
  );
  group.add(leftEarTube);

  const rightEarCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.4, 0),
    new THREE.Vector3(0.5, 0.9, 0.1),
    new THREE.Vector3(0.85, 1.6, 0.15),
    new THREE.Vector3(0.6, 2.3, 0.05),
    new THREE.Vector3(0.35, 2.5, -0.1),
  ]);
  const rightEarTube = new THREE.Mesh(
    new THREE.TubeGeometry(rightEarCurve, 32, 0.055, 16, false),
    materials.titanium
  );
  group.add(rightEarTube);

  // Binaural tension leaf spring
  const springCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.6, 1.2, 0.12),
    new THREE.Vector3(0, 1.05, 0.08),
    new THREE.Vector3(0.6, 1.2, 0.12),
  ]);
  const springMesh = new THREE.Mesh(
    new THREE.TubeGeometry(springCurve, 20, 0.025, 10, false),
    materials.surgicalSteel
  );
  group.add(springMesh);

  // Ear Tips (Soft silicone buds)
  const earTipGeom = new THREE.CapsuleGeometry(0.08, 0.16, 12, 16);
  const leftEarTip = new THREE.Mesh(earTipGeom, materials.siliconeTubing);
  leftEarTip.position.set(-0.35, 2.5, -0.1);
  leftEarTip.rotation.z = 0.4;
  group.add(leftEarTip);

  const rightEarTip = new THREE.Mesh(earTipGeom, materials.siliconeTubing);
  rightEarTip.position.set(0.35, 2.5, -0.1);
  rightEarTip.rotation.z = -0.4;
  group.add(rightEarTip);

  group.scale.setScalar(0.78);
  return group;
}

/**
 * 2. SURGICAL PRECISION SCALPEL
 * Features: Ergonomic #3 handle with knurled diamond grip and laser ruler,
 * mirror-polished #10 surgical steel blade with razor bevel.
 */
export function createScalpel(materials: ClinicalMaterials): THREE.Group {
  const group = new THREE.Group();
  group.name = 'Scalpel';

  // Handle (Flat stainless steel instrument body)
  const handleLength = 4.2;
  const handleWidth = 0.32;
  const handleThickness = 0.09;
  const handleGeom = new THREE.BoxGeometry(handleWidth, handleLength, handleThickness);
  const handleMesh = new THREE.Mesh(handleGeom, materials.surgicalSteel);
  handleMesh.position.y = -1.2;
  group.add(handleMesh);

  // Diamond-textured knurled grip grooves along handle
  for (let i = 0; i < 18; i += 1) {
    const grooveGeom = new THREE.BoxGeometry(handleWidth * 0.85, 0.04, handleThickness * 1.2);
    const grooveMesh = new THREE.Mesh(grooveGeom, materials.titanium);
    grooveMesh.position.set(0, -2.2 + i * 0.12, 0);
    group.add(grooveMesh);
  }

  // Laser-etched millimeter graduation marks
  for (let m = 0; m < 12; m += 1) {
    const markGeom = new THREE.BoxGeometry(0.12, 0.015, handleThickness * 1.15);
    const markMesh = new THREE.Mesh(markGeom, materials.measurementMark);
    markMesh.position.set(0.08, -0.8 + m * 0.15, 0);
    group.add(markMesh);
  }

  // Blade Attachment Stem (tapered neck connecting handle to blade)
  const neckGeom = new THREE.CylinderGeometry(0.08, 0.14, 0.6, 16);
  const neckMesh = new THREE.Mesh(neckGeom, materials.surgicalSteel);
  neckMesh.position.y = 1.05;
  group.add(neckMesh);

  // Scalpel Blade (#10 curved convex surgical blade)
  const bladeShape = new THREE.Shape();
  bladeShape.moveTo(0, 0);
  bladeShape.lineTo(0.02, 1.2);
  bladeShape.bezierCurveTo(0.02, 1.7, 0.22, 1.9, 0.38, 1.55);
  bladeShape.bezierCurveTo(0.48, 1.1, 0.35, 0.5, 0.12, 0.0);
  bladeShape.closePath();

  const bladeExtrudeSettings = {
    depth: 0.018,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: 0.015,
    bevelThickness: 0.01,
  };
  const bladeGeom = new THREE.ExtrudeGeometry(bladeShape, bladeExtrudeSettings);
  bladeGeom.center();
  const bladeMesh = new THREE.Mesh(bladeGeom, materials.surgicalSteel);
  bladeMesh.position.set(0.05, 1.85, 0);
  group.add(bladeMesh);

  // Razor edge specular line
  const edgeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.05, 1.3, 0.012),
    new THREE.Vector3(0.18, 1.8, 0.012),
    new THREE.Vector3(0.38, 2.2, 0.012),
  ]);
  const edgeMesh = new THREE.Mesh(
    new THREE.TubeGeometry(edgeCurve, 16, 0.008, 6, false),
    materials.emissiveCyan
  );
  group.add(edgeMesh);

  group.scale.setScalar(0.72);
  return group;
}

/**
 * 3. BOROSILICATE GLASS AMPOULE & MEDICINE VIAL
 * Features: High-refraction borosilicate glass capsule, hermetic snap neck,
 * liquid medicine core with meniscus, and dosage graduation markings.
 */
export function createGlassAmpoule(materials: ClinicalMaterials): THREE.Group {
  const group = new THREE.Group();
  group.name = 'GlassAmpoule';

  // Outer Glass Body
  const ampoulePoints: THREE.Vector2[] = [
    new THREE.Vector2(0, -1.8),
    new THREE.Vector2(0.55, -1.75),
    new THREE.Vector2(0.68, -1.5),
    new THREE.Vector2(0.68, 0.5),
    new THREE.Vector2(0.55, 0.8),
    new THREE.Vector2(0.24, 0.95), // Constriction / snap ring
    new THREE.Vector2(0.24, 1.1),
    new THREE.Vector2(0.45, 1.35), // Bulbous head
    new THREE.Vector2(0.4, 1.8),
    new THREE.Vector2(0.05, 2.1),  // Sealed melt tip
    new THREE.Vector2(0, 2.12),
  ];
  const ampouleGeom = new THREE.LatheGeometry(ampoulePoints, 48);
  const ampouleMesh = new THREE.Mesh(ampouleGeom, materials.borosilicateGlass);
  group.add(ampouleMesh);

  // Colored Snap-Ring Indication (ceramic break ring)
  const ringGeom = new THREE.TorusGeometry(0.26, 0.03, 12, 32);
  const ringMesh = new THREE.Mesh(ringGeom, materials.emissiveCyan);
  ringMesh.position.y = 1.02;
  ringMesh.rotation.x = Math.PI / 2;
  group.add(ringMesh);

  // Inner Liquid Medicine Core
  const liquidPoints: THREE.Vector2[] = [
    new THREE.Vector2(0, -1.7),
    new THREE.Vector2(0.5, -1.65),
    new THREE.Vector2(0.6, -1.4),
    new THREE.Vector2(0.6, 0.3),
    new THREE.Vector2(0.45, 0.4), // Meniscus curvature
    new THREE.Vector2(0, 0.38),
  ];
  const liquidGeom = new THREE.LatheGeometry(liquidPoints, 36);
  const liquidMesh = new THREE.Mesh(liquidGeom, materials.medicineLiquid);
  group.add(liquidMesh);

  // Dosage measurement lines on glass
  for (let d = 0; d < 6; d += 1) {
    const markGeom = new THREE.TorusGeometry(0.685, 0.008, 6, 24, Math.PI * 0.45);
    const markMesh = new THREE.Mesh(markGeom, materials.measurementMark);
    markMesh.position.y = -1.1 + d * 0.22;
    markMesh.rotation.x = Math.PI / 2;
    markMesh.rotation.z = -Math.PI * 0.22;
    group.add(markMesh);
  }

  // Micro-bubble suspended in liquid
  const bubbleGeom = new THREE.SphereGeometry(0.07, 16, 16);
  const bubbleMesh = new THREE.Mesh(bubbleGeom, materials.acrylicPlastic);
  bubbleMesh.position.set(0.2, -0.3, 0.15);
  group.add(bubbleMesh);

  group.scale.setScalar(0.85);
  return group;
}

/**
 * 4. BIOMETRIC PULSE-OXIMETER & VITALS CAPSULE
 * Features: High-density clinical housing, hinged finger clamp, OLED vitals display
 * with real-time glowing pulse waveform.
 */
export function createPulseOximeter(materials: ClinicalMaterials): THREE.Group {
  const group = new THREE.Group();
  group.name = 'PulseOximeter';

  // Upper housing shell
  const upperShellGeom = new THREE.BoxGeometry(1.2, 0.45, 2.1);
  const upperShellMesh = new THREE.Mesh(upperShellGeom, materials.siliconeTubing);
  upperShellMesh.position.set(0, 0.35, 0);
  group.add(upperShellMesh);

  // Lower clamp shell
  const lowerShellGeom = new THREE.BoxGeometry(1.2, 0.42, 2.0);
  const lowerShellMesh = new THREE.Mesh(lowerShellGeom, materials.siliconeTubing);
  lowerShellMesh.position.set(0, -0.35, -0.05);
  group.add(lowerShellMesh);

  // Internal silicone finger cushion pads
  const cushionGeom = new THREE.BoxGeometry(1.0, 0.16, 1.6);
  const upperCushion = new THREE.Mesh(cushionGeom, materials.titanium);
  upperCushion.position.set(0, 0.12, 0.05);
  group.add(upperCushion);

  const lowerCushion = new THREE.Mesh(cushionGeom, materials.titanium);
  lowerCushion.position.set(0, -0.12, 0.05);
  group.add(lowerCushion);

  // Bezel & OLED Display Glass
  const screenGeom = new THREE.BoxGeometry(0.9, 0.02, 1.4);
  const screenMesh = new THREE.Mesh(screenGeom, materials.acrylicPlastic);
  screenMesh.position.set(0, 0.58, -0.1);
  group.add(screenMesh);

  // Emissive Vitals: Arterial PPG Pulse Waveform Line
  const pulsePoints: THREE.Vector3[] = [];
  const segments = 32;
  for (let s = 0; s <= segments; s += 1) {
    const t = s / segments;
    const z = -0.65 + t * 1.1;
    let y = 0.595;
    // P-Q-R-S-T wave pattern
    if (t > 0.35 && t < 0.42) {
      y += 0.08 * Math.sin(((t - 0.35) / 0.07) * Math.PI); // P wave
    } else if (t >= 0.42 && t < 0.46) {
      y -= 0.05; // Q
    } else if (t >= 0.46 && t < 0.52) {
      y += 0.28; // R peak
    } else if (t >= 0.52 && t < 0.56) {
      y -= 0.08; // S dip
    } else if (t >= 0.58 && t < 0.72) {
      y += 0.11 * Math.sin(((t - 0.58) / 0.14) * Math.PI); // T wave
    }
    pulsePoints.push(new THREE.Vector3(0.12, y, z));
  }
  const pulseCurve = new THREE.CatmullRomCurve3(pulsePoints);
  const pulseMesh = new THREE.Mesh(
    new THREE.TubeGeometry(pulseCurve, 36, 0.016, 8, false),
    materials.emissiveCyan
  );
  group.add(pulseMesh);

  // Emissive Red Photodiode Sensor
  const sensorGeom = new THREE.CylinderGeometry(0.12, 0.12, 0.08, 16);
  const sensorMesh = new THREE.Mesh(sensorGeom, materials.emissiveRed);
  sensorMesh.position.set(0, 0.08, 0.35);
  group.add(sensorMesh);

  // Data Readout Indicator (SpO2 & PR bpm)
  const spo2BarGeom = new THREE.BoxGeometry(0.24, 0.018, 0.06);
  const spo2Bar = new THREE.Mesh(spo2BarGeom, materials.emissiveCyan);
  spo2Bar.position.set(-0.24, 0.595, -0.5);
  group.add(spo2Bar);

  group.scale.setScalar(0.9);
  return group;
}

/**
 * 5. CLINICAL DIAGNOSTIC PENLIGHT
 * Features: Aircraft-machined aluminum body, knurled grip rings, pocket clip,
 * optical glass lens, and a soft volumetric diagnostic light beam cone.
 */
export function createPenlight(materials: ClinicalMaterials): THREE.Group {
  const group = new THREE.Group();
  group.name = 'DiagnosticPenlight';

  // Main Aluminum Barrel
  const barrelGeom = new THREE.CylinderGeometry(0.2, 0.2, 3.8, 32);
  const barrelMesh = new THREE.Mesh(barrelGeom, materials.titanium);
  group.add(barrelMesh);

  // Knurled grip grooves around mid-barrel
  for (let g = 0; g < 8; g += 1) {
    const ringGeom = new THREE.TorusGeometry(0.208, 0.015, 8, 32);
    const ringMesh = new THREE.Mesh(ringGeom, materials.surgicalSteel);
    ringMesh.position.y = -0.4 + g * 0.12;
    ringMesh.rotation.x = Math.PI / 2;
    group.add(ringMesh);
  }

  // Pocket Clip
  const clipCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.22, 1.4, 0),
    new THREE.Vector3(0.34, 1.35, 0),
    new THREE.Vector3(0.34, 0.2, 0),
    new THREE.Vector3(0.25, 0.1, 0),
  ]);
  const clipMesh = new THREE.Mesh(
    new THREE.TubeGeometry(clipCurve, 20, 0.03, 8, false),
    materials.surgicalSteel
  );
  group.add(clipMesh);

  // Bezel head & optical lens
  const bezelGeom = new THREE.CylinderGeometry(0.24, 0.2, 0.35, 32);
  const bezelMesh = new THREE.Mesh(bezelGeom, materials.surgicalSteel);
  bezelMesh.position.y = 2.05;
  group.add(bezelMesh);

  const lensGeom = new THREE.SphereGeometry(0.18, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.5);
  const lensMesh = new THREE.Mesh(lensGeom, materials.borosilicateGlass);
  lensMesh.position.y = 2.18;
  group.add(lensMesh);

  // Volumetric Examination Light Cone
  const beamGeom = new THREE.ConeGeometry(1.6, 6.2, 32, 1, true);
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0x86f7eb,
    transparent: true,
    opacity: 0.18,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const beamMesh = new THREE.Mesh(beamGeom, beamMat);
  beamMesh.position.y = 5.25;
  group.add(beamMesh);

  group.scale.setScalar(0.75);
  return group;
}

/**
 * 6. IGLOO-STYLE REFRACTIVE ENCASEMENT POD
 * Direct homage to igloo.inc's procedural ice block / glass enclosure:
 * An optical borosilicate prism encasing the floating diagnostic artifact.
 */
export function createEncasementPod(materials: ClinicalMaterials): THREE.Group {
  const group = new THREE.Group();
  group.name = 'EncasementPod';

  // Main chamfered glass prism (Box with bevelled appearance via inner/outer structure)
  const outerBoxGeom = new THREE.BoxGeometry(3.2, 4.4, 2.6);
  const outerBoxMesh = new THREE.Mesh(outerBoxGeom, materials.glassEncasement);
  group.add(outerBoxMesh);

  // Elegant polished edge frames (Refractive facet highlights)
  const edgesGeom = new THREE.EdgesGeometry(outerBoxGeom);
  const edgesMat = new THREE.LineBasicMaterial({
    color: 0x76ece4,
    transparent: true,
    opacity: 0.45,
    blending: THREE.AdditiveBlending,
  });
  const edgesLine = new THREE.LineSegments(edgesGeom, edgesMat);
  group.add(edgesLine);

  // Corner precision mounts (Surgical clamp brackets)
  const mountGeom = new THREE.BoxGeometry(0.18, 0.18, 0.18);
  const corners = [
    [-1.6, -2.2, -1.3], [1.6, -2.2, -1.3],
    [-1.6, 2.2, -1.3], [1.6, 2.2, -1.3],
    [-1.6, -2.2, 1.3], [1.6, -2.2, 1.3],
    [-1.6, 2.2, 1.3], [1.6, 2.2, 1.3],
  ];
  corners.forEach(([x, y, z]) => {
    const mountMesh = new THREE.Mesh(mountGeom, materials.titanium);
    mountMesh.position.set(x, y, z);
    group.add(mountMesh);
  });

  // Floating internal micro-particles / air bubbles inside the glass block
  const bubbleCount = 24;
  const bubbleGeom = new THREE.SphereGeometry(0.045, 12, 12);
  for (let b = 0; b < bubbleCount; b += 1) {
    const bubble = new THREE.Mesh(bubbleGeom, materials.acrylicPlastic);
    bubble.position.set(
      (Math.random() - 0.5) * 2.6,
      (Math.random() - 0.5) * 3.8,
      (Math.random() - 0.5) * 2.0
    );
    group.add(bubble);
  }

  return group;
}
