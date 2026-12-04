import * as THREE from 'three';

export const PROJECTS = [
  {
    id: 'eino-observability',
    indexLabel: '[01]',
    title: 'EINO OBSERVABILITY',
    brandMark: 'EINO // OBS',
    navItems: ['HOOKS', 'TRACING', 'OTEL'],
    theme: 'light',
    bgHex: '#e6f4ec',
    inkHex: '#062114',
    mutedHex: '#35664b',
    accentHex: '#0b8742',
    heroImg: '/tdwag/eino-pain.png',
    repoUrl: 'https://github.com/T-DWAG/agent-observability',
    roleLines: ['GO', 'EINO', 'OTEL'],
    mossQa: [
      {
        q: 'Callback 怎么做到无侵入?',
        a: '通过实现 Eino 原生 callbacks.Handler 接口在编排层挂载 OnStart/OnEnd/OnError 钩子，业务节点代码零改动即可采集完整调用链、Token 消耗和工具耗时。'
      },
      {
        q: 'PII 脱敏和自适应采样怎么做的?',
        a: '在 Span 落库和导出 OTel 前经过正则+字段白名单脱敏中间件；正常低延迟请求按比例采样，遇到错误、高延迟或高 Token 异常时自动 100% 全量保留。'
      }
    ],
    info: 'OBSERVABILITY KIT FOR AGENT APPS: NON-INVASIVE CALLBACK HOOKS CAPTURE CALL CHAINS, TOKEN COST, REDACTION, ADAPTIVE SAMPLING AND LLM-AS-JUDGE SCORING.',
    screens: [
      {
        type: 'lineup',
        kicker: 'PROBLEM // 01',
        headingLines: ['Debuggable', 'agent chains.'],
        body: 'Non-invasive callback hooks capture call chains, token cost and tool latency.',
        cta: 'INSPECT HOOKS',
        img: '/tdwag/eino-pain.png'
      },
      {
        type: 'hero',
        kicker: '',
        headingLines: ['Eino Agent', 'Observability.'],
        body: 'Production tracing, redaction and OpenTelemetry export for Go agent pipelines.',
        cta: 'EXPLORE',
        img: '/tdwag/eino-pain.png'
      },
      {
        type: 'detail',
        kicker: 'ARCHITECTURE',
        headingLines: ['Callback', 'Pipeline'],
        sub: 'Zero-intrusion Go instrumentation.',
        bullets: ['EINO CALLBACK HANDLER', 'PII REDACTION LAYER', 'ADAPTIVE SAMPLING', 'LLM-AS-JUDGE SCORING'],
        cta: 'VIEW GITHUB',
        img: '/tdwag/eino-callback.svg'
      },
      {
        type: 'journal',
        kicker: 'SELF-HOSTED // 04',
        headingLines: ['OpenTelemetry', 'Span Flow'],
        body: 'End-to-end trace correlation from HTTP ingress to PostgreSQL pgvector.',
        cta: 'READ SPEC',
        img: '/tdwag/eino-flow.svg'
      }
    ]
  },
  {
    id: 'go-zero-shortlink',
    indexLabel: '[02]',
    title: 'GO-ZERO SHORTLINK',
    brandMark: 'ZERO // LINK',
    navItems: ['SINGLEFLIGHT', 'BLOOM', 'BASE62'],
    theme: 'dark',
    bgHex: '#03100a',
    inkHex: '#d6f5e1',
    mutedHex: '#a7d7bc',
    accentHex: '#38ff74',
    heroImg: '/tdwag/blog-projects.png',
    repoUrl: 'https://github.com/T-DWAG/zeroProject',
    roleLines: ['GO', 'GO-ZERO', 'REDIS'],
    mossQa: [
      {
        q: 'Singleflight 怎么防缓存击穿?',
        a: '热点短链过期瞬间，singleflight.Group 将成百上千个并发回源请求合并为 1 次 DB 查询，其余请求共享同一份结果，避免打死底层 MySQL。'
      },
      {
        q: 'Bloom Filter 误判怎么兜底?',
        a: '布隆过滤器只拦截“绝对不存在”的恶意随机 Key；极低概率的假阳性放行后，由空值短 TTL 缓存 + singleflight 兜底，不会击穿数据库。'
      }
    ],
    info: 'HIGH-CONCURRENCY SHORT-LINK SERVICE: SINGLEFLIGHT MERGES REDIRECT STORMS, BLOOM FILTER BLOCKS DB PENETRATION, SEQUENCE + BASE62 MINTS CODES.',
    screens: [
      {
        type: 'lineup',
        kicker: 'CONCURRENCY // 01',
        headingLines: ['Merge storms', 'with singleflight.'],
        body: 'Coalesce concurrent cache-miss redirects into a single downstream lookup.',
        cta: 'BENCHMARKS',
        img: '/tdwag/blog-projects.png'
      },
      {
        type: 'hero',
        kicker: '',
        headingLines: ['go-zero', 'Short-Link.'],
        body: 'Singleflight + Bloom Filter + Base62 minting built for high-QPS redirects.',
        cta: 'EXPLORE',
        img: '/tdwag/blog-projects.png'
      },
      {
        type: 'detail',
        kicker: 'SYSTEM DESIGN',
        headingLines: ['Zero-Trust', 'Cache Path'],
        sub: 'Sub-millisecond hot redirect path.',
        bullets: ['REDIS BLOOM FILTER', 'SINGLEFLIGHT COALESCING', 'SEQUENCE + BASE62', 'MD5 DEDUPLICATION'],
        cta: 'SOURCE CODE',
        img: '/tdwag/blog-home.png'
      },
      {
        type: 'journal',
        kicker: 'ARTICLE // S04',
        headingLines: ['Notes on', 'singleflight'],
        body: 'Why error propagation and context cancellation matter under burst traffic.',
        cta: 'READ POST',
        img: '/tdwag/blog-projects.png'
      }
    ]
  },
  {
    id: 'remote-parcel-gis',
    indexLabel: '[03]',
    title: 'REMOTE PARCEL GIS',
    brandMark: 'REMOTE // V1',
    navItems: ['TILING', 'YOLO', 'RASTERIO'],
    theme: 'light',
    bgHex: '#e6f4ec',
    inkHex: '#062114',
    mutedHex: '#35664b',
    accentHex: '#0b8742',
    heroImg: '/tdwag/eino-flow.svg',
    repoUrl: 'https://github.com/T-DWAG/remote_v1',
    roleLines: ['PYTHON', 'YOLO', 'GIS'],
    mossQa: [
      {
        q: '大图滑动窗口怎么避免边缘割裂?',
        a: '对超大遥感 TIFF 按固定步长 + 20% 重叠区滑窗切片推理，合并时用 GeoPandas 按 IoU 和边界置信度做空间融合，消除瓦片接缝处的断裂地块。'
      },
      {
        q: '栅格掩膜怎么转成矢量图层?',
        a: '通过 rasterio 读取原图仿射变换矩阵（Affine Transform），把像素坐标的多边形直接映射到真实地理坐标系并导出 Shapefile / GeoJSON。'
      }
    ],
    info: 'LARGE REMOTE-SENSING TIFF PARCEL SEGMENTATION PIPELINE: SLIDING WINDOW TILING, YOLO INSTANCE SEGMENTATION, RASTERIO & GEOPANDAS VECTOR MERGE.',
    screens: [
      {
        type: 'lineup',
        kicker: 'PIPELINE // 01',
        headingLines: ['Windowed TIFF', 'inference.'],
        body: 'Gigapixel satellite rasters tiled with overlap for clean boundary masks.',
        cta: 'VIEW TILES',
        img: '/tdwag/eino-flow.svg'
      },
      {
        type: 'hero',
        kicker: '',
        headingLines: ['Remote-Sensing', 'Parcel GIS.'],
        body: 'YOLO instance segmentation turned into georeferenced vector polygons.',
        cta: 'EXPLORE',
        img: '/tdwag/eino-callback.svg'
      },
      {
        type: 'detail',
        kicker: 'GEOSPATIAL',
        headingLines: ['Raster to', 'Vector'],
        sub: 'GeoPandas spatial deduplication.',
        bullets: ['SLIDING WINDOW TIFF', 'YOLO SEGMENTATION', 'RASTERIO AFFINE', 'GEOPANDAS MERGE'],
        cta: 'REPO // V1',
        img: '/tdwag/eino-pain.png'
      },
      {
        type: 'journal',
        kicker: 'ORIGIN // METEOROLOGY',
        headingLines: ['Domain Data', 'First'],
        body: 'From meteorological grids to production Go & AI agent backends.',
        cta: 'WHOAMI',
        img: '/tdwag/blog-home.png'
      }
    ]
  },
  {
    id: 'tdwag-blog-moss',
    indexLabel: '[04]',
    title: 'T-DWAG BLOG & MOSS',
    brandMark: 'T-DWAG // MOSS',
    navItems: ['HOME', 'ARTICLES', 'MOSS'],
    theme: 'dark',
    bgHex: '#03100a',
    inkHex: '#d6f5e1',
    mutedHex: '#a7d7bc',
    accentHex: '#38ff74',
    heroImg: '/tdwag/chat-moss.png',
    repoUrl: 'https://github.com/T-DWAG',
    roleLines: ['GO + GIN', 'PGVECTOR', 'EINO REACT'],
    mossQa: [
      {
        q: 'MOSS 的 3 只只读工具怎么防幻觉?',
        a: '内嵌 search_articles、get_article 和 list_projects 三个 Go 函数，只查已发布内容；knowledge.md 与系统提示词强制要求“材料没有就诚实说不知道，回答必须附来源”。'
      },
      {
        q: '月度预算 429 是怎么原子计数的?',
        a: '基于 PostgreSQL 事务 + 行级锁更新 settings.ai_usage，跨月自动重置；额度用尽直接返回 429 并进入休眠态，绝不触发多余的 LLM 调用。'
      }
    ],
    info: 'PHOSPHOR TERMINAL PERSONAL BLOG & RESIDENT AI AVATAR MOSS: GO BACKEND, POSTGRESQL + PGVECTOR, SSE STREAMING, MONTHLY QUOTA GUARD.',
    screens: [
      {
        type: 'lineup',
        kicker: 'BOOT // CRT',
        headingLines: ['Phosphor', 'terminal UI.'],
        body: 'Three-pane TUI layout with 1px rules, pixel font and custom SVG cursors.',
        cta: 'OPEN TUI',
        img: '/tdwag/boot-login.png'
      },
      {
        type: 'hero',
        kicker: '',
        headingLines: ['T-DWAG', '& MOSS AI.'],
        body: 'Space-station blog powered by Go, PostgreSQL 16 and an Eino ReAct agent.',
        cta: 'EXPLORE',
        img: '/tdwag/chat-moss.png'
      },
      {
        type: 'detail',
        kicker: 'RESIDENT AI',
        headingLines: ['MOSS', 'ReAct Agent'],
        sub: 'Honest boundaries & source citations.',
        bullets: ['3 READ-ONLY TOOLS', 'EMBEDDED KNOWLEDGE', 'MONTHLY BUDGET 429', 'EASTER EGG COMMANDS'],
        cta: 'TALK TO MOSS',
        img: '/tdwag/blog-home.png'
      },
      {
        type: 'journal',
        kicker: 'FRONTEND // S12',
        headingLines: ['Zero-Build', 'Static Site'],
        body: 'Pure HTML/CSS/JS frontend talking to embedded Go admin & public APIs.',
        cta: 'VIEW ARCHIVE',
        img: '/tdwag/blog-projects.png'
      }
    ]
  }
];

