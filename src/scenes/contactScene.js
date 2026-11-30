import * as THREE from 'three';

export function createContactGroup() {
  const group = new THREE.Group();

  // 1. Volumetric Depth-Displaced Backplate + High-Density 3D LiDAR Point-Cloud Record Shop
  const shopPivot = new THREE.Group();
  group.add(shopPivot);

  let pointsMesh = null;
  let dustMesh = null;
  let basePositions = null;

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
  dustMesh = new THREE.Points(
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

  // Sample /record-shop.jpg into a true 3D one-point-perspective room depth cloud!
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.src = '/record-shop.jpg';
  img.onload = () => {
    // 1A. Subtle depth-displaced translucent tunnel mesh underneath so there are zero empty black gaps
    const tex = new THREE.Texture(img);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;

    const meshGeo = new THREE.PlaneGeometry(11.6, 6.5, 96, 54);
    const mPos = meshGeo.attributes.position;
    for (let i = 0; i < mPos.count; i++) {
      const x = mPos.getX(i);
      const y = mPos.getY(i);
      const nx = x / 5.8;
      const ny = y / 3.25;
      // One-point perspective corridor depth: edges & lower aisle come forward, center back recedes!
      const wallForward = Math.pow(Math.abs(nx), 1.65) * 3.4;
      const floorForward = ny < -0.1 ? Math.pow((-ny - 0.1) / 0.9, 1.4) * 3.2 : 0;
      const ceilForward = ny > 0.35 ? Math.pow((ny - 0.35) / 0.65, 1.5) * 2.2 : 0;
      const z = -4.2 + Math.max(wallForward, floorForward, ceilForward);
      mPos.setZ(i, z);
    }
    meshGeo.computeVertexNormals();

    const underMesh = new THREE.Mesh(
      meshGeo,
      new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        opacity: 0.56
      })
    );
    shopPivot.add(underMesh);

    // 1B. 24,000+ Glowing Depth-Projected 3D Point-Cloud / LiDAR Splats!
    const W = 200;
    const H = 116;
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

        // Perspective corridor 3D projection
        const wallForward = Math.pow(Math.abs(nx), 1.65) * 3.45;
        const floorForward = ny < -0.1 ? Math.pow((-ny - 0.1) / 0.9, 1.4) * 3.25 : 0;
        const ceilForward = ny > 0.35 ? Math.pow((ny - 0.35) / 0.65, 1.5) * 2.25 : 0;
        const z = -4.15 + Math.max(wallForward, floorForward, ceilForward) + lum * 0.24;

        // Slight organic LiDAR jitter so it feels like a real volumetric scan
        const jx = (Math.random() - 0.5) * 0.035;
        const jy = (Math.random() - 0.5) * 0.035;
        pts.push(nx * 5.8 + jx, ny * 3.25 + jy, z);

        // Phosphor Emerald / Mint / Cyan-Green LiDAR grading matching T-DWAG
        const lumBoost = Math.pow(lum, 0.85);
        const nr = Math.min(1.0, lumBoost * 0.24 + (r > 0.55 ? 0.08 : 0.01));
        const ng = Math.min(1.0, lumBoost * 1.18 + 0.08);
        const nb = Math.min(1.0, lumBoost * 0.56 + 0.04);
        cols.push(nr, ng, nb);
      }
    }

    basePositions = new Float32Array(pts);
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pts), 3));
    pGeo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));

    const pMat = new THREE.PointsMaterial({
      size: 0.072,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
      depthWrite: false
    });

    pointsMesh = new THREE.Points(pGeo, pMat);
    shopPivot.add(pointsMesh);
  };

  function update(time, mouse) {
    // Immersive one-point-perspective room parallax when moving cursor
    const targetRotY = -mouse.x * 0.16 + Math.sin(time * 0.35) * 0.025;
    const targetRotX = mouse.y * 0.09 + Math.cos(time * 0.28) * 0.015;
    const targetPosX = -mouse.x * 0.45;
    const targetPosY = -mouse.y * 0.22;

    shopPivot.rotation.y += (targetRotY - shopPivot.rotation.y) * 0.06;
    shopPivot.rotation.x += (targetRotX - shopPivot.rotation.x) * 0.06;
    shopPivot.position.x += (targetPosX - shopPivot.position.x) * 0.06;
    shopPivot.position.y += (targetPosY - shopPivot.position.y) * 0.06;

    // Gentle drift on floating neon dust motes
    dustMesh.rotation.z = time * 0.03;
    dustMesh.position.y = Math.sin(time * 0.6) * 0.12;
  }

  return { group, update };
}
