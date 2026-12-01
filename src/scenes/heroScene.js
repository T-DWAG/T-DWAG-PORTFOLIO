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
        vec2 curved = p * (1.0 + r2 * 0.25) + uMouse * 0.035;

        // Bold sweeping CRT phosphor-green latitude & meridian grid lines
        vec2 gridUv = curved * vec2(8.5, 5.2);
        vec2 f = abs(fract(gridUv - 0.5) - 0.5) / max(fwidth(gridUv), vec2(0.001));
        float line = 1.0 - min(min(f.x, f.y), 1.0);

        // Stepped digital silhouette halo echoing head & shoulders on the CRT grid
        vec2 q = floor((curved - vec2(uMouse.x * 0.06, 0.0)) * vec2(36.0, 28.0)) / vec2(36.0, 28.0);
        float headEcho = length((q - vec2(0.0, 0.22)) * vec2(1.42, 1.04));
        float neckEcho = max(abs(q.x) * 3.5, abs(q.y + 0.34) * 2.2);
        float shoulderEcho = length((q - vec2(0.0, -0.92)) * vec2(0.92, 1.85));
        float sil = min(min(headEcho, neckEcho), shoulderEcho);
        float echoMask = smoothstep(0.76, 0.54, sil) * smoothstep(0.32, 0.48, sil);

        vec2 subUv = curved * vec2(44.0, 32.0);
        vec2 sf = abs(fract(subUv - 0.5) - 0.5) / max(fwidth(subUv), vec2(0.001));
        float subLine = (1.0 - min(min(sf.x, sf.y), 1.0)) * echoMask;

        float radialFade = smoothstep(1.65, 0.2, length(p));
        vec3 col = vec3(0.08, 0.58, 0.26) * line * 0.85 * radialFade;
        col += vec3(0.22, 1.0, 0.45) * subLine * 0.78;
        col += vec3(0.15, 0.85, 0.42) * echoMask * 0.08;

        float sweep = exp(-pow((vUv.y - fract(uTime * 0.08)) * 18.0, 2.0));
        col += vec3(0.22, 1.0, 0.45) * line * sweep * 0.35;

        float alpha = clamp(max(line * 0.85, subLine * 0.9 + echoMask * 0.12) * radialFade, 0.0, 1.0) * uFade;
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

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.src = '/portrait.jpg';
  img.onload = () => {
    const gridW = 92;
    const gridH = 96;
    const off = document.createElement('canvas');
    off.width = gridW;
    off.height = gridH;
    const ctx = off.getContext('2d');
    ctx.drawImage(img, 0, 0, img.width, img.height * 0.94, 0, 0, gridW, gridH);
    const data = ctx.getImageData(0, 0, gridW, gridH).data;

    // Refined Sculptural Phosphor-Mint Ramp (avoids neon-green blowout, adds icy mint-white highlights)
    const cDeep = new THREE.Color(0x071a10);
    const cForest = new THREE.Color(0x114529);
    const cSage = new THREE.Color(0x288c56);
    const cMint = new THREE.Color(0x9ee8be);
    const cIvory = new THREE.Color(0xeefcf4);

    const step = 0.062;
    const built = [];

    for (let py = 0; py < gridH; py++) {
      for (let px = 0; px < gridW; px++) {
        const idx = (py * gridW + px) * 4;
        const r = data[idx] / 255;
        const g = data[idx + 1] / 255;
        const b = data[idx + 2] / 255;
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        const maxC = Math.max(r, g, b);

        if (maxC < 0.04) continue;

        const nx = (px / (gridW - 1)) * 2 - 1;
        const ny = 1 - (py / (gridH - 1)) * 2;

        const bottomFade = THREE.MathUtils.smoothstep(ny, -1.0, -0.78);
        if (bottomFade < 0.05) continue;

        const inFace = Math.abs(nx) < 0.34 && ny > -0.15 && ny < 0.52;
        const liftedLum = inFace ? 0.12 + lum * 1.05 : 0.04 + lum * 1.15;
        const boostedLum = Math.pow(THREE.MathUtils.clamp(liftedLum, 0, 1), 0.9);

        const baseColor = new THREE.Color();
        if (boostedLum < 0.22) {
          baseColor.copy(cDeep).lerp(cForest, boostedLum / 0.22);
        } else if (boostedLum < 0.5) {
          baseColor.copy(cForest).lerp(cSage, (boostedLum - 0.22) / 0.28);
        } else if (boostedLum < 0.78) {
          baseColor.copy(cSage).lerp(cMint, (boostedLum - 0.5) / 0.28);
        } else {
          baseColor.copy(cMint).lerp(cIvory, (boostedLum - 0.78) / 0.22);
        }

        // Cool teal/cyan edge rim separation on hair & shoulders
        const rim = Math.max(0, b - r) * 1.4;
        if (rim > 0.08) {
          baseColor.lerp(new THREE.Color(0x5eead4), Math.min(rim * 0.45, 0.38));
        }

        baseColor.multiplyScalar(0.32 + 0.68 * bottomFade);

        const headCenterY = 0.22;
        const headRad = Math.max(0, 1.0 - (nx * nx * 2.9 + (ny - headCenterY) * (ny - headCenterY) * 2.0));
        const noseRidge = Math.exp(-((nx * nx) * 38.0 + (ny - 0.14) * (ny - 0.14) * 16.0)) * 0.22;
        const torsoRad = Math.max(0, 1.0 - (nx * nx * 1.15 + (ny + 0.85) * (ny + 0.85) * 1.4)) * 0.52;
        const zDepth = Math.sqrt(headRad) * 0.98 + noseRidge + torsoRad + boostedLum * 0.18 - 0.38;

        const h1 = Math.sin(px * 12.9898 + py * 78.233) * 43758.5453;
        const h2 = Math.sin(px * 93.9898 + py * 67.345) * 28461.1234;
        const rand1 = (h1 - Math.floor(h1)) * 2 - 1;
        const rand2 = (h2 - Math.floor(h2)) * 2 - 1;

        built.push({
          bx: nx * (gridW * step * 0.47),
          by: ny * (gridH * step * 0.49) - 0.05,
          bz: zDepth,
          ox: 0,
          oy: 0,
          oz: 0,
          vx: 0,
          vy: 0,
          vz: 0,
          rx: rand1,
          ry: rand2,
          energy: 0,
          baseColor,
          glitchCol: glitchPalette[Math.abs(Math.floor(h1)) % glitchPalette.length]
        });
      }
    }

    voxels = built;

    const boxGeo = new THREE.BoxGeometry(step * 0.92, step * 0.92, step * 1.85);
    const boxMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.44,
      metalness: 0.16,
      emissive: new THREE.Color(0x092b18),
      emissiveIntensity: 0.55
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

  function triggerShockwave() {
    shockwave = 0.75;
  }

  let prevMouseX = 0;
  let prevMouseY = 0;

  function update(time, mouse, dt = 0.016, transitionOut = 0.0) {
    gridMat.uniforms.uTime.value = time;
    gridMat.uniforms.uMouse.value.copy(mouse);
    gridMat.uniforms.uFade.value = 1.0 - THREE.MathUtils.smoothstep(transitionOut, 0.0, 0.72);

    const targetRotY = mouse.x * 0.52;
    const targetRotX = -mouse.y * 0.2;
    voxelPivot.rotation.y += (targetRotY - voxelPivot.rotation.y) * 0.08;
    voxelPivot.rotation.x += (targetRotX - voxelPivot.rotation.x) * 0.08;
    voxelPivot.position.y = Math.sin(time * 1.2) * 0.035;

    const speed = Math.hypot(mouse.x - prevMouseX, mouse.y - prevMouseY);
    prevMouseX = mouse.x;
    prevMouseY = mouse.y;

    const worldMX = mouse.x * 3.0;
    const worldMY = mouse.y * 2.35;
    if (speed > 0.002 && transitionOut < 0.2) {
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
    const scatter = transitionOut * transitionOut * (3.0 - 2.0 * transitionOut);

    if (instanced && voxels.length > 0) {
      const springK = 18.0 * dt;
      const damp = 0.78;
      const cosR = Math.cos(-voxelPivot.rotation.y);
      const maxDisp = 0.44;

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
            v.vx += (dx * 0.75 + v.rx * 0.42) * falloff * 0.048;
            v.vy += (dy * 0.65 + v.ry * 0.42) * falloff * 0.048;
            v.vz += (0.45 + Math.abs(v.rx) * 0.55) * falloff * 0.075;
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

        // Radial + spiral particle scatter during Hero <-> Helix transition
        const radX = v.bx * 1.45 + v.rx * 2.6;
        const radY = v.by * 1.25 + v.ry * 2.2;
        const radZ = (0.8 + Math.abs(v.rx) * 2.4 + Math.abs(v.ry) * 1.6);

        dummy.position.set(
          v.bx + v.ox + radX * scatter,
          v.by + v.oy + radY * scatter,
          v.bz + v.oz + radZ * scatter
        );
        const s = Math.max(0.01, (1.0 + v.energy * 0.14) * (1.0 - scatter * 0.92));
        dummy.scale.set(s, s, s);
        dummy.updateMatrix();
        instanced.setMatrixAt(i, dummy.matrix);

        const glowMix = Math.max(v.energy, scatter * 0.85);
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

  return { group, update, triggerShockwave };
}
