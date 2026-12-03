import * as THREE from 'three';

export function createContactGroup() {
  const group = new THREE.Group();
  const shopPivot = new THREE.Group();
  group.add(shopPivot);

  const sharedUniforms = {
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uStretch: { value: 1.0 }
  };

  // Ambient floating phosphor-green & cyan dust motes
  const dustCount = 450;
  const dustPos = new Float32Array(dustCount * 3);
  const dustCol = new Float32Array(dustCount * 3);
  const cGlow = new THREE.Color(0x38ff74);
  const cCyan = new THREE.Color(0x22d3ee);
  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = (Math.random() - 0.5) * 10;
    dustPos[i * 3 + 1] = (Math.random() - 0.5) * 6;
    dustPos[i * 3 + 2] = -4.5 + Math.random() * 7.0;
    const c = Math.random() > 0.35 ? cGlow : cCyan;
    dustCol[i * 3] = c.r;
    dustCol[i * 3 + 1] = c.g;
    dustCol[i * 3 + 2] = c.b;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  dustGeo.setAttribute('color', new THREE.BufferAttribute(dustCol, 3));
  const dustMesh = new THREE.Points(
    dustGeo,
    new THREE.PointsMaterial({
      size: 0.042,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  shopPivot.add(dustMesh);

  // Sample /record-shop.jpg into a true 3D Perspective-Stretched LiDAR Room
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.src = `${import.meta.env.BASE_URL}record-shop.jpg`;
  img.onload = () => {
    const tex = new THREE.Texture(img);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;

    // 1A. Depth-Stretched Corridor Mesh (gives continuous perspective stretch on walls & floor!)
    const meshGeo = new THREE.PlaneGeometry(12.2, 6.8, 112, 64);
    const mPos = meshGeo.attributes.position;
    for (let i = 0; i < mPos.count; i++) {
      const x = mPos.getX(i);
      const y = mPos.getY(i);
      const nx = x / 6.1;
      const ny = y / 3.4;
      const wallForward = Math.pow(Math.abs(nx), 1.55) * 4.2;
      const floorForward = ny < -0.08 ? Math.pow((-ny - 0.08) / 0.92, 1.35) * 4.0 : 0;
      const ceilForward = ny > 0.32 ? Math.pow((ny - 0.32) / 0.68, 1.45) * 2.8 : 0;
      const z = -4.6 + Math.max(wallForward, floorForward, ceilForward);
      mPos.setZ(i, z);
    }

    const underMat = new THREE.ShaderMaterial({
      transparent: true,
      uniforms: {
        ...sharedUniforms,
        uMap: { value: tex }
      },
      vertexShader: /* glsl */ `
        uniform float uTime;
        uniform vec2 uMouse;
        uniform float uStretch;
        varying vec2 vUv;
        varying float vDepth;

        void main() {
          vUv = uv;
          vec3 p = position;
          float depthFactor = clamp((p.z + 4.6) / 4.2, 0.0, 1.0);

          // Dramatic 3D perspective Z-stretch + lateral corridor shear with cursor!
          float breath = 1.0 + sin(uTime * 0.65) * 0.08 + length(uMouse) * 0.22;
          p.z = -4.6 + (p.z + 4.6) * uStretch * breath;
          p.x += (1.0 - depthFactor) * uMouse.x * 1.15;
          p.y += (1.0 - depthFactor) * uMouse.y * 0.55;

          // Subtle floor ripple wave (matching the curved swirl on the floor in reference)
          if (uv.y < 0.42) {
            float ripple = sin(length(p.xz) * 4.2 - uTime * 2.2) * 0.055 * (1.0 - uv.y / 0.42);
            p.y += ripple;
          }

          vDepth = depthFactor;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform sampler2D uMap;
        varying vec2 vUv;
        varying float vDepth;

        void main() {
          vec3 src = texture2D(uMap, vUv).rgb;
          float lum = dot(src, vec3(0.299, 0.587, 0.114));
          // Re-grade into T-DWAG deep emerald / phosphor green
          vec3 col = vec3(lum * 0.16, lum * 0.72, lum * 0.34);
          gl_FragColor = vec4(col, 0.54);
        }
      `
    });
    const underMesh = new THREE.Mesh(meshGeo, underMat);
    shopPivot.add(underMesh);

    // 1B. 24,000+ Depth-Stretched 3D LiDAR Points
    const W = 204;
    const H = 118;
    const off = document.createElement('canvas');
    off.width = W;
    off.height = H;
    const ctx = off.getContext('2d');
    ctx.drawImage(img, 0, 0, W, H);
    const data = ctx.getImageData(0, 0, W, H).data;

    const pts = [];
    const cols = [];

    for (let py = 0; py < H; py++) {
      for (let px = 0; px < W; px++) {
        const idx = (py * W + px) * 4;
        const r = data[idx] / 255;
        const g = data[idx + 1] / 255;
        const b = data[idx + 2] / 255;
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        if (lum < 0.03) continue;

        const nx = (px / (W - 1)) * 2 - 1;
        const ny = 1 - (py / (H - 1)) * 2;

        const wallForward = Math.pow(Math.abs(nx), 1.55) * 4.25;
        const floorForward = ny < -0.08 ? Math.pow((-ny - 0.08) / 0.92, 1.35) * 4.05 : 0;
        const ceilForward = ny > 0.32 ? Math.pow((ny - 0.32) / 0.68, 1.45) * 2.85 : 0;
        const z = -4.55 + Math.max(wallForward, floorForward, ceilForward) + lum * 0.35;

        const jx = (Math.random() - 0.5) * 0.035;
        const jy = (Math.random() - 0.5) * 0.035;
        pts.push(nx * 6.1 + jx, ny * 3.4 + jy, z);

        const lumBoost = Math.pow(lum, 0.85);
        const nr = Math.min(1.0, lumBoost * 0.24 + (r > 0.55 ? 0.08 : 0.01));
        const ng = Math.min(1.0, lumBoost * 1.18 + 0.08);
        const nb = Math.min(1.0, lumBoost * 0.56 + 0.04);
        cols.push(nr, ng, nb);
      }
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    pGeo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));

    const pMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: sharedUniforms,
      vertexShader: /* glsl */ `
        uniform float uTime;
        uniform vec2 uMouse;
        uniform float uStretch;
        attribute vec3 color;
        varying vec3 vColor;

        void main() {
          vColor = color;
          vec3 p = position;
          float depthFactor = clamp((p.z + 4.55) / 4.25, 0.0, 1.0);

          float breath = 1.0 + sin(uTime * 0.65) * 0.08 + length(uMouse) * 0.22;
          p.z = -4.55 + (p.z + 4.55) * uStretch * breath;
          p.x += (1.0 - depthFactor) * uMouse.x * 1.15;
          p.y += (1.0 - depthFactor) * uMouse.y * 0.55;

          // Subtle floor ripple matching the depth mesh
          if (p.y < -0.3) {
            p.y += sin(length(p.xz) * 4.2 - uTime * 2.2) * 0.055;
          }

          vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
          gl_PointSize = clamp(24.0 / -mvPosition.z, 1.5, 6.0);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vColor;
        void main() {
          vec2 d = gl_PointCoord - 0.5;
          if (dot(d, d) > 0.25) discard;
          gl_FragColor = vec4(vColor, 0.9);
        }
      `
    });

    const pointsMesh = new THREE.Points(pGeo, pMat);
    shopPivot.add(pointsMesh);
  };

  function update(time, mouse) {
    sharedUniforms.uTime.value = time;
    sharedUniforms.uMouse.value.lerp(mouse, 0.08);

    // Dynamic camera dolly + perspective stretch into the record shop
    const targetRotY = -mouse.x * 0.22 + Math.sin(time * 0.35) * 0.03;
    const targetRotX = mouse.y * 0.12 + Math.cos(time * 0.28) * 0.015;
    const targetPosZ = Math.sin(time * 0.5) * 0.25 + Math.abs(mouse.x) * 0.35;

    shopPivot.rotation.y += (targetRotY - shopPivot.rotation.y) * 0.06;
    shopPivot.rotation.x += (targetRotX - shopPivot.rotation.x) * 0.06;
    shopPivot.position.z += (targetPosZ - shopPivot.position.z) * 0.05;

    dustMesh.rotation.z = time * 0.03;
    dustMesh.position.y = Math.sin(time * 0.6) * 0.12;
  }

  return { group, update };
}
