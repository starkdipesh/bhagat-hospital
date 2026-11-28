/**
 * HospitalParticles.ts
 * Ultra-premium cinematic WebGL particle + light-trail canvas for BHAGATHOSPITAL.
 * Runs on a raw WebGL2 / WebGL1 context (no Three.js overhead) for maximum perf.
 */

export interface ParticleSceneControls {
  destroy(): void;
  setVisible(v: boolean): void;
  updateMouse(nx: number, ny: number): void;
  setScrollProgress(p: number, vel: number): void;
  setSectionProgress(section: string, p: number): void;
}

type GL = WebGL2RenderingContext | WebGLRenderingContext;

/* ------------------------------------------------------------------ */
/* GLSL Sources                                                        */
/* ------------------------------------------------------------------ */
const PARTICLE_VERT = `
precision highp float;
attribute vec2 a_pos;
attribute float a_size;
attribute float a_alpha;
attribute float a_hue;
uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_scroll;
varying float v_alpha;
varying float v_hue;
void main() {
  float mx = u_mouse.x * 0.08;
  float my = u_mouse.y * 0.08;
  vec2 p = a_pos + vec2(mx, my) * a_alpha;
  vec2 clip = (p / u_resolution) * 2.0 - 1.0;
  clip.y = -clip.y;
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = a_size * (1.0 + u_scroll * 0.3);
  v_alpha = a_alpha;
  v_hue = a_hue;
}
`;

const PARTICLE_FRAG = `
precision highp float;
varying float v_alpha;
varying float v_hue;
uniform float u_time;
void main() {
  vec2 uv = gl_PointCoord - 0.5;
  float d = length(uv);
  if (d > 0.5) discard;
  float soft = 1.0 - smoothstep(0.1, 0.5, d);
  // Cyan/electric-blue color ramp
  float h = v_hue; // 0=cyan 1=electric-blue
  vec3 cyan  = vec3(0.0, 0.85, 1.0);
  vec3 blue  = vec3(0.08, 0.45, 1.0);
  vec3 white = vec3(1.0);
  vec3 col = mix(cyan, blue, h);
  col = mix(col, white, soft * 0.4);
  gl_FragColor = vec4(col, v_alpha * soft * 0.9);
}
`;

const TRAIL_VERT = `
precision highp float;
attribute vec2 a_pos;
attribute float a_alpha;
uniform vec2 u_resolution;
varying float v_alpha;
void main() {
  vec2 clip = (a_pos / u_resolution) * 2.0 - 1.0;
  clip.y = -clip.y;
  gl_Position = vec4(clip, 0.0, 1.0);
  v_alpha = a_alpha;
}
`;

const TRAIL_FRAG = `
precision highp float;
varying float v_alpha;
void main() {
  gl_FragColor = vec4(0.0, 0.85, 1.0, v_alpha * 0.55);
}
`;

/* ------------------------------------------------------------------ */
/* Helpers                                                            */
/* ------------------------------------------------------------------ */
function compileShader(gl: GL, type: number, src: string): WebGLShader | null {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.warn('[HospitalParticles] shader error:', gl.getShaderInfoLog(s));
    gl.deleteShader(s);
    return null;
  }
  return s;
}

function createProgram(gl: GL, vs: string, fs: string): WebGLProgram | null {
  const v = compileShader(gl, gl.VERTEX_SHADER, vs);
  const f = compileShader(gl, gl.FRAGMENT_SHADER, fs);
  if (!v || !f) return null;
  const p = gl.createProgram()!;
  gl.attachShader(p, v);
  gl.attachShader(p, f);
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    console.warn('[HospitalParticles] program error:', gl.getProgramInfoLog(p));
    return null;
  }
  return p;
}

/* ------------------------------------------------------------------ */
/* Particle data                                                       */
/* ------------------------------------------------------------------ */
const COUNT = 320;

interface Particle {
  x: number; y: number;
  vx: number; vy: number;
  size: number;
  alpha: number; targetAlpha: number;
  hue: number;
  life: number; maxLife: number;
}

function spawnParticle(W: number, H: number): Particle {
  const angle = Math.random() * Math.PI * 2;
  const speed = 0.08 + Math.random() * 0.22;
  return {
    x: Math.random() * W,
    y: Math.random() * H,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    size: 1.5 + Math.random() * 3.5,
    alpha: 0,
    targetAlpha: 0.3 + Math.random() * 0.55,
    hue: Math.random(),
    life: 0,
    maxLife: 180 + Math.random() * 400,
  };
}

