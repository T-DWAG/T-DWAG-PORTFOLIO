import * as THREE from 'three';
import { PROJECTS, createProjectTexture, createProjectBackTexture } from '../projects.js';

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

  ctx.fillStyle = 'rgba(20, 88, 50, 0.14)';
  ctx.font = '500 22px "JetBrains Mono", monospace';
  const lines = [
    '[01] EINO OBSERVABILITY // NON-INVASIVE GO CALLBACK TRACING',
    'SHADER_PASS: PHOSPHOR_CRT_SIGNAL // BARREL_CURVATURE: 0.095',
    '[02] GO-ZERO SHORTLINK // SINGLEFLIGHT + BLOOM + BASE62',
    'PORTAL_HELIX // SNAP_ONE_PER_SCROLL // THREE.WEBGLRENDERER',
    '[03] REMOTE PARCEL GIS // YOLO INSTANCE SEGMENTATION',
    'T-DWAG // CHENGDU // THE LAST MILE OF AI IS ENGINEERING',
    '[04] T-DWAG PORTFOLIO // CRT BOOT + HELIX + GALLERY + MOSS',
    '[05] AGRI-OCR PIPELINE // VLM CROP + PIEXIF + ZHANG-SUEN TLS',
    'POINT_CLOUD_LOUNGE // LIDAR_DEPTH_FIELD // 24000_PTS'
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
        // Architectural dark concrete barrel-vaulted ribs + ceiling bounce light
        float rib = smoothstep(0.0, 0.14, abs(fract(vUv.y * 14.0) - 0.5));
        float fineGrain = hash(floor(vUv * vec2(180.0, 110.0))) * 0.022;

        vec3 baseVault = vec3(0.008, 0.02, 0.013) * (0.82 + 0.18 * rib) + fineGrain;

        // Upward museum bounce light above the 3 track spotlights + side rail grazing light
        float spot1 = exp(-pow((vUv.x - 0.30) * 8.0, 2.0));
        float spot2 = exp(-pow((vUv.x - 0.50) * 8.0, 2.0));
        float spot3 = exp(-pow((vUv.x - 0.70) * 8.0, 2.0));
        float railL = exp(-pow((vUv.x - 0.18) * 14.0, 2.0)) * 0.45;
        float railR = exp(-pow((vUv.x - 0.82) * 14.0, 2.0)) * 0.45;
        float archFade = smoothstep(0.05, 0.5, vUv.y) * smoothstep(0.96, 0.3, vUv.y);

        vec3 lightTint = vec3(0.11, 0.38, 0.22);
        vec3 col = baseVault + lightTint * (spot1 + spot2 + spot3 + railL + railR) * archFade * 0.62;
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
        // Parabolic museum spotlight cone: crisp bright source at top, soft atmospheric wash down the wall
        float topY = 1.0 - vUv.y;
        float spread = mix(0.05, 0.46, pow(topY, 0.85));
        float dx = abs(vUv.x - 0.5) / spread;
        float radial = exp(-dx * dx * 2.2);
        float vertical = smoothstep(0.0, 0.08, topY) * smoothstep(1.0, 0.15, topY);
        float hotCore = exp(-dx * dx * 8.0) * exp(-topY * 5.0) * 0.45;
        float glow = radial * vertical * 0.28 + hotCore;
        vec3 col = mix(vec3(0.14, 0.68, 0.36), vec3(0.86, 0.98, 0.9), smoothstep(0.55, 0.0, topY));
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

  // 8 Floating 3D Project Portals with #1 Jelly-Bend Shader & #5 Focus-to-Mute
  const cards = [];
  const cardGeo = createCurvedScreenGeo(3.25, 2.05, 0.15);
  const SPIRAL_SLOTS = PROJECTS.length * 2;

  for (let slot = 0; slot < SPIRAL_SLOTS; slot++) {
    const idx = slot % PROJECTS.length;
    const project = PROJECTS[idx];
    const screenSlot = slot < PROJECTS.length ? 1 : 2;
    // 螺旋卡片在屏幕上只有几百像素宽：用 1024×640，显存和首次上传量省 4 倍（灯箱/HD 仍用 2048×1280）
    const { texture } = createProjectTexture(project, screenSlot, null, { width: 1024, height: 640 });
    const backTexture = createProjectBackTexture(project);
    const mat = new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      transparent: true,
      uniforms: {
        uMap: { value: texture },
        uBackMap: { value: backTexture },
        uVelocity: { value: 0.0 },
        uFocus: { value: 0.0 },
        uOpacity: { value: 1.0 }
      },
      vertexShader: /* glsl */ `
        uniform float uVelocity;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 p = position;
          // #1 Velocity Jelly-Bend: ribbon flex & shear during scroll momentum
          float arc = sin(uv.y * 3.14159265);
          p.z += arc * uVelocity * 0.42;
          p.y += (uv.x - 0.5) * uVelocity * 0.24;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform sampler2D uMap;
        uniform sampler2D uBackMap;
        uniform float uFocus;
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          // #4 Double-sided frosted acrylic backplate when viewing back face (un-mirrored!)
          vec4 tex = gl_FrontFacing
            ? texture2D(uMap, vUv)
            : texture2D(uBackMap, vec2(1.0 - vUv.x, vUv.y));
          float alphaMul = gl_FrontFacing ? 1.0 : 0.9;
          // #5 Focus-to-Mute: desaturate + softly veil distant cards into mint CRT atmosphere
          float lum = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
          vec3 muted = mix(tex.rgb, vec3(lum), uFocus * 0.55);
          vec3 fogMint = vec3(0.91, 0.96, 0.93);
          vec3 finalCol = mix(muted, fogMint, uFocus * 0.46);
          gl_FragColor = vec4(finalCol, tex.a * uOpacity * alphaMul);
        }
      `
    });
    const mesh = new THREE.Mesh(cardGeo, mat);
    mesh.userData = { projectIndex: idx, project, slot };

    const shadowGeo = createCurvedScreenGeo(3.35, 2.15, 0.15);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x062114,
      transparent: true,
      opacity: 0.12
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.position.set(0.05, -0.07, -0.06);
    mesh.add(shadowMesh);

    helixGroup.add(mesh);
    cards.push(mesh);
  }

  // ==============================================================
  // 2B. MINIMALIST DARK GALLERY VOID + SUSPENDED TRACK RIG (OPTION B)
  // ==============================================================
  const galleryGroup = new THREE.Group();
  galleryGroup.visible = false;
  group.add(galleryGroup);

  // 1. Textured Dark Architectural Back Wall (positioned at z = -3.05 so screens mount cleanly onto it!)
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
        // Subtle architectural panel seams + parabolic wall-washer light pools aligned behind the 3 screens
        float seam = smoothstep(0.0, 0.012, abs(fract(vUv.x * 12.0) - 0.5));
        float pool1 = exp(-pow((vUv.x - 0.314) * 7.8, 2.0)) * exp(-pow((vUv.y - 0.58) * 2.2, 2.0));
        float pool2 = exp(-pow((vUv.x - 0.500) * 7.8, 2.0)) * exp(-pow((vUv.y - 0.58) * 2.2, 2.0));
        float pool3 = exp(-pow((vUv.x - 0.686) * 7.8, 2.0)) * exp(-pow((vUv.y - 0.58) * 2.2, 2.0));
        // Top fade into infinite dark void (#03100a)
        float topVoid = smoothstep(1.0, 0.72, vUv.y);
        vec3 base = vec3(0.008, 0.022, 0.014) * (0.9 + 0.1 * seam);
        vec3 halo = vec3(0.11, 0.38, 0.22) * (pool1 + pool2 + pool3) * 0.65;
        vec3 col = mix(vec3(0.012, 0.062, 0.039), base + halo, topVoid);
        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
  const backWall = new THREE.Mesh(new THREE.PlaneGeometry(18, 7.6), backWallMat);
  backWall.position.set(0, 0.65, -3.05);
  galleryGroup.add(backWall);

  // 2. Glossy Dark Terrazzo Floor with 3 spotlight pools + natural fade into dark void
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
        float poolL = exp(-pow((vUv.x - 0.314) * 7.8, 2.0)) * exp(-pow((vUv.y - 0.55) * 5.2, 2.0));
        float poolC = exp(-pow((vUv.x - 0.500) * 7.8, 2.0)) * exp(-pow((vUv.y - 0.55) * 5.2, 2.0));
        float poolR = exp(-pow((vUv.x - 0.686) * 7.8, 2.0)) * exp(-pow((vUv.y - 0.55) * 5.2, 2.0));
        float aisle = exp(-pow((vUv.x - 0.5) * 2.5, 2.0)) * smoothstep(0.02, 0.65, vUv.y);
        vec3 base = vec3(0.007, 0.02, 0.013);
        vec3 sheen = vec3(0.10, 0.36, 0.21) * ((poolL + poolC + poolR) * 0.62 + aisle * 0.2);
        gl_FragColor = vec4(base + sheen, 1.0);
      }
    `
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(18, 12), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, -1.78, -0.8);
  galleryGroup.add(floor);

  // 3. Two Architectural Museum Benches + Grounded Contact AO Shadows
  const benchTopMat = new THREE.MeshStandardMaterial({
    color: 0x12261b,
    emissive: 0x071a10,
    emissiveIntensity: 0.45,
    roughness: 0.32,
    metalness: 0.38
  });
  const benchLegMat = new THREE.MeshStandardMaterial({
    color: 0x07140d,
    roughness: 0.5
  });
  const contactShadowMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float d = length(vec2(p.x * 0.88, p.y * 1.45));
        float alpha = smoothstep(1.0, 0.15, d) * 0.72;
        gl_FragColor = vec4(0.005, 0.015, 0.01, alpha);
      }
    `
  });

  [-2.55, 2.55].forEach((bx) => {
    const bench = new THREE.Group();
    const top = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.12, 0.76), benchTopMat);
    top.position.set(0, 0.46, 0);
    bench.add(top);

    const legL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.46, 0.64), benchLegMat);
    legL.position.set(-0.92, 0.23, 0);
    bench.add(legL);

    const legR = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.46, 0.64), benchLegMat);
    legR.position.set(0.92, 0.23, 0);
    bench.add(legR);

    // Soft contact AO shadow grounding the bench onto the terrazzo floor
    const aoShadow = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 1.35), contactShadowMat);
    aoShadow.rotation.x = -Math.PI / 2;
    aoShadow.position.set(0, 0.015, 0);
    bench.add(aoShadow);

    bench.position.set(bx, -1.78, 0.55);
    bench.rotation.y = bx < 0 ? 0.24 : -0.24;
    galleryGroup.add(bench);
  });

  // 4. Suspended Matte-Black Track-Light Rig + 3 Aligned Cylindrical Spotlight Cans
  const rigMat = new THREE.MeshStandardMaterial({ color: 0x0b120e, roughness: 0.45, metalness: 0.65 });
  const lensMat = new THREE.MeshBasicMaterial({ color: 0xeafff2 });
  const spotMat = createSoftSpotlightMaterial();

  const trackBar = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.055, 0.075), rigMat);
  trackBar.position.set(0, 2.38, -1.95);
  galleryGroup.add(trackBar);

  [-3.8, 0, 3.8].forEach((hx) => {
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 2.4, 8), rigMat);
    rod.position.set(hx, 3.58, -1.95);
    galleryGroup.add(rod);
  });

  [-3.35, 0, 3.35].forEach((sx) => {
    const canGroup = new THREE.Group();
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.14, 8), rigMat);
    stem.position.set(0, 0.07, 0);
    canGroup.add(stem);

    const can = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.095, 0.24, 16), rigMat);
    can.rotation.x = 0.48; // Aimed cleanly down at the wall-mounted screen!
    can.position.set(0, -0.02, -0.04);
    canGroup.add(can);

    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.078, 16), lensMat);
    lens.rotation.x = Math.PI / 2 + 0.48;
    lens.position.set(0, -0.12, -0.10);
    canGroup.add(lens);

    canGroup.position.set(sx, 2.34, -1.95);
    galleryGroup.add(canGroup);
  });

  const galleryKeyLight = new THREE.DirectionalLight(0xd6f5e1, 2.0);
  galleryKeyLight.position.set(0, 4.5, 2.5);
  galleryGroup.add(galleryKeyLight);

  // 5. Three Wall-Mounted Physical Museum Lightboxes + Glass Sheen + Floor Reflections
  const screenPivot = new THREE.Group();
  galleryGroup.add(screenPivot);

  const screens = [];
  const reflections = [];
  const chassisMat = new THREE.MeshStandardMaterial({
    color: 0x0a140f,
    roughness: 0.35,
    metalness: 0.6
  });
  const wallShadowMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vec2 d = abs(vUv - 0.5) * 2.0;
        float edge = smoothstep(1.0, 0.78, max(d.x, d.y));
        gl_FragColor = vec4(0.002, 0.008, 0.005, edge * 0.72);
      }
    `
  });
  const glassGlareMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        float diag = smoothstep(0.55, 0.0, abs((vUv.x * 0.7 + vUv.y * 0.9) - 0.92));
        gl_FragColor = vec4(0.75, 0.96, 0.85, diag * 0.045);
      }
    `
  });

  const screenGeo = createCurvedScreenGeo(3.05, 1.9, 0.0);
  const MAX_SLOTS = Math.max(3, ...PROJECTS.map((p) => (p.screens ? p.screens.length : 0)));
  const SLOT_SPACING = 3.35;
  const slotGroups = [];

  for (let slotIdx = 0; slotIdx < MAX_SLOTS; slotIdx++) {
    const slotGroup = new THREE.Group();

    // Wall-mount drop shadow on concrete backWall (z = -3.03)
    const dropShadow = new THREE.Mesh(new THREE.PlaneGeometry(3.55, 2.38), wallShadowMat);
    dropShadow.position.set(0, 0.28, -3.03);
    slotGroup.add(dropShadow);

    // Soft feathered downward spotlight wash aligned from the track can onto the wall
    const spotWash = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 4.6), spotMat);
    spotWash.position.set(0, 0.72, -3.01);
    slotGroup.add(spotWash);

    // Physical anodized obsidian-metal lightbox chassis (real 3D thickness!)
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(3.16, 2.01, 0.14), chassisMat);
    chassis.position.set(0, 0.34, -2.96);
    slotGroup.add(chassis);

    // Main luminous gallery display face
    const sMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const sMesh = new THREE.Mesh(screenGeo, sMat);
    sMesh.position.set(0, 0.34, -2.88);
    sMesh.userData = { gallerySlot: slotIdx };
    slotGroup.add(sMesh);
    screens.push(sMesh);

    // Subtle museum glass diagonal glare overlay
    const glare = new THREE.Mesh(screenGeo, glassGlareMat);
    glare.position.set(0, 0.34, -2.876);
    slotGroup.add(glare);

    // Real perspective reflection lying FLAT on the glossy gallery floor
    const reflGeo = new THREE.PlaneGeometry(2.95, 2.2);
    const rMat = new THREE.MeshBasicMaterial({
      color: 0xb6e8cc,
      transparent: true,
      opacity: 0.24,
      depthWrite: false
    });
    const rMesh = new THREE.Mesh(reflGeo, rMat);
    rMesh.rotation.x = -Math.PI / 2;
    rMesh.position.set(0, -1.76, -1.63);
    slotGroup.add(rMesh);
    reflections.push(rMesh);

    screenPivot.add(slotGroup);
    slotGroups.push(slotGroup);
  }

  let activeProjectIndex = 0;
  let smoothIndex = 0;
  let smoothVelocity = 0;
  let dollyKick = 0;
  let smoothAvoid = 0;
  let focusedScreen = -1; // -1 = wide museum overview; 0..visualSlots-1 zoom into that page
  let visualSlots = 3; // number of pages (and wall screens) for the active project
  const screenCanvases = new Array(MAX_SLOTS).fill(null);
  const screenDataUrlCache = new Array(MAX_SLOTS).fill(null);

  function getScreenDataUrl(slot) {
    if (slot < 0 || slot >= visualSlots) return null;
    const canvas = screenCanvases[slot];
    if (!canvas) return null;
    if (!screenDataUrlCache[slot]) {
      screenDataUrlCache[slot] = canvas.toDataURL('image/png');
    }
    return screenDataUrlCache[slot];
  }

  function loadProjectIntoGallery(projectIdx, onThumbsReady) {
    activeProjectIndex = projectIdx;
    const project = PROJECTS[projectIdx];
    const count = project.screens.length;
    visualSlots = count;
    const thumbUrls = new Array(count).fill('');
    screenDataUrlCache.fill(null);

    // 页面数量 = 墙面屏幕数量 = 缩略图数量 = 灯箱页数，一一对应
    slotGroups.forEach((g, i) => {
      g.visible = i < count;
      g.position.x = (i - (count - 1) / 2) * SLOT_SPACING;
    });

    for (let slot = 0; slot < count; slot++) {
      const { texture, canvas } = createProjectTexture(project, slot, (dataUrl) => {
        screenDataUrlCache[slot] = null;
        thumbUrls[slot] = dataUrl;
        if (onThumbsReady) onThumbsReady(thumbUrls);
      });
      screenCanvases[slot] = canvas;
      if (screens[slot].material.map) screens[slot].material.map.dispose();
      screens[slot].material.map = texture;
      screens[slot].material.needsUpdate = true;

      reflections[slot].material.map = texture;
      reflections[slot].material.needsUpdate = true;
      thumbUrls[slot] = canvas.toDataURL('image/jpeg', 0.6);
    }
    if (onThumbsReady) onThumbsReady(thumbUrls);
  }

  function setGalleryMode(enabled, projectIdx = 0, onThumbsReady = null) {
    helixGroup.visible = !enabled;
    galleryGroup.visible = enabled;
    if (enabled) {
      focusedScreen = -1; // Start with dramatic wide museum overview
      loadProjectIntoGallery(projectIdx, onThumbsReady);
    }
  }

  function setFocusedScreen(idx) {
    // 0..count-1 zoom into that page; anything else = wide museum overview
    focusedScreen = idx >= 0 && idx < visualSlots ? idx : -1;
  }

  function update(time, mouse, targetPortalIndex, mossOpen = false) {
    const prevIndex = smoothIndex;
    smoothIndex += (targetPortalIndex - smoothIndex) * 0.095;
    const rawVel = (smoothIndex - prevIndex) * 14.0;
    smoothVelocity += (THREE.MathUtils.clamp(rawVel, -1.4, 1.4) - smoothVelocity) * 0.18;
    smoothAvoid += ((mossOpen ? 1.0 : 0.0) - smoothAvoid) * 0.09;

    // #3 Scroll Dolly Kick: pull back slightly during scroll momentum to reveal the full 3D spiral
    const targetDolly = -Math.min(0.95, Math.abs(targetPortalIndex - smoothIndex) * 0.92) - smoothAvoid * 0.55;
    dollyKick += (targetDolly - dollyKick) * 0.1;

    if (helixGroup.visible) {
      helixGroup.position.z = dollyKick;
      wallTex.offset.y = (time * 0.015 + smoothIndex * 0.12) % 1;

      // Shift helix center left & pull back slightly when MOSS drawer is open so cards sit cleanly between rails
      const axisX = 0.38 - smoothAvoid * 0.85;
      const axisZ = -3.65 - smoothAvoid * 0.65;
      const radius = 4.35;
      const turnAngle = 0.78;
      const spacingY = 2.18;

      cards.forEach((card, slot) => {
        let d = slot - smoothIndex;
        if (d > SPIRAL_SLOTS / 2) d -= SPIRAL_SLOTS;
        if (d < -SPIRAL_SLOTS / 2) d += SPIRAL_SLOTS;
        const absD = Math.abs(d);

        const theta = d * turnAngle;
        const x = axisX + Math.sin(theta) * radius;
        const z = axisZ + Math.cos(theta) * radius;
        const y = -d * spacingY + Math.sin(time * 1.4 + slot) * 0.03;

        card.position.set(x, y, z);
        card.lookAt(axisX, y, axisZ);
        card.rotateY(Math.PI);

        if (absD < 0.45) {
          card.rotation.y += mouse.x * 0.09;
          card.rotation.x -= mouse.y * 0.06;
        }

        const scale = THREE.MathUtils.clamp(1.06 - absD * 0.16, 0.45, 1.06);
        card.scale.setScalar(scale);

        const opacity = THREE.MathUtils.clamp(1.0 - Math.max(0, absD - 0.35) * 0.28, 0.28, 1.0);
        const focusMuted = THREE.MathUtils.clamp((absD - 0.25) / 1.5, 0.0, 1.0);

        card.material.uniforms.uVelocity.value = smoothVelocity;
        card.material.uniforms.uFocus.value = focusMuted;
        card.material.uniforms.uOpacity.value = opacity;
        card.material.depthWrite = absD < 0.35;
        card.renderOrder = Math.round((10 - absD) * 10);
        card.visible = absD < 3.1;
      });
    }

    if (galleryGroup.visible) {
      // Keep screens parallel to viewport; pull closer when inspecting a single screen so diagrams stay legible!
      screenPivot.position.set(0, 0, 0);
      const isOverview = focusedScreen < 0;
      const avoidShiftX = isOverview ? -2.2 * smoothAvoid : -1.2 * smoothAvoid;
      const avoidPullZ = isOverview ? -2.25 * smoothAvoid : -1.25 * smoothAvoid;
      // 总览时按页面数量自适应拉远，保证墙上所有页都在画面内
      const halfSpan = ((visualSlots - 1) / 2) * SLOT_SPACING + 3.05 / 2;
      const aspect = window.innerWidth / Math.max(1, window.innerHeight);
      const neededDist = (halfSpan + 0.55) / (Math.tan(THREE.MathUtils.degToRad(46 / 2)) * aspect);
      const overviewZ = Math.min(0, 9.08 - neededDist);
      const slotX = (focusedScreen - (visualSlots - 1) / 2) * SLOT_SPACING;
      const targetX = (isOverview ? -mouse.x * 0.34 : -slotX - mouse.x * 0.06) + avoidShiftX;
      const targetY = isOverview ? mouse.y * 0.14 : 0.04 + mouse.y * 0.04;
      const targetZ = (isOverview ? overviewZ : 4.55) + avoidPullZ;
      const targetRotY = isOverview ? mouse.x * 0.04 : 0.0;

      galleryGroup.position.x += (targetX - galleryGroup.position.x) * 0.085;
      galleryGroup.position.y += (targetY - galleryGroup.position.y) * 0.085;
      galleryGroup.position.z += (targetZ - galleryGroup.position.z) * 0.085;
      galleryGroup.rotation.y += (targetRotY - galleryGroup.rotation.y) * 0.08;
    }
  }

  return {
    group,
    cards,
    screens,
    setGalleryMode,
    setFocusedScreen,
    getFocusedScreen: () => focusedScreen,
    getScreenCount: () => visualSlots,
    getActiveProjectIndex: () => activeProjectIndex,
    getScreenDataUrl,
    update
  };
}
