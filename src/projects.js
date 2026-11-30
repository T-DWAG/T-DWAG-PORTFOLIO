import * as THREE from 'three';

export const PROJECTS = [
  {
    id: 'vela-skin',
    indexLabel: '[01]',
    title: 'VELA SKIN',
    brandMark: 'V E L A',
    navItems: ['SKINCARE', 'ABOUT', 'JOURNAL'],
    theme: 'light',
    bgHex: '#efeaf8',
    inkHex: '#2c1e42',
    mutedHex: '#6c5a88',
    accentHex: '#8b5cf6',
    heroImg: '/vela-hero.jpg',
    detailImg: '/vela-serum.jpg',
    roleLines: ['DESIGN', 'DEVELOPMENT', 'MOTION'],
    info: 'CALM SKINCARE LABEL FOR SENSITIVE SKIN, BUILT AROUND SLOW RITUALS, SOFT BOTANICAL TEXTURES AND HONEST INGREDIENT STORIES.',
    screens: [
      {
        type: 'lineup',
        kicker: 'COLLECTION // 01',
        headingLines: ['Skincare essentials', 'for everyday balance.'],
        body: 'Three daily botanical formulas cold-pressed for calm barrier repair.',
        cta: 'VIEW RITUAL',
        img: '/vela-hero.jpg'
      },
      {
        type: 'hero',
        kicker: '',
        headingLines: ['Pure care', 'for real skin.'],
        body: 'Scientifically conscious skincare for a calmer, healthier tomorrow.',
        cta: 'EXPLORE',
        img: '/vela-hero.jpg'
      },
      {
        type: 'detail',
        kicker: 'SERUM',
        headingLines: ['Radiant', 'Serum'],
        sub: 'Brightens. Calms. Restores.',
        bullets: ['HYALURONIC ACID', 'NIACINAMIDE 5%', 'BLUE TANSY OIL', 'LAVENDER DISTILLATE'],
        cta: 'ADD TO BAG   $68',
        img: '/vela-serum.jpg'
      },
      {
        type: 'journal',
        kicker: 'JOURNAL // 04',
        headingLines: ['Slow Rituals', '& Botanical Craft'],
        body: 'Inside our violet-glass apothecary studio in Grasse, France.',
        cta: 'READ STORY',
        img: '/vela-serum.jpg'
      }
    ]
  },
  {
    id: 'loophaus-synths',
    indexLabel: '[02]',
    title: 'LOOPHAUS SYNTHS',
    brandMark: 'LOOPHAUS',
    navItems: ['MODULAR', 'PATCHES', 'SPECS'],
    theme: 'dark',
    bgHex: '#12091f',
    inkHex: '#f5eeff',
    mutedHex: '#b4a0d6',
    accentHex: '#e879f9',
    heroImg: '/loophaus.jpg',
    detailImg: '/loophaus.jpg',
    roleLines: ['ART DIRECTION', 'WEBGL AUDIO', 'DESIGN'],
    info: 'BOUTIQUE ANALOG MODULAR SYNTHESIZER STUDIO IN BERLIN CRAFTING TACTILE DESKTOP INSTRUMENTS AND BROWSER PATCH ARCHIVES.',
    screens: [
      {
        type: 'lineup',
        kicker: 'SERIES // LH-04',
        headingLines: ['Tactile analog', 'sound sculpture.'],
        body: 'Six-voice discrete VCO architecture housed in milled violet aluminum.',
        cta: 'LISTEN DEMOS',
        img: '/loophaus.jpg'
      },
      {
        type: 'hero',
        kicker: '',
        headingLines: ['Analog warmth,', 'infinite patch.'],
        body: 'Precision-engineered modular desktop synths for live performers.',
        cta: 'EXPLORE',
        img: '/loophaus.jpg'
      },
      {
        type: 'detail',
        kicker: 'HARDWARE',
        headingLines: ['LH-04', 'Console'],
        sub: '6-Voice Polyphonic Modular.',
        bullets: ['DUAL ANALOG FILTERS', 'OLED OSCILLOSCOPE', '32 PATCH POINTS', 'MIDI + CV SYNC'],
        cta: 'PRE-ORDER   €890',
        img: '/loophaus.jpg'
      },
      {
        type: 'journal',
        kicker: 'STUDIO // BERLIN',
        headingLines: ['Patch Library', '& Oscillators'],
        body: 'Interactive WebAudio patch explorer with real-time CRT waveforms.',
        cta: 'OPEN SYNTH',
        img: '/loophaus.jpg'
      }
    ]
  },
  {
    id: 'gallery-nine',
    indexLabel: '[03]',
    title: 'GALLERY NINE',
    brandMark: 'GALLERY NINE',
    navItems: ['EXHIBITIONS', 'ARTISTS', 'ABOUT'],
    theme: 'light',
    bgHex: '#eae6f4',
    inkHex: '#1b112c',
    mutedHex: '#62527e',
    accentHex: '#7c3aed',
    heroImg: '/gallery-nine.jpg',
    detailImg: '/gallery-nine.jpg',
    roleLines: ['CREATIVE DEV', '3D SPATIAL', 'MOTION'],
    info: 'CONTEMPORARY DIGITAL EXHIBITION SPACE CURATING LIGHT MONOLITHS, SPATIAL SOUND AND GENERATIVE ARCHITECTURE IN PARIS.',
    screens: [
      {
        type: 'lineup',
        kicker: 'ARCHIVE // 2025',
        headingLines: ['Light, concrete', 'and quiet space.'],
        body: 'Nine architectural rooms dedicated to post-digital light sculpture.',
        cta: 'VISIT ROOMS',
        img: '/gallery-nine.jpg'
      },
      {
        type: 'hero',
        kicker: '',
        headingLines: ['The Violet', 'Between.'],
        body: 'Apr 12 – May 26, 2025 · Rue de Turenne, Paris.',
        cta: 'EXPLORE',
        img: '/gallery-nine.jpg'
      },
      {
        type: 'detail',
        kicker: 'INSTALLATION',
        headingLines: ['Monolith', 'No. 09'],
        sub: 'Cast acrylic, UV diodes, terrazzo.',
        bullets: ['HEIGHT 4.2 METERS', 'GENERATIVE SPECTRUM', '8-CHANNEL AUDIO', 'OPEN UNTIL MIDNIGHT'],
        cta: 'BOOK TICKET',
        img: '/gallery-nine.jpg'
      },
      {
        type: 'journal',
        kicker: 'CURATORIAL',
        headingLines: ['14 Resident', 'Light Artists'],
        body: 'Spatial photography, exhibition catalog and interactive floorplan.',
        cta: 'VIEW ROSTER',
        img: '/gallery-nine.jpg'
      }
    ]
  },
  {
    id: 'arc-motors',
    indexLabel: '[04]',
    title: 'ARC MOTORS',
    brandMark: 'ARC MOTORS',
    navItems: ['ARC-01', 'AERO', 'RESERVE'],
    theme: 'dark',
    bgHex: '#0b0a14',
    inkHex: '#f3f0ff',
    mutedHex: '#9d95bd',
    accentHex: '#38bdf8',
    heroImg: '/arc-motors.jpg',
    detailImg: '/arc-motors.jpg',
    roleLines: ['3D SHADERS', 'INTERACTION', 'DIRECTION'],
    info: 'NEXT-GENERATION ELECTRIC GRAND TOURER LAUNCH PLATFORM FEATURING REAL-TIME CARBON AERO TELEMETRY AND INTERACTIVE LIGHTING.',
    screens: [
      {
        type: 'lineup',
        kicker: 'TELEMETRY // CFD',
        headingLines: ['Sculpted by', 'electric air.'],
        body: '0.19 Cd active carbon aerodynamics tuned for silent velocity.',
        cta: 'INSPECT AERO',
        img: '/arc-motors.jpg'
      },
      {
        type: 'hero',
        kicker: '',
        headingLines: ['Electric', 'Silence.'],
        body: '0–100 km/h in 1.9s. Dual-motor torque vectoring hypercar.',
        cta: 'EXPLORE',
        img: '/arc-motors.jpg'
      },
      {
        type: 'detail',
        kicker: 'SPECIFICATIONS',
        headingLines: ['ARC-01', 'Founders'],
        sub: 'Limited to 99 numbered chassis.',
        bullets: ['1,420 HP QUAD-DRIVE', '740 KM WLTP RANGE', 'CARBON MONOCOQUE', '800V SOLID-STATE'],
        cta: 'CONFIGURE',
        img: '/arc-motors.jpg'
      },
      {
        type: 'journal',
        kicker: 'COCKPIT // OS',
        headingLines: ['Panoramic', 'Night Vision'],
        body: 'Edge-to-edge OLED glass cockpit engineered for twilight grand touring.',
        cta: 'ENTER CABIN',
        img: '/arc-motors.jpg'
      }
    ]
  }
];