const imageCache = new Map();

function loadImage(src, onLoad) {
  const resolvedSrc = src.startsWith('/') ? `${import.meta.env.BASE_URL}${src.slice(1)}` : src;
  if (imageCache.has(resolvedSrc)) {
    const cached = imageCache.get(resolvedSrc);
    if (cached.complete && cached.naturalWidth > 0) {
      onLoad(cached);
    } else {
      cached.addEventListener('load', () => onLoad(cached), { once: true });
    }
    return;
  }
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.src = resolvedSrc;
  imageCache.set(resolvedSrc, img);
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

function drawImageContain(ctx, img, x, y, w, h, pad = 16, borderCol = 'rgba(6, 33, 20, 0.14)') {
  // Clean editorial showcase frame so technical diagrams/screenshots never collide with serif typography
  ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = borderCol;
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);

  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  const availW = w - pad * 2;
  const availH = h - pad * 2;
  const scale = Math.min(availW / iw, availH / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  const dx = x + (w - dw) * 0.5;
  const dy = y + (h - dh) * 0.5;
  ctx.drawImage(img, 0, 0, iw, ih, dx, dy, dw, dh);
}

function paintScreenCanvas(canvas, project, screenIdx, img = null) {
  const W = 1280;
  const H = 800;
  const ctx = canvas.getContext('2d');
  const screen = project.screens[screenIdx % project.screens.length];
  const isLight = project.theme === 'light';

  ctx.save();
  ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  ctx.fillStyle = project.bgHex;
  ctx.fillRect(0, 0, W, H);

  // Subtle architectural grid lines in the background (super clean editorial feel)
  ctx.strokeStyle = isLight ? 'rgba(6, 33, 20, 0.045)' : 'rgba(56, 255, 116, 0.05)';
  ctx.lineWidth = 1;
  for (let gx = 0; gx < W; gx += 64) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, H);
    ctx.stroke();
  }

  // Distinct 3-screen curatorial rhythm so gallery screens are readable and never repetitive!
  if (screen.type === 'lineup' && img) {
    // Screen 01: Maximized visual / architecture showcase with crisp minimal caption
    drawImageContain(ctx, img, 28, 28, W - 56, H - 96, 10, isLight ? 'rgba(6, 33, 20, 0.16)' : 'rgba(56, 255, 116, 0.3)');
    ctx.fillStyle = project.inkHex;
    ctx.font = '500 22px "JetBrains Mono", monospace';
    ctx.fillText(`${screen.kicker || 'DIAGRAM'} — ${screen.headingLines.join(' ')}`, 32, H - 28);
    ctx.restore();
    return;
  }

  // Right-hand framed visual showcase for Hero screen
  if (img && screen.type !== 'detail') {
    ctx.save();
    const frameX = W * 0.48;
    const frameY = 128;
    const frameW = W * 0.465;
    const frameH = H - 196;
    const borderCol = isLight ? 'rgba(6, 33, 20, 0.16)' : 'rgba(56, 255, 116, 0.28)';
    drawImageContain(ctx, img, frameX, frameY, frameW, frameH, 14, borderCol);
    ctx.restore();
  }

  // Subtle emerald phosphor wash
  ctx.fillStyle = isLight ? 'rgba(11, 135, 66, 0.03)' : 'rgba(56, 255, 116, 0.035)';
  ctx.fillRect(0, 0, W, H);

  // Top Navigation Bar
  ctx.fillStyle = project.inkHex;
  ctx.font = '500 26px "JetBrains Mono", monospace';
  ctx.fillText(project.brandMark, 68, 74);

  ctx.fillStyle = project.inkHex;
  ctx.globalAlpha = 0.75;
  ctx.font = '500 17px "JetBrains Mono", monospace';
  let navX = W - 430;
  project.navItems.forEach((item) => {
    ctx.fillText(item, navX, 72);
    navX += 136;
  });
  ctx.globalAlpha = 1.0;

  let curY = screen.type === 'detail' ? 190 : 232;
  if (screen.kicker) {
    ctx.fillStyle = project.accentHex;
    ctx.font = '500 20px "JetBrains Mono", monospace';
    ctx.fillText(screen.kicker, 68, curY - 44);
  }

  ctx.fillStyle = project.inkHex;
  ctx.font = screen.type === 'detail' ? '600 72px "Cormorant Garamond", Georgia, serif' : '600 84px "Cormorant Garamond", Georgia, serif';
  if (screen.type === 'detail') {
    ctx.fillText(screen.headingLines.join(' '), 68, curY);
    curY += 56;
    ctx.fillStyle = project.accentHex;
    ctx.font = '400 28px "Inter", sans-serif';
    ctx.fillText(screen.sub || '', 68, curY);
    curY += 68;

    // Large, high-legibility 2x2 architectural spec grid (readable even at 3D distance!)
    const bullets = screen.bullets || [];
    bullets.forEach((b, bIdx) => {
      const colX = bIdx % 2 === 0 ? 68 : 650;
      const rowY = curY + Math.floor(bIdx / 2) * 110;
      ctx.fillStyle = isLight ? 'rgba(6, 33, 20, 0.05)' : 'rgba(56, 255, 116, 0.07)';
      ctx.fillRect(colX, rowY - 42, 540, 84);
      ctx.strokeStyle = isLight ? 'rgba(6, 33, 20, 0.16)' : 'rgba(56, 255, 116, 0.28)';
      ctx.lineWidth = 2;
      ctx.strokeRect(colX, rowY - 42, 540, 84);

      ctx.fillStyle = project.accentHex;
      ctx.font = '500 20px "JetBrains Mono", monospace';
      ctx.fillText(`0${bIdx + 1}`, colX + 24, rowY + 6);

      ctx.fillStyle = project.inkHex;
      ctx.font = '500 28px "JetBrains Mono", monospace';
      ctx.fillText(b, colX + 76, rowY + 8);
    });
    curY += 230;
  } else {
    screen.headingLines.forEach((line, idx) => {
      ctx.fillText(line, 68, curY + idx * 86);
    });
    curY += screen.headingLines.length * 86 + 26;

    ctx.fillStyle = project.mutedHex;
    ctx.font = '400 26px "Inter", sans-serif';
    const words = (screen.body || '').split(' ');
    let line = '';
    for (const w of words) {
      if ((line + w).length > 32) {
        ctx.fillText(line.trim(), 68, curY);
        line = w + ' ';
        curY += 36;
      } else {
        line += w + ' ';
      }
    }
    if (line.trim()) {
      ctx.fillText(line.trim(), 68, curY);
      curY += 48;
    }
  }

  const ctaW = Math.max(196, (screen.cta || 'EXPLORE').length * 14 + 54);
  drawPill(
    ctx,
    68,
    Math.min(curY + 12, H - 115),
    ctaW,
    54,
    isLight ? 'rgba(6, 33, 20, 0.55)' : 'rgba(56, 255, 116, 0.65)',
    project.inkHex,
    screen.cta || 'EXPLORE'
  );
  ctx.restore();
}

