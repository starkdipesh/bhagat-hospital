import * as THREE from 'three';

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;

  varying vec2 vUv;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform float uIntensity;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      value += amp * noise(p);
      p = rot * p * 2.02;
      amp *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 st = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

    vec2 mouseOffset = uMouse * 0.5 * vec2(aspect, 1.0);
    float mouseDist = length(st - mouseOffset);
    float mouseWave = exp(-mouseDist * 2.5) * uIntensity;
    vec2 warped = st + normalize(st - mouseOffset + 0.0001) * mouseWave * 0.025;

    float t = uTime * 0.12;
    vec2 q = vec2(
      fbm(warped * 1.35 + vec2(t * 0.7, -t * 0.4)),
      fbm(warped * 1.35 + vec2(-t * 0.5, t * 0.6) + vec2(4.1, 2.3))
    );
    float fluid = fbm(warped * 1.6 + 1.35 * q + t * 0.25);

    float wave = sin(warped.x * 2.0 - warped.y * 1.3 + fluid * 4.5 + t * 1.3);
    float crest = pow(smoothstep(0.1, 0.95, wave * 0.5 + 0.5), 3.0) * smoothstep(0.25, 0.85, fluid);

    vec3 deepObsidian = vec3(0.020, 0.027, 0.043); // #05070a
    vec3 deepNavy     = vec3(0.024, 0.106, 0.224); // #061B39
    vec3 medBlue      = vec3(0.031, 0.482, 0.796); // #087BCB
    vec3 cyanGlow     = vec3(0.086, 0.835, 0.941); // #16D5F0

    vec3 col = mix(deepObsidian, deepNavy, smoothstep(-0.7, 0.7, st.y + fluid * 0.4));
    col = mix(col, medBlue, fluid * 0.22 * uIntensity);
    col += cyanGlow * (crest * 0.14 + mouseWave * 0.08) * uIntensity;

    float vignette = smoothstep(1.45, 0.25, length(st * vec2(0.85, 1.0)));
    col = mix(deepObsidian, col, vignette);

    float dither = (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 255.0;
    col += dither;

    gl_FragColor = vec4(col, 0.92);
  }
`;

export interface FluidWaveLayer {
  scene: THREE.Scene;
  camera: THREE.OrthographicCamera;
  update: (time: number, mouseX: number, mouseY: number) => void;
  resize: (width: number, height: number) => void;
  dispose: () => void;
}

export function createFluidWaveLayer(width: number, height: number): FluidWaveLayer {
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const uniforms = {
    uTime: { value: 0 },
    uResolution: { value: new THREE.Vector2(width, height) },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uIntensity: { value: width < 768 ? 0.65 : 1.0 },
  };

  const geometry = new THREE.PlaneGeometry(2, 2);
  const material = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
    transparent: true,
    depthWrite: false,
    depthTest: false,
  });

  const mesh = new THREE.Mesh(geometry, material);
  scene.add(mesh);

  return {
    scene,
    camera,
    update: (time: number, mouseX: number, mouseY: number) => {
      uniforms.uTime.value = time;
      uniforms.uMouse.value.x = THREE.MathUtils.lerp(uniforms.uMouse.value.x, mouseX, 0.05);
      uniforms.uMouse.value.y = THREE.MathUtils.lerp(uniforms.uMouse.value.y, mouseY, 0.05);
    },
    resize: (w: number, h: number) => {
      uniforms.uResolution.value.set(w, h);
      uniforms.uIntensity.value = w < 768 ? 0.65 : 1.0;
    },
    dispose: () => {
      geometry.dispose();
      material.dispose();
    },
  };
}
