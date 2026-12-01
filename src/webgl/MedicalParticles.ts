import * as THREE from 'three';

/**
 * White Blood Cell (Leukocyte) particle simulation.
 * Each particle renders as a soft glowing sphere with a bumpy corona —
 * matching the cinematic WBC look from the reference image.
 * Uses ShaderMaterial so gl_PointCoord draws circular sprites, not squares.
 */
export interface ParticleSystemControls {
  group: THREE.Group;
  update: (delta: number, elapsedTime: number, mouseX: number, mouseY: number, velocity: number, scrollProgress: number) => void;
  destroy: () => void;
}

/* ------------------------------------------------------------------ */
/* GLSL: White Blood Cell sprite                                       */
/* ------------------------------------------------------------------ */
const WBC_VERT = /* glsl */`
  uniform float u_time;
  uniform float u_alphaScale;
  uniform float u_sizeScale;
  attribute float a_size;
  attribute float a_phase;
  attribute float a_hue;   // 0 = cool-blue WBC, 1 = warm-white WBC
  varying float v_phase;
  varying float v_hue;
  varying float v_alpha;

  void main() {
    v_phase = a_phase;
    v_hue   = a_hue;

    // Gentle breathing scale over time
    float breath = 1.0 + 0.08 * sin(u_time * 1.4 + a_phase * 6.28);
    float sz = a_size * breath * u_sizeScale;

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    // Bigger when closer to camera (pseudo-depth variation)
    float depth = clamp(-mvPosition.z / 20.0, 0.0, 1.0);
    v_alpha = mix(0.55, 0.85, 1.0 - depth) * (0.7 + 0.3 * sin(u_time * 0.7 + a_phase)) * u_alphaScale;

    gl_PointSize = sz * (450.0 / -mvPosition.z);
    gl_Position  = projectionMatrix * mvPosition;
  }
`;

const WBC_FRAG = /* glsl */`
  precision highp float;
  uniform float u_time;
  varying float v_phase;
  varying float v_hue;
  varying float v_alpha;

  // Cheap noise for the bumpy corona surface
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    vec2 uv = gl_PointCoord - 0.5;   // [-0.5, 0.5]
    float d  = length(uv);
    if (d > 0.5) discard;             // circular clip

    // ── Core glow sphere ──────────────────────────────────────────
    float core  = 1.0 - smoothstep(0.0, 0.28, d);    // bright centre
    float inner = 1.0 - smoothstep(0.1, 0.42, d);    // mid glow
    float outer = 1.0 - smoothstep(0.3, 0.5,  d);    // soft corona edge

    // ── Bumpy surface texture on the corona ──────────────────────
    float angle  = atan(uv.y, uv.x);
    float bumpUV = angle / 6.28318 + v_phase;
    // Animate bumps slowly
    float bump = noise(vec2(bumpUV * 14.0, d * 8.0 + u_time * 0.3 + v_phase * 3.0));
    float bumps = smoothstep(0.22, 0.46, d) * bump * 0.6;  // only on corona ring

    // ── Colour: mix cool blue-white to warm lavender-white ───────
    vec3 coolBlue = vec3(0.55, 0.78, 1.0);    // icy blue-white
    vec3 warmWhite = vec3(0.80, 0.82, 1.0);   // lavender-white like ref image
    vec3 pureWhite = vec3(1.0,  1.0,  1.0);
    vec3 baseCol  = mix(coolBlue, warmWhite, v_hue);
    vec3 coreCol  = mix(baseCol, pureWhite, core * 0.85);

    // Combine layers
    float alpha = (inner * 0.72 + core * 0.28 + bumps * 0.35) * outer;
    alpha *= v_alpha;

    // Ray-burst glow lines (subtle radiating spikes from centre)
    float spoke = abs(sin(angle * 8.0 + u_time * 0.5 + v_phase)) * 0.5;
    spoke *= smoothstep(0.18, 0.46, d) * (1.0 - smoothstep(0.44, 0.5, d)) * 0.3;
    alpha += spoke * v_alpha;

    gl_FragColor = vec4(coreCol, clamp(alpha, 0.0, 1.0));
  }
`;