const imageCache = new Map();

function loadImage(src, onLoad) {
  if (imageCache.has(src)) {
    const cached = imageCache.get(src);
    if (cached.complete && cached.naturalWidth > 0) {
      onLoad(cached);
    } else {
      cached.addEventListener('load', () => onLoad(cached), { once: true });
    }
    return;
  }
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.src = src;
  imageCache.set(src, img);
  img.addEventListener('load', () => onLoad(img), { once: true });
}

function drawPill(ctx, x, y, w, h, strokeColor, textColor, label) {
  const r = h / 2;
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.arc(x + w - r, y + r, r, -Math.PI / 2, Math.PI / 2);
  ctx.lineTo(x + r, y + h);
  ctx.arc(x + r, y + r, r, Math.PI / 2, -Math.PI / 2);
  ctx.closePath();
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = textColor;
  ctx.font = '500 18px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + w / 2, y + h / 2 + 1);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
}

function drawImageCover(ctx, img, x, y, w, h) {
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  const scale = Math.max(w / iw, h / ih);
  const sw = w / scale;
  const sh = h / scale;
  const sx = (iw - sw) * 0.5;
  const sy = (ih - sh) * 0.5;
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

function paintScreenCanvas(canvas, project, screenIdx, img = null) {
  const W = canvas.width;
  const H = canvas.height;
  const ctx = canvas.getContext('2d');
  const screen = project.screens[screenIdx % project.screens.length];
  const isLight = project.theme === 'light';

  // Base background
  ctx.fillStyle = project.bgHex;
  ctx.fillRect(0, 0, W, H);

  // Draw photorealistic image background with clean editorial blend
  if (img) {
    ctx.save();
    if (screen.type === 'lineup') {
      // Split editorial framing
      drawImageCover(ctx, img, W * 0.44, 110, W * 0.52, H - 170);
    } else {
      drawImageCover(ctx, img, 0, 0, W, H);
      // Soft gradient fade on the left for ultra-legible editorial typography
      const grad = ctx.createLinearGradient(0, 0, W * 0.72, 0);
      if (isLight) {
        grad.addColorStop(0, 'rgba(222, 211, 240, 0.94)');
        grad.addColorStop(0.48, 'rgba(232, 224, 245, 0.76)');
        grad.addColorStop(0.82, 'rgba(239, 234, 248, 0.08)');
        grad.addColorStop(1, 'rgba(239, 234, 248, 0.0)');
      } else {
        grad.addColorStop(0, 'rgba(12, 6, 24, 0.92)');
        grad.addColorStop(0.5, 'rgba(12, 6, 24, 0.65)');
        grad.addColorStop(0.85, 'rgba(12, 6, 24, 0.14)');
        grad.addColorStop(1, 'rgba(12, 6, 24, 0.0)');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
    }
    ctx.restore();
  }

  // Subtle top bar legibility scrim so nav links never collide with background photography
  const topGrad = ctx.createLinearGradient(0, 0, 0, 125);
  topGrad.addColorStop(0, isLight ? 'rgba(239, 234, 248, 0.88)' : 'rgba(12, 6, 24, 0.82)');
  topGrad.addColorStop(1, isLight ? 'rgba(239, 234, 248, 0)' : 'rgba(12, 6, 24, 0)');
  ctx.fillStyle = topGrad;
  ctx.fillRect(0, 0, W, 125);

  // Subtle violet editorial color grade wash
  ctx.fillStyle = isLight ? 'rgba(139, 92, 246, 0.05)' : 'rgba(124, 58, 237, 0.08)';
  ctx.fillRect(0, 0, W, H);

  // Top Website Navigation Bar
  ctx.fillStyle = project.inkHex;
  ctx.font = '500 28px "Inter", sans-serif';
  ctx.fillText(project.brandMark, 68, 76);

  ctx.fillStyle = project.inkHex;
  ctx.globalAlpha = 0.78;
  ctx.font = '500 17px "JetBrains Mono", monospace';
  let navX = W - 430;
  project.navItems.forEach((item) => {
    ctx.fillText(item, navX, 72);
    navX += 136;
  });
  ctx.globalAlpha = 1.0;

  // Left Editorial Content Column
  let curY = 232;
  if (screen.kicker) {
    ctx.fillStyle = project.accentHex;
    ctx.font = '500 18px "JetBrains Mono", monospace';
    ctx.fillText(screen.kicker, 68, curY - 46);
  }

  // Big Editorial Serif Headline (crisp high-contrast editorial typography)
  ctx.fillStyle = screen.type === 'hero' && isLight ? '#ffffff' : project.inkHex;
  if (screen.type === 'hero' && isLight) {
    ctx.shadowColor = 'rgba(56, 32, 98, 0.42)';
    ctx.shadowBlur = 20;
    ctx.shadowOffsetY = 3;
  }
  ctx.font = '500 84px "Cormorant Garamond", Georgia, serif';
  screen.headingLines.forEach((line, idx) => {
    ctx.fillText(line, 68, curY + idx * 84);
  });
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;

  curY += screen.headingLines.length * 84 + 26;

  if (screen.type === 'detail') {
    ctx.fillStyle = project.accentHex;
    ctx.font = '400 22px "Inter", sans-serif';
    ctx.fillText(screen.sub || '', 68, curY);
    curY += 54;

    ctx.fillStyle = project.mutedHex;
    ctx.font = '500 16px "JetBrains Mono", monospace';
    ctx.fillText('KEY SPECIFICATIONS', 68, curY);
    curY += 34;

    ctx.fillStyle = project.inkHex;
    (screen.bullets || []).forEach((b) => {
      ctx.fillText(`•  ${b}`, 68, curY);
      curY += 32;
    });
    curY += 28;
  } else {
    ctx.fillStyle = screen.type === 'hero' && isLight ? '#4b3b66' : project.mutedHex;
    ctx.font = '400 24px "Inter", sans-serif';
    // Wrap body cleanly at ~36 chars
    const words = (screen.body || '').split(' ');
    let line = '';
    for (const w of words) {
      if ((line + w).length > 34) {
        ctx.fillText(line.trim(), 68, curY);
        line = w + ' ';
        curY += 34;
      } else {
        line += w + ' ';
      }
    }
    if (line.trim()) {
      ctx.fillText(line.trim(), 68, curY);
      curY += 48;
    }
  }

  // Editorial Pill CTA
  const ctaW = Math.max(196, (screen.cta || 'EXPLORE').length * 14 + 54);
  drawPill(
    ctx,
    68,
    Math.min(curY + 12, H - 115),
    ctaW,
    54,
    isLight ? 'rgba(44, 30, 66, 0.55)' : 'rgba(232, 121, 249, 0.65)',
    project.inkHex,
    screen.cta || 'EXPLORE'
  );
}

export function createProjectTexture(project, screenIdx = 1, onImageReady = null) {
  const canvas = document.createElement('canvas');
  canvas.width = 1280;
  canvas.height = 800;

  // Immediate first paint
  paintScreenCanvas(canvas, project, screenIdx, null);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;

  const screen = project.screens[screenIdx % project.screens.length];
  const imgSrc = screen.img || project.heroImg;
  loadImage(imgSrc, (img) => {
    paintScreenCanvas(canvas, project, screenIdx, img);
    tex.needsUpdate = true;
    if (onImageReady) onImageReady(canvas.toDataURL('image/jpeg', 0.72));
  });

  return { texture: tex, canvas };
}
