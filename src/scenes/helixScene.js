import * as THREE from 'three';
import { PROJECTS, createProjectTexture } from '../projects.js';

function createCurvedScreenGeo(width, height, bend = 0.22) {
  const geo = new THREE.PlaneGeometry(width, height, 28, 16);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const nx = x / (width * 0.5);
    pos.setZ(i, -nx * nx * bend);
  }
  geo.computeVertexNormals();
  return geo;
}

function createBackgroundCodeWallTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1400;
  canvas.height = 900;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = 'rgba(130, 114, 165, 0.14)';
  ctx.font = '500 22px "JetBrains Mono", monospace';
  const lines = [
    '[01] VELA SKIN // BOTANICAL RITUALS — PURE CARE FOR REAL SKIN',
    'SHADER_PASS: VIOLET_CRT_SIGNAL // BARREL_CURVATURE: 0.095',
    '[02] LOOPHAUS SYNTHS // MODULAR BERLIN — ANALOG OSCILLATOR 04',
    'PORTAL_HELIX // SNAP_ONE_PER_SCROLL // THREE.WEBGLRENDERER',
    '[03] GALLERY NINE // RUE DE TURENNE — THE VIOLET BETWEEN',
    'JULES MARRAN // INDEPENDENT CREATIVE DEVELOPER @2026',
    '[04] ARC MOTORS // ELECTRIC SILENCE — ACTIVE CARBON AERO',
    'POINT_CLOUD_RECORD_SHOP // LIDAR_DEPTH_FIELD // 24000_PTS'
  ];

  for (let y = 34; y < 900; y += 38) {
    const text = lines[Math.floor(y / 38) % lines.length];
    ctx.fillText(text + '   //   ' + text, 20, y);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

// Rich architectural vaulted concrete ceiling & spotlight-washed back wall texture (matches step_29_shot_5!)
function createVaultedHallShaderMaterial() {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    uniforms: {},
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vPos;
      void main() {
        vUv = uv;
        vPos = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vPos;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }

      void main() {
        // Textured dark concrete/brick barrel-vaulted ribs
        float brickRow = floor(vUv.x * 46.0);
        float brickCol = floor(vUv.y * 28.0 + mod(brickRow, 2.0) * 0.5);
        float stoneVar = hash(vec2(brickRow, brickCol)) * 0.16;
        float mortar = smoothstep(0.03, 0.08, fract(vUv.x * 46.0)) * smoothstep(0.02, 0.07, fract(vUv.y * 28.0));

        vec3 baseVault = vec3(0.085, 0.045, 0.135) * (0.75 + stoneVar) * (0.7 + 0.3 * mortar);

        // Soft glowing violet/white architectural spotlight pools washing the arch apex & walls
        float archHighlight = exp(-pow((vUv.x - 0.5) * 3.1, 2.0)) * 0.55;
        float railGlowL = exp(-pow((vUv.x - 0.22) * 7.5, 2.0)) * 0.42;
        float railGlowR = exp(-pow((vUv.x - 0.78) * 7.5, 2.0)) * 0.42;
        float depthFade = smoothstep(0.0, 0.55, vUv.y) * smoothstep(1.0, 0.35, vUv.y);

        vec3 lightTint = vec3(0.55, 0.36, 0.74);
        vec3 col = baseVault + lightTint * (archHighlight + railGlowL + railGlowR) * depthFade * (0.6 + 0.4 * mortar);
        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
}

// Soft radial Gaussian spotlight beam (replaces hard triangular cone!)
function createSoftSpotlightMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        // vUv.y = 1 at top ceiling lamp, 0 at bottom floor
        float topY = 1.0 - vUv.y;
        float spread = mix(0.08, 0.52, topY);
        float dx = abs(vUv.x - 0.5) / spread;
        float radial = exp(-dx * dx * 2.4);
        float vertical = smoothstep(0.0, 0.12, topY) * smoothstep(1.0, 0.2, topY);
        float glow = radial * vertical * 0.34;
        vec3 col = mix(vec3(0.66, 0.46, 0.92), vec3(0.95, 0.88, 1.0), smoothstep(0.45, 0.0, topY));
        gl_FragColor = vec4(col, glow);
      }
    `
  });
}

export function createHelixGroup() {
  const group = new THREE.Group();

  // ==========================
  // 2A. LIGHT-MODE PORTAL HELIX
  // ==========================
  const helixGroup = new THREE.Group();
  group.add(helixGroup);

  const wallTex = createBackgroundCodeWallTexture();
  const wallGeo = createCurvedScreenGeo(16.5, 10.5, -1.15);
  const wallMat = new THREE.MeshBasicMaterial({
    map: wallTex,
    transparent: true,
    opacity: 0.75,
    depthWrite: false
  });
  const codeWall = new THREE.Mesh(wallGeo, wallMat);
  codeWall.position.set(0, -0.25, -4.6);
  codeWall.rotation.z = -0.05;
  helixGroup.add(codeWall);

  // 4 Curved Floating 3D Project Portals (sized cleanly so SELECTED WORK never collides!)
  const cards = [];
  const cardGeo = createCurvedScreenGeo(4.1, 2.58, 0.2);

  PROJECTS.forEach((project, idx) => {
    const { texture } = createProjectTexture(project, 1);
    const mat = new THREE.MeshBasicMaterial({
      map: texture,
      side: THREE.DoubleSide
    });
    const mesh = new THREE.Mesh(cardGeo, mat);
    mesh.userData = { projectIndex: idx, project };

    const shadowGeo = createCurvedScreenGeo(4.2, 2.68, 0.2);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x3b1f66,
      transparent: true,
      opacity: 0.14
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.position.set(0.05, -0.07, -0.06);
    mesh.add(shadowMesh);

    helixGroup.add(mesh);
    cards.push(mesh);
  });

  // ==============================================================
  // 2B. DARK VAULTED-CEILING ARCHITECTURAL GALLERY (Step 29 Shot 5)
  // ==============================================================
  const galleryGroup = new THREE.Group();
  galleryGroup.visible = false;
  group.add(galleryGroup);

  // 1. Self-lit Architectural Barrel-Vaulted Concrete Ceiling Arch
  const archGeo = new THREE.CylinderGeometry(5.6, 5.6, 16, 48, 12, true, 0, Math.PI);
  const archMat = createVaultedHallShaderMaterial();
  const archMesh = new THREE.Mesh(archGeo, archMat);
  archMesh.rotation.z = Math.PI / 2;
  archMesh.rotation.y = Math.PI / 2;
  archMesh.position.set(0, -1.75, -1.5);
  galleryGroup.add(archMesh);

  // 2. Dark Back Gallery Wall with soft vertical plum gradient
  const backWallMat = new THREE.ShaderMaterial({
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        float pool1 = exp(-pow((vUv.x - 0.24) * 5.2, 2.0)) * exp(-pow((vUv.y - 0.56) * 2.2, 2.0));
        float pool2 = exp(-pow((vUv.x - 0.50) * 5.2, 2.0)) * exp(-pow((vUv.y - 0.56) * 2.2, 2.0));
        float pool3 = exp(-pow((vUv.x - 0.76) * 5.2, 2.0)) * exp(-pow((vUv.y - 0.56) * 2.2, 2.0));
        vec3 base = vec3(0.045, 0.018, 0.08);
        vec3 halo = vec3(0.38, 0.22, 0.56) * (pool1 + pool2 + pool3) * 0.72;
        gl_FragColor = vec4(base + halo, 1.0);
      }
    `
  });
  const backWall = new THREE.Mesh(new THREE.PlaneGeometry(18, 8.5), backWallMat);
  backWall.position.set(0, 0.85, -4.4);
  galleryGroup.add(backWall);

  // 3. Glossy Reflective Dark Terrazzo Gallery Floor with luminous screen light wash
  const floorMat = new THREE.ShaderMaterial({
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        // Brighter lavender-plum reflections cast forward from the 3 bright white screens
        float centerSheen = exp(-pow((vUv.x - 0.5) * 2.5, 2.0)) * smoothstep(0.05, 0.65, vUv.y) * smoothstep(0.98, 0.45, vUv.y);
        float sideSheenL = exp(-pow((vUv.x - 0.25) * 4.5, 2.0)) * smoothstep(0.1, 0.65, vUv.y);
        float sideSheenR = exp(-pow((vUv.x - 0.75) * 4.5, 2.0)) * smoothstep(0.1, 0.65, vUv.y);
        vec3 base = vec3(0.055, 0.024, 0.095);
        vec3 sheen = vec3(0.36, 0.22, 0.52) * (centerSheen * 0.85 + (sideSheenL + sideSheenR) * 0.42);
        gl_FragColor = vec4(base + sheen, 1.0);
      }
    `
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(18, 12), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, -1.78, -0.8);
  galleryGroup.add(floor);

  // 4. Two Architectural Museum Benches in Foreground (Left & Right — rim-lit!)
  const benchTopMat = new THREE.MeshStandardMaterial({
    color: 0x26153c,
    emissive: 0x281542,
    emissiveIntensity: 0.75,
    roughness: 0.24,
    metalness: 0.48
  });
  const benchLegMat = new THREE.MeshStandardMaterial({
    color: 0x130820,
    emissive: 0x10061c,
    emissiveIntensity: 0.5,
    roughness: 0.4
  });
  [-2.55, 2.55].forEach((bx) => {
    const bench = new THREE.Group();
    const top = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.13, 0.78), benchTopMat);
    top.position.set(0, 0.46, 0);
    bench.add(top);

    const legL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.46, 0.68), benchLegMat);
    legL.position.set(-0.92, 0.23, 0);
    bench.add(legL);

    const legR = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.46, 0.68), benchLegMat);
    legR.position.set(0.92, 0.23, 0);
    bench.add(legR);

    bench.position.set(bx, -1.78, 0.55);
    bench.rotation.y = bx < 0 ? 0.26 : -0.26;
    galleryGroup.add(bench);
  });

  // 5. Overhead Track-Light Rails, Soft Feathered Spotlight Washes & Gallery Lights
  const railMat = new THREE.MeshBasicMaterial({ color: 0x1e1032 });
  const bulbMat = new THREE.MeshBasicMaterial({ color: 0xf7efff });
  const spotMat = createSoftSpotlightMaterial();

  [-3.8, 3.8].forEach((rx) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 9), railMat);
    rail.position.set(rx, 2.55, -1.5);
    galleryGroup.add(rail);

    for (let rz = -3.4; rz <= 1.2; rz += 1.45) {
      const fixture = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 10), bulbMat);
      fixture.position.set(rx, 2.48, rz);
      galleryGroup.add(fixture);
    }
  });

  const galleryKeyLight = new THREE.DirectionalLight(0xe9d5ff, 2.2);
  galleryKeyLight.position.set(0, 5, 2);
  galleryGroup.add(galleryKeyLight);

  // 6. Three Side-by-Side Luminous Gallery Screens + Flat Floor Reflections + Soft Spotlight Glow
  const screenPivot = new THREE.Group();
  galleryGroup.add(screenPivot);

  const screens = [];
  const reflections = [];
  const screenGeo = createCurvedScreenGeo(3.05, 1.9, 0.08);
  const screenPositions = [
    { x: -3.3, z: -2.55, ry: 0.14 },
    { x: 0.0, z: -2.9, ry: 0.0 },
    { x: 3.3, z: -2.55, ry: -0.14 }
  ];

  screenPositions.forEach((cfg) => {
    // Soft feathered downward spotlight wash behind each screen
    const spotWash = new THREE.Mesh(new THREE.PlaneGeometry(3.5, 4.4), spotMat);
    spotWash.position.set(cfg.x, 0.72, cfg.z - 0.18);
    spotWash.rotation.y = cfg.ry;
    screenPivot.add(spotWash);

    // Main bright gallery screen
    const sMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const sMesh = new THREE.Mesh(screenGeo, sMat);
    sMesh.position.set(cfg.x, 0.34, cfg.z);
    sMesh.rotation.y = cfg.ry;
    screenPivot.add(sMesh);
    screens.push(sMesh);

    // Real perspective reflection lying FLAT on the glossy gallery floor!
    const reflGeo = new THREE.PlaneGeometry(2.9, 2.1);
    const rMat = new THREE.MeshBasicMaterial({
      color: 0xc4a8ee,
      transparent: true,
      opacity: 0.2,
      depthWrite: false
    });
    const rMesh = new THREE.Mesh(reflGeo, rMat);
    rMesh.rotation.x = -Math.PI / 2;
    rMesh.position.set(cfg.x, -1.76, cfg.z + 1.25);
    screenPivot.add(rMesh);
    reflections.push(rMesh);
  });

  let activeProjectIndex = 0;
  let smoothIndex = 0;
  let focusedScreen = 1;

  function loadProjectIntoGallery(projectIdx, onThumbsReady) {
    activeProjectIndex = projectIdx;
    const project = PROJECTS[projectIdx];
    const thumbUrls = new Array(4).fill('');

    [0, 1, 2].forEach((slot) => {
      const { texture, canvas } = createProjectTexture(project, slot, (dataUrl) => {
        thumbUrls[slot] = dataUrl;
        if (onThumbsReady) onThumbsReady(thumbUrls);
      });
      if (screens[slot].material.map) screens[slot].material.map.dispose();
      screens[slot].material.map = texture;
      screens[slot].material.needsUpdate = true;

      reflections[slot].material.map = texture;
      reflections[slot].material.needsUpdate = true;
      thumbUrls[slot] = canvas.toDataURL('image/jpeg', 0.6);
    });

    const { canvas: c4 } = createProjectTexture(project, 3, (dataUrl) => {
      thumbUrls[3] = dataUrl;
      if (onThumbsReady) onThumbsReady(thumbUrls);
    });
    thumbUrls[3] = c4.toDataURL('image/jpeg', 0.6);
    if (onThumbsReady) onThumbsReady(thumbUrls);
  }

  function setGalleryMode(enabled, projectIdx = 0, onThumbsReady = null) {
    helixGroup.visible = !enabled;
    galleryGroup.visible = enabled;
    if (enabled) {
      focusedScreen = 1;
      loadProjectIntoGallery(projectIdx, onThumbsReady);
    }
  }

  function setFocusedScreen(idx) {
    focusedScreen = idx === 3 ? 1 : idx;
  }

  function update(time, mouse, targetPortalIndex) {
    smoothIndex += (targetPortalIndex - smoothIndex) * 0.1;

    if (helixGroup.visible) {
      wallTex.offset.y = (time * 0.015 + smoothIndex * 0.12) % 1;

      cards.forEach((card, idx) => {
        const d = idx - smoothIndex;
        const absD = Math.abs(d);

        // Nudge active card +0.32 right so SELECTED WORK on the left has crisp breathing room!
        const x = 0.32 + d * 2.75 + Math.sin(d * 0.9) * 0.32;
        const y = -d * 2.55 + Math.sin(time * 1.4 + idx) * 0.035;
        const z = 0.5 - absD * 2.35;

        card.position.set(x, y, z);
        card.rotation.y = -d * 0.42 + mouse.x * (absD < 0.4 ? 0.08 : 0.02);
        card.rotation.x = d * 0.18 - mouse.y * (absD < 0.4 ? 0.06 : 0.01);
        card.rotation.z = -d * 0.34;

        const scale = THREE.MathUtils.clamp(1.0 - absD * 0.18, 0.58, 1.0);
        card.scale.setScalar(scale);
        card.visible = absD < 2.2;
      });
    }

    if (galleryGroup.visible) {
      const targetPanX = (focusedScreen - 1) * -1.4 - mouse.x * 0.34;
      const targetPanY = mouse.y * 0.14;
      screenPivot.position.x += (targetPanX - screenPivot.position.x) * 0.08;
      screenPivot.position.y += (targetPanY - screenPivot.position.y) * 0.08;
      galleryGroup.rotation.y += (mouse.x * 0.04 - galleryGroup.rotation.y) * 0.06;
    }
  }

  return {
    group,
    cards,
    setGalleryMode,
    setFocusedScreen,
    getActiveProjectIndex: () => activeProjectIndex,
    update
  };
}