export function createMedicalParticleSystem(): ParticleSystemControls {
  const group = new THREE.Group();
  group.name = 'MedicalParticleSystem';

  // ============================================================
  // 1.  AMBIENT WHITE-BLOOD-CELL DRIFT LAYER (always visible)
  // ============================================================
  const dustCount = 320;
  const dustPositions = new Float32Array(dustCount * 3);
  const dustSizes     = new Float32Array(dustCount);
  const dustPhases    = new Float32Array(dustCount);
  const dustHues      = new Float32Array(dustCount);
  const dustVelocities = new Float32Array(dustCount * 3); // internal, not a GPU attr

  for (let i = 0; i < dustCount; i++) {
    const i3 = i * 3;
    dustPositions[i3]     = (Math.random() - 0.5) * 28;
    dustPositions[i3 + 1] = (Math.random() - 0.5) * 22;
    dustPositions[i3 + 2] = (Math.random() - 0.5) * 14;
    dustSizes[i]  = 0.4 + Math.random() * 1.2;      // size in world units (shader multiplies)
    dustPhases[i] = Math.random() * Math.PI * 2;
    dustHues[i]   = Math.random();
    const speed = 0.025 + Math.random() * 0.05;
    const angle = Math.random() * Math.PI * 2;
    dustVelocities[i3]     = Math.cos(angle) * speed;
    dustVelocities[i3 + 1] = Math.sin(angle) * speed * 0.6;
    dustVelocities[i3 + 2] = (Math.random() - 0.5) * 0.015;
  }

  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
  dustGeo.setAttribute('a_size',   new THREE.BufferAttribute(dustSizes, 1));
  dustGeo.setAttribute('a_phase',  new THREE.BufferAttribute(dustPhases, 1));
  dustGeo.setAttribute('a_hue',    new THREE.BufferAttribute(dustHues, 1));

  const dustMat = new THREE.ShaderMaterial({
    uniforms: {
      u_time: { value: 0 },
      u_alphaScale: { value: window.innerWidth < 768 ? 0.38 : 1.0 },
      u_sizeScale: { value: window.innerWidth < 768 ? 0.62 : 1.0 },
    },
    vertexShader:   WBC_VERT,
    fragmentShader: WBC_FRAG,
    transparent:    true,
    blending:       THREE.AdditiveBlending,
    depthWrite:     false,
    depthTest:      false,
  });

  const dustPoints = new THREE.Points(dustGeo, dustMat);
  group.add(dustPoints);

  // ============================================================
  // 2.  INTERACTIVE WBC SWARM (activates in lower page sections)
  // ============================================================
  const swarmCount = 1800;
  const swarmPositions     = new Float32Array(swarmCount * 3);
  const swarmBasePositions = new Float32Array(swarmCount * 3);
  const swarmVelocities    = new Float32Array(swarmCount * 3);
  const swarmSizes         = new Float32Array(swarmCount);
  const swarmPhases        = new Float32Array(swarmCount);
  const swarmHues          = new Float32Array(swarmCount);

  for (let i = 0; i < swarmCount; i++) {
    const i3 = i * 3;
    const u = Math.random(), v = Math.random();
    const theta = u * Math.PI * 2;
    const phi   = Math.acos(2 * v - 1);
    const r     = 2.6 + Math.random() * 4.0;
    swarmPositions[i3]     = r * Math.sin(phi) * Math.cos(theta);
    swarmPositions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta) - 4.5;
    swarmPositions[i3 + 2] = r * Math.cos(phi) * 0.5;
    swarmBasePositions[i3]     = swarmPositions[i3];
    swarmBasePositions[i3 + 1] = swarmPositions[i3 + 1];
    swarmBasePositions[i3 + 2] = swarmPositions[i3 + 2];
    swarmSizes[i]  = 0.5 + Math.random() * 1.4;
    swarmPhases[i] = Math.random() * Math.PI * 2;
    swarmHues[i]   = Math.random();
  }

  const swarmGeo = new THREE.BufferGeometry();
  swarmGeo.setAttribute('position', new THREE.BufferAttribute(swarmPositions, 3));
  swarmGeo.setAttribute('a_size',   new THREE.BufferAttribute(swarmSizes, 1));
  swarmGeo.setAttribute('a_phase',  new THREE.BufferAttribute(swarmPhases, 1));
  swarmGeo.setAttribute('a_hue',    new THREE.BufferAttribute(swarmHues, 1));

  const swarmMat = new THREE.ShaderMaterial({
    uniforms: {
      u_time: { value: 0 },
      u_alphaScale: { value: window.innerWidth < 768 ? 0.34 : 1.0 },
      u_sizeScale: { value: window.innerWidth < 768 ? 0.58 : 1.0 },
    },
    vertexShader:   WBC_VERT,
    fragmentShader: WBC_FRAG,
    transparent:    true,
    blending:       THREE.AdditiveBlending,
    depthWrite:     false,
    depthTest:      false,
  });
  swarmMat.uniforms.u_time = dustMat.uniforms.u_time; // share the same clock

  // Start invisible; opacity is driven via userData
  swarmMat.opacity = 0; // NOTE: ShaderMaterial doesn't use .opacity; we control via uniform below

  const swarmPoints = new THREE.Points(swarmGeo, swarmMat);
  swarmPoints.userData.targetOpacity = 0;
  group.add(swarmPoints);

  return {
    group,
    update: (_delta, elapsedTime, mouseX, mouseY, velocity, scrollProgress) => {
      // 1. Advance shared WBC time uniform
      const isMob = window.innerWidth < 768;
      dustMat.uniforms.u_time.value = elapsedTime;
      dustMat.uniforms.u_alphaScale.value = isMob ? 0.38 : 1.0;
      dustMat.uniforms.u_sizeScale.value = isMob ? 0.62 : 1.0;
      swarmMat.uniforms.u_alphaScale.value = isMob ? 0.34 : 1.0;
      swarmMat.uniforms.u_sizeScale.value = isMob ? 0.58 : 1.0;

      // 2. Drift ambient WBC layer
      const dPosAttr = dustGeo.getAttribute('position') as THREE.BufferAttribute;
      const dPosArr  = dPosAttr.array as Float32Array;
      for (let i = 0; i < dustCount; i++) {
        const i3 = i * 3;
        // Organic sinusoidal drift
        dPosArr[i3]     += dustVelocities[i3]     + Math.sin(elapsedTime * 0.5 + i * 1.3) * 0.004;
        dPosArr[i3 + 1] += dustVelocities[i3 + 1] + Math.cos(elapsedTime * 0.4 + i * 2.1) * 0.004;
        dPosArr[i3 + 2] += dustVelocities[i3 + 2];
        // Toroidal wrap
        if (dPosArr[i3]     >  15) dPosArr[i3]     = -15;
        if (dPosArr[i3]     < -15) dPosArr[i3]     =  15;
        if (dPosArr[i3 + 1] >  12) dPosArr[i3 + 1] = -12;
        if (dPosArr[i3 + 1] < -12) dPosArr[i3 + 1] =  12;
      }
      dPosAttr.needsUpdate = true;

      // 3. Activate swarm WBC layer when scrolled deep
      const swarmActive = scrollProgress > 0.65;
      const targetVis   = swarmActive ? Math.min(1.0, (scrollProgress - 0.65) * 3.5) : 0.0;
      // We control visibility by scaling the whole swarm group
      const curScale    = swarmPoints.scale.x;
      const newScale    = curScale + (targetVis - curScale) * 0.06;
      swarmPoints.scale.setScalar(newScale < 0.001 ? 0 : newScale);
      swarmPoints.visible = newScale > 0.002;

      if (swarmPoints.visible) {
        const sPosAttr  = swarmGeo.getAttribute('position') as THREE.BufferAttribute;
        const sPosArr   = sPosAttr.array as Float32Array;
        const absVel    = Math.min(Math.abs(velocity) * 0.02, 0.4);
        const mwx       = mouseX * 6.5;
        const mwy       = mouseY * 4.5 - 3.5;

        for (let i = 0; i < swarmCount; i++) {
          const i3 = i * 3;
          const bx = swarmBasePositions[i3], by = swarmBasePositions[i3 + 1], bz = swarmBasePositions[i3 + 2];
          const dx = sPosArr[i3] - mwx,     dy = sPosArr[i3 + 1] - mwy;
          const distSq = dx * dx + dy * dy;
          if (distSq < 12 && distSq > 0.01) {
            const f = (1 - distSq / 12) * 0.35;
            swarmVelocities[i3]     += (dx / Math.sqrt(distSq)) * f;
            swarmVelocities[i3 + 1] += (dy / Math.sqrt(distSq)) * f;
          }
          const angle  = Math.atan2(by, bx) + (0.4 + absVel) * 0.016;
          const rr     = Math.sqrt(bx * bx + bz * bz);
          swarmVelocities[i3]     += (Math.cos(angle) * rr - sPosArr[i3]) * 0.04;
          swarmVelocities[i3 + 1] += (by - sPosArr[i3 + 1]) * 0.04;
          swarmVelocities[i3 + 2] += (Math.sin(angle) * rr - sPosArr[i3 + 2]) * 0.04;
          swarmVelocities[i3]     *= 0.91;
          swarmVelocities[i3 + 1] *= 0.91;
          swarmVelocities[i3 + 2] *= 0.91;
          sPosArr[i3]     += swarmVelocities[i3];
          sPosArr[i3 + 1] += swarmVelocities[i3 + 1];
          sPosArr[i3 + 2] += swarmVelocities[i3 + 2];
        }
        sPosAttr.needsUpdate = true;
      }
    },
    destroy: () => {
      dustGeo.dispose();
      dustMat.dispose();
      swarmGeo.dispose();
      swarmMat.dispose();
    },
  };
}