export function createProjectTexture(project, screenIdx = 1, onImageReady = null) {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1280;

  paintScreenCanvas(canvas, project, screenIdx, null);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;

  const screen = project.screens[screenIdx % project.screens.length];
  const imgSrc = screen.img || project.heroImg;
  loadImage(imgSrc, (img) => {
    paintScreenCanvas(canvas, project, screenIdx, img);
    tex.needsUpdate = true;
    if (onImageReady) onImageReady(canvas.toDataURL('image/jpeg', 0.72));
  });

  return { texture: tex, canvas };
}

export function createProjectBackTexture(project) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  // Frosted emerald acrylic base
  const grad = ctx.createLinearGradient(0, 0, 1024, 640);
  grad.addColorStop(0, '#072415');
  grad.addColorStop(1, '#03120a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 640);

  // Subtle engineering grid
  ctx.strokeStyle = 'rgba(56, 255, 116, 0.08)';
  ctx.lineWidth = 1;
  for (let x = 0; x < 1024; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 640);
    ctx.stroke();
  }
  for (let y = 0; y < 640; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  // Outer 1px acrylic bevel & corner registration marks
  ctx.strokeStyle = 'rgba(56, 255, 116, 0.36)';
  ctx.lineWidth = 2;
  ctx.strokeRect(18, 18, 1024 - 36, 640 - 36);

  ctx.fillStyle = 'rgba(214, 245, 225, 0.65)';
  ctx.font = '500 20px "JetBrains Mono", monospace';
  ctx.fillText('+', 30, 44);
  ctx.fillText('+', 980, 44);
  ctx.fillText('+', 30, 610);
  ctx.fillText('+', 980, 610);

  // Large minimal index watermark
  ctx.fillStyle = 'rgba(56, 255, 116, 0.14)';
  ctx.font = '700 220px "JetBrains Mono", monospace';
  ctx.fillText(project.indexLabel, 58, 360);

  // Minimal engineering metadata
  ctx.fillStyle = '#38ff74';
  ctx.font = '500 20px "JetBrains Mono", monospace';
  ctx.fillText(`LAB_ARCHIVE // ${project.indexLabel}`, 64, 96);

  ctx.fillStyle = '#d6f5e1';
  ctx.font = '600 40px "JetBrains Mono", monospace';
  ctx.fillText(project.title, 64, 468);

  ctx.fillStyle = '#86a894';
  ctx.font = '500 20px "JetBrains Mono", monospace';
  ctx.fillText(`STACK: ${project.roleLines.join(' · ')}`, 64, 514);
  ctx.fillText('T-DWAG // CHENGDU — ACRYLIC PLATE REV.26', 64, 566);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}