/* ------------------------------------------------------------------ */
/* Trail data                                                          */
/* ------------------------------------------------------------------ */
const MAX_TRAIL_PTS = 180;

interface TrailPoint { x: number; y: number; }

/* ================================================================== */
/* Main init                                                           */
/* ================================================================== */
export function initHospitalParticles(canvas: HTMLCanvasElement): ParticleSceneControls {
  const rawCtx = canvas.getContext('webgl2') || canvas.getContext('webgl');
  if (!rawCtx) throw new Error('WebGL unavailable');
  const gl = rawCtx as GL;

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE); // additive blend → cinematic glow

  /* Programs */
  const particleProg = createProgram(gl, PARTICLE_VERT, PARTICLE_FRAG);
  const trailProg = createProgram(gl, TRAIL_VERT, TRAIL_FRAG);
  if (!particleProg || !trailProg) throw new Error('Shader compile failed');

  /* Particle attribute locs */
  const pLoc = {
    pos:   gl.getAttribLocation(particleProg, 'a_pos'),
    size:  gl.getAttribLocation(particleProg, 'a_size'),
    alpha: gl.getAttribLocation(particleProg, 'a_alpha'),
    hue:   gl.getAttribLocation(particleProg, 'a_hue'),
    res:   gl.getUniformLocation(particleProg, 'u_resolution'),
    time:  gl.getUniformLocation(particleProg, 'u_time'),
    mouse: gl.getUniformLocation(particleProg, 'u_mouse'),
    scroll:gl.getUniformLocation(particleProg, 'u_scroll'),
  };
  /* Trail attribute locs */
  const tLoc = {
    pos:   gl.getAttribLocation(trailProg, 'a_pos'),
    alpha: gl.getAttribLocation(trailProg, 'a_alpha'),
    res:   gl.getUniformLocation(trailProg, 'u_resolution'),
  };

  /* Buffers */
  const particleBuf = gl.createBuffer()!;
  const trailBuf    = gl.createBuffer()!;

  /* State */
  let W = 0, H = 0;
  let mouseX = 0, mouseY = 0;
  let scrollProgress = 0;
  let visible = true;
  let raf = 0;
  let t = 0;
  const particles: Particle[] = Array.from({ length: COUNT }, () => spawnParticle(1, 1));
  const trail: TrailPoint[] = [];

  /* Resize */
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth * dpr;
    H = canvas.clientHeight * dpr;
    canvas.width  = W;
    canvas.height = H;
    gl.viewport(0, 0, W, H);
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });

  /* Particle flat arrays */
  const posArr   = new Float32Array(COUNT * 2);
  const sizeArr  = new Float32Array(COUNT);
  const alphaArr = new Float32Array(COUNT);
  const hueArr   = new Float32Array(COUNT);

  /* ---- Render loop ---- */
  function frame() {
    if (!visible) { raf = requestAnimationFrame(frame); return; }

    t += 0.016;
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    /* Update particles */
    for (let i = 0; i < COUNT; i++) {
      const p = particles[i];
      p.life++;
      if (p.life > p.maxLife) {
        particles[i] = spawnParticle(W, H);
        continue;
      }
      const lifeRatio = p.life / p.maxLife;
      const fadeIn  = Math.min(lifeRatio * 10, 1.0);
      const fadeOut = 1.0 - Math.max((lifeRatio - 0.75) * 4, 0);
      p.alpha = p.targetAlpha * fadeIn * fadeOut;

      // Gentle drift + scroll drift
      const scrollDrift = scrollProgress * 0.4;
      p.x += p.vx + Math.sin(t * 0.4 + i) * 0.06;
      p.y += p.vy - scrollDrift * 0.02;

      // Wrap
      if (p.x < -10) p.x = W + 10;
      if (p.x > W + 10) p.x = -10;
      if (p.y < -10) p.y = H + 10;
      if (p.y > H + 10) p.y = -10;

      posArr[i * 2]     = p.x;
      posArr[i * 2 + 1] = p.y;
      sizeArr[i]  = p.size;
      alphaArr[i] = p.alpha;
      hueArr[i]   = p.hue;
    }

    /* Draw particles */
    gl.useProgram(particleProg);
    gl.uniform2f(pLoc.res!, W, H);
    gl.uniform1f(pLoc.time!, t);
    gl.uniform2f(pLoc.mouse!, mouseX, mouseY);
    gl.uniform1f(pLoc.scroll!, scrollProgress);

    gl.bindBuffer(gl.ARRAY_BUFFER, particleBuf);

    // interleave: pos(2) + size(1) + alpha(1) + hue(1) = 5 floats per particle
    const interleaved = new Float32Array(COUNT * 5);
    for (let i = 0; i < COUNT; i++) {
      interleaved[i * 5 + 0] = posArr[i * 2];
      interleaved[i * 5 + 1] = posArr[i * 2 + 1];
      interleaved[i * 5 + 2] = sizeArr[i];
      interleaved[i * 5 + 3] = alphaArr[i];
      interleaved[i * 5 + 4] = hueArr[i];
    }
    gl.bufferData(gl.ARRAY_BUFFER, interleaved, gl.DYNAMIC_DRAW);

    const stride = 5 * 4;
    gl.enableVertexAttribArray(pLoc.pos);
    gl.vertexAttribPointer(pLoc.pos,   2, gl.FLOAT, false, stride, 0);
    gl.enableVertexAttribArray(pLoc.size);
    gl.vertexAttribPointer(pLoc.size,  1, gl.FLOAT, false, stride, 2 * 4);
    gl.enableVertexAttribArray(pLoc.alpha);
    gl.vertexAttribPointer(pLoc.alpha, 1, gl.FLOAT, false, stride, 3 * 4);
    gl.enableVertexAttribArray(pLoc.hue);
    gl.vertexAttribPointer(pLoc.hue,   1, gl.FLOAT, false, stride, 4 * 4);

    gl.drawArrays(gl.POINTS, 0, COUNT);

    /* Mouse trail */
    if (trail.length > 1) {
      gl.useProgram(trailProg);
      gl.uniform2f(tLoc.res!, W, H);

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const tPositions = new Float32Array(trail.length * 2);
      const tAlphas    = new Float32Array(trail.length);
      for (let i = 0; i < trail.length; i++) {
        tPositions[i * 2]     = trail[i].x * dpr;
        tPositions[i * 2 + 1] = trail[i].y * dpr;
        tAlphas[i] = (i / trail.length) * 0.6;
      }

      // interleave pos+alpha
      const tInterleaved = new Float32Array(trail.length * 3);
      for (let i = 0; i < trail.length; i++) {
        tInterleaved[i * 3 + 0] = tPositions[i * 2];
        tInterleaved[i * 3 + 1] = tPositions[i * 2 + 1];
        tInterleaved[i * 3 + 2] = tAlphas[i];
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, trailBuf);
      gl.bufferData(gl.ARRAY_BUFFER, tInterleaved, gl.DYNAMIC_DRAW);

      const tStride = 3 * 4;
      gl.enableVertexAttribArray(tLoc.pos);
      gl.vertexAttribPointer(tLoc.pos,   2, gl.FLOAT, false, tStride, 0);
      gl.enableVertexAttribArray(tLoc.alpha);
      gl.vertexAttribPointer(tLoc.alpha, 1, gl.FLOAT, false, tStride, 2 * 4);

      gl.drawArrays(gl.LINE_STRIP, 0, trail.length);
    }

    raf = requestAnimationFrame(frame);
  }

  raf = requestAnimationFrame(frame);

  /* Mouse trail accumulation */
  const handleMouseMove = (e: MouseEvent) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    trail.push({ x: mouseX, y: mouseY });
    if (trail.length > MAX_TRAIL_PTS) trail.shift();
  };
  window.addEventListener('mousemove', handleMouseMove, { passive: true });

  return {
    destroy() {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      gl.deleteBuffer(particleBuf);
      gl.deleteBuffer(trailBuf);
      gl.deleteProgram(particleProg);
      gl.deleteProgram(trailProg);
    },
    setVisible(v) { visible = v; },
    updateMouse(nx, ny) {
      mouseX = ((nx + 1) / 2) * window.innerWidth;
      mouseY = ((1 - ny) / 2) * window.innerHeight;
    },
    setScrollProgress(p) { scrollProgress = p; },
    setSectionProgress(_s, _p) { /* future section-specific effects */ },
  };
}
