import * as THREE from 'three';

export function createHeroGroup() {
  const group = new THREE.Group();

  // 1. Curved Phosphor-Green CRT Perspective Grid + Stepped Silhouette Echo
  const gridGeo = new THREE.PlaneGeometry(18.5, 11.5, 1, 1);
  const gridMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uFade: { value: 1.0 }
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec2 uMouse;
      uniform float uFade;
      varying vec2 vUv;

      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r2 = dot(p, p);
        vec2 curved = p * (1.0 + r2 * 0.24) + uMouse * 0.035;

        // Dual-layer oscilloscope graticule: major grid (8.5x5.2) + 4x4 full-bleed fine sub-grid (34x20.8)
        vec2 gridUv = curved * vec2(8.5, 5.2);
        vec2 f = abs(fract(gridUv - 0.5) - 0.5) / max(fwidth(gridUv), vec2(0.001));
        float majorLine = 1.0 - min(min(f.x, f.y), 1.0);

        vec2 subUv = curved * vec2(34.0, 20.8);
        vec2 sf = abs(fract(subUv - 0.5) - 0.5) / max(fwidth(subUv), vec2(0.001));
        float subLine = 1.0 - min(min(sf.x, sf.y), 1.0);

        float radial = length(p);
        float edgeKeep = mix(0.28, 1.0, smoothstep(1.55, 0.15, radial));

        // Energized phosphor glass tube ambient glow
        float centerAura = exp(-radial * radial * 1.45);
        vec3 phosphorTube = vec3(0.014, 0.064, 0.035) * mix(0.38, 1.0, centerAura);
        vec3 subCol = vec3(0.06, 0.34, 0.18) * subLine * 0.24 * edgeKeep;
        vec3 majorCol = vec3(0.11, 0.60, 0.30) * majorLine * 0.66 * edgeKeep;

        // Subtle animated scan sweep across both grid layers
        float sweep = exp(-pow((vUv.y - fract(uTime * 0.08)) * 18.0, 2.0));
        vec3 sweepCol = vec3(0.22, 0.95, 0.45) * (majorLine * 0.28 + subLine * 0.12) * sweep * edgeKeep;

        vec3 col = phosphorTube + subCol + majorCol + sweepCol;
        float alpha = clamp((0.68 * mix(0.42, 1.0, centerAura) + (majorLine * 0.62 + subLine * 0.22) * edgeKeep), 0.0, 1.0) * uFade;
        gl_FragColor = vec4(col, alpha);
      }
    `
  });
  const gridPlane = new THREE.Mesh(gridGeo, gridMat);
  gridPlane.position.set(0, 0, -3.5);
  group.add(gridPlane);

  // 2. High-Density Seamless 3D Voxel Bust in T-DWAG Phosphor Terminal Green
  const voxelPivot = new THREE.Group();
  group.add(voxelPivot);

  let voxels = [];
  let instanced = null;
  const dummy = new THREE.Object3D();
  const tempColor = new THREE.Color();

  const trail = [];
  const MAX_TRAIL = 12;
  let shockwave = 0;

  const glitchPalette = [
    new THREE.Color(0x38ff74), // phosphor green
    new THREE.Color(0x22d3ee), // cyan
    new THREE.Color(0xfacc15), // terminal amber
    new THREE.Color(0xd6f5e1), // mint white
    new THREE.Color(0x059669)  // emerald
  ];

  // T-DWAG wordmark rendered to an offscreen canvas, then sampled into extruded phosphor voxels
  const buildWordmark = () => {
    const gridW = 176;
    const gridH = 40;
    const off = document.createElement('canvas');
    off.width = gridW;
    off.height = gridH;
    const ctx = off.getContext('2d');
    ctx.clearRect(0, 0, gridW, gridH);
    ctx.fillStyle = '#fff';

    // Hand-built 5x7 pixel glyphs so every letter (especially A) is unambiguous
    const GLYPHS = {
      T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
      '-': ['00000', '00000', '00000', '01110', '00000', '00000', '00000'],
      D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
      W: ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],
      A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
      G: ['01110', '10001', '10000', '10111', '10001', '10001', '01110']
    };
    const word = 'T-DWAG';
    const u = 4;
    const gap = 8;
    const totalW = word.length * 5 * u + (word.length - 1) * gap;
    const x0 = Math.round((gridW - totalW) / 2);
    const y0 = Math.round((gridH - 7 * u) / 2);
    [...word].forEach((ch, i) => {
      const rows = GLYPHS[ch];
      const gx = x0 + i * (5 * u + gap);
      rows.forEach((row, ry) => {
        [...row].forEach((bit, rx) => {
          if (bit === '1') ctx.fillRect(gx + rx * u, y0 + ry * u, u, u);
        });
      });
    });
    const data = ctx.getImageData(0, 0, gridW, gridH).data;

    const cDeep = new THREE.Color(0x114529);
    const cSage = new THREE.Color(0x38ff74);
    const cMint = new THREE.Color(0x9ee8be);
    const cIvory = new THREE.Color(0xeefcf4);

    const step = 0.03;
    const built = [];
    const alphaAt = (x, y) => {
      if (x < 0 || x >= gridW || y < 0 || y >= gridH) return 0;
      return data[(y * gridW + x) * 4 + 3] / 255;
    };

    for (let py = 0; py < gridH; py++) {
      for (let px = 0; px < gridW; px++) {
        const a = data[(py * gridW + px) * 4 + 3] / 255;
        if (a < 0.45) continue;

        const nx = (px / (gridW - 1)) * 2 - 1;
        const ny = 1 - (py / (gridH - 1)) * 2;

        const h1 = Math.sin(px * 12.9898 + py * 78.233) * 43758.5453;
        const h2 = Math.sin(px * 93.9898 + py * 67.345) * 28461.1234;
        const rand1 = (h1 - Math.floor(h1)) * 2 - 1;
        const rand2 = (h2 - Math.floor(h2)) * 2 - 1;

        // Distance-to-edge (0 at rim .. 1 deep inside) gives a beveled, puffy extrusion
        let inner = 1;
        for (let r = 1; r <= 3; r++) {
          if (
            alphaAt(px - r, py) < 0.45 || alphaAt(px + r, py) < 0.45 ||
            alphaAt(px, py - r) < 0.45 || alphaAt(px, py + r) < 0.45
          ) {
            inner = (r - 1) / 3;
            break;
          }
        }

        // Vertical phosphor gradient + bright rim
        const t = 1 - (py / (gridH - 1));
        const baseColor = new THREE.Color().copy(cDeep).lerp(cSage, 0.35 + t * 0.65);
        baseColor.lerp(cMint, (1 - inner) * 0.55);
        baseColor.lerp(cIvory, Math.max(0, t - 0.7) * 0.9 * (1 - inner));
        baseColor.multiplyScalar(0.82 + 0.18 * (rand2 * 0.5 + 0.5));

        const zDepth = inner * 0.03;
        const bx = nx * gridW * step * 0.5;
        const by = ny * gridH * step * 0.5;
        const radialNorm = THREE.MathUtils.clamp(Math.abs(nx), 0, 1);
        const stagger = radialNorm * 0.22 + (rand1 * 0.5 + 0.5) * 0.12;

        built.push({
          bx, by, bz: zDepth,
          ox: 0, oy: 0, oz: 0,
          vx: 0, vy: 0, vz: 0,
          rx: rand1, ry: rand2,
          stagger,
          baseScale: 1.0,
          energy: 0,
          baseColor,
          glitchCol: glitchPalette[Math.abs(Math.floor(h1)) % glitchPalette.length]
        });
      }
    }

    voxels = built;

    const boxGeo = new THREE.BoxGeometry(step * 0.92, step * 0.92, step * 1.6);
    const boxMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.44,
      metalness: 0.16,
      emissive: new THREE.Color(0x04160c),
      emissiveIntensity: 0.5
    });

    instanced = new THREE.InstancedMesh(boxGeo, boxMat, voxels.length);
    voxels.forEach((v, i) => {
      dummy.position.set(v.bx, v.by, v.bz);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      instanced.setMatrixAt(i, dummy.matrix);
      instanced.setColorAt(i, v.baseColor);
    });
    instanced.instanceMatrix.needsUpdate = true;
    if (instanced.instanceColor) instanced.instanceColor.needsUpdate = true;
    voxelPivot.add(instanced);
  };

  const fontReady = document.fonts && document.fonts.load
    ? document.fonts.load("44px 'PixelCore'", 'T-DWAG').catch(() => {})
    : Promise.resolve();
  fontReady.then(buildWordmark);

  // Sculptural 3-Point Studio Lighting on the 3D Voxel Bust
  const keyLight = new THREE.DirectionalLight(0xeefcf4, 2.2);
  keyLight.position.set(2.8, 3.2, 4.5);
  group.add(keyLight);

  const rimLightLeft = new THREE.PointLight(0x5eead4, 16, 14);
  rimLightLeft.position.set(-3.8, 0.8, 2.2);
  group.add(rimLightLeft);

  const fillLight = new THREE.DirectionalLight(0x38ff74, 0.65);
  fillLight.position.set(0, -2.5, 3.0);
  group.add(fillLight);

  let assembleStarted = false;
  let assembleTime = 0;
  let assembleDelay = 0.32;
  const ASSEMBLE_DURATION = 1.55;

  function triggerAssemble(delay = 0.32) {
    assembleStarted = true;
    assembleTime = 0;
    assembleDelay = delay;
  }

  function triggerShockwave() {
    shockwave = 0.75;
  }

  let prevMouseX = 0;
  let prevMouseY = 0;

  function update(time, mouse, dt = 0.016, transitionOut = 0.0) {
    gridMat.uniforms.uTime.value = time;
    gridMat.uniforms.uMouse.value.copy(mouse);
    gridMat.uniforms.uFade.value = 1.0 - THREE.MathUtils.smoothstep(transitionOut, 0.0, 0.72);

    if (assembleStarted && assembleTime < assembleDelay + ASSEMBLE_DURATION + 0.2) {
      assembleTime += dt;
    }
    const rawIntro = assembleStarted
      ? THREE.MathUtils.clamp((assembleTime - assembleDelay) / ASSEMBLE_DURATION, 0, 1)
      : 0;

    const targetRotY = mouse.x * 0.14;
    const targetRotX = -mouse.y * 0.05;
    voxelPivot.rotation.y += (targetRotY - voxelPivot.rotation.y) * 0.08;
    voxelPivot.rotation.x += (targetRotX - voxelPivot.rotation.x) * 0.08;
    voxelPivot.position.y = 0.42 + Math.sin(time * 1.2) * 0.01;

    const speed = Math.hypot(mouse.x - prevMouseX, mouse.y - prevMouseY);
    prevMouseX = mouse.x;
    prevMouseY = mouse.y;

    const worldMX = mouse.x * 3.0;
    const worldMY = mouse.y * 2.35;
    if (speed > 0.002 && transitionOut < 0.2 && rawIntro > 0.78) {
      trail.unshift({ x: worldMX, y: worldMY, power: Math.min(0.95, 0.25 + speed * 5.5) });
      if (trail.length > MAX_TRAIL) trail.pop();
    }
    for (let t = trail.length - 1; t >= 0; t--) {
      trail[t].power *= 0.86;
      if (trail[t].power < 0.03) trail.splice(t, 1);
    }

    if (shockwave > 0) {
      shockwave = Math.max(0, shockwave - dt * 2.6);
    }

    // Smoothly eased full-portrait particle dispersion curve (0 -> 1)
    const outScatter = transitionOut * transitionOut * (3.0 - 2.0 * transitionOut);

    if (instanced && voxels.length > 0) {
      const springK = 18.0 * dt;
      const damp = 0.78;
      const cosR = Math.cos(-voxelPivot.rotation.y);
      const maxDisp = 0.1;

      for (let i = 0; i < voxels.length; i++) {
        const v = voxels[i];

        let impulse = shockwave * 0.42;
        for (let t = 0; t < trail.length; t++) {
          const tp = trail[t];
          const lx = tp.x * cosR;
          const dx = v.bx - lx;
          const dy = v.by - tp.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 0.44) {
            const falloff = (1.0 - d2 / 0.44) * tp.power;
            impulse = Math.max(impulse, falloff);
            v.vx += (dx * 0.75 + v.rx * 0.42) * falloff * 0.012;
            v.vy += (dy * 0.65 + v.ry * 0.42) * falloff * 0.012;
            v.vz += (0.45 + Math.abs(v.rx) * 0.55) * falloff * 0.02;
          }
        }

        if (shockwave > 0.08) {
          v.vx += v.rx * shockwave * 0.055;
          v.vy += v.ry * shockwave * 0.055;
          v.vz += shockwave * 0.08;
        }

        v.vx = (v.vx - v.ox * springK) * damp;
        v.vy = (v.vy - v.oy * springK) * damp;
        v.vz = (v.vz - v.oz * springK) * damp;
        v.ox = THREE.MathUtils.clamp(v.ox + v.vx, -maxDisp, maxDisp);
        v.oy = THREE.MathUtils.clamp(v.oy + v.vy, -maxDisp, maxDisp);
        v.oz = THREE.MathUtils.clamp(v.oz + v.vz, -maxDisp, maxDisp * 1.4);

        v.energy = Math.max(v.energy * 0.88, impulse);

        // Post-boot convergence: per-voxel staggered ease-out-quart from swirling phosphor cloud -> portrait
        const localIntro = THREE.MathUtils.clamp((rawIntro - v.stagger) / (1.0 - v.stagger), 0, 1);
        const introScatter = Math.pow(1.0 - localIntro, 4.0);

        // Radial + spiral particle scatter during Hero <-> Helix transition & Boot convergence
        const radX = v.bx * 1.45 + v.rx * 2.6;
        const radY = v.by * 1.25 + v.ry * 2.2;
        const radZ = (0.8 + Math.abs(v.rx) * 2.4 + Math.abs(v.ry) * 1.6);

        let introX = 0;
        let introY = 0;
        let introZ = 0;
        if (introScatter > 0.0005) {
          const swirl = introScatter * (1.35 + Math.abs(v.rx) * 0.85);
          const cs = Math.cos(swirl);
          const sn = Math.sin(swirl);
          const drift = Math.sin(time * 1.6 + v.rx * 6.0) * 0.14 * introScatter;
          const sx = radX * 1.15;
          const sy = radY * 1.15;
          introX = (sx * cs - sy * sn) * introScatter + drift;
          introY = (sx * sn + sy * cs) * introScatter + drift * 0.6;
          introZ = (radZ * 1.15 - 0.9) * introScatter;
        }

        dummy.position.set(
          v.bx + v.ox + radX * outScatter + introX,
          v.by + v.oy + radY * outScatter + introY,
          v.bz + v.oz + radZ * outScatter + introZ
        );

        const introScale = 1.0 - introScatter * 0.56;
        const outScale = 1.0 - outScatter * 0.92;
        const s = Math.max(0.01, v.baseScale * (1.0 + v.energy * 0.14) * introScale * outScale);
        dummy.scale.set(s, s, s);
        dummy.updateMatrix();
        instanced.setMatrixAt(i, dummy.matrix);

        const glowMix = Math.max(v.energy, outScatter * 0.85, introScatter * 0.92);
        if (glowMix > 0.06) {
          tempColor.copy(v.baseColor).lerp(v.glitchCol, Math.min(0.95, glowMix * 1.15));
          instanced.setColorAt(i, tempColor);
        } else {
          instanced.setColorAt(i, v.baseColor);
        }
      }
      instanced.instanceMatrix.needsUpdate = true;
      if (instanced.instanceColor) instanced.instanceColor.needsUpdate = true;
    }
  }

  return { group, update, triggerShockwave, triggerAssemble };
}
