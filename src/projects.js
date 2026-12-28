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
    navItems: ['TILING', 'YOLO-SEG', 'VECTOR'],
    theme: 'light',
    bgHex: '#f2ecdb',
    inkHex: '#1b1e15',
    mutedHex: '#6f6752',
    accentHex: '#b0561c',
    heroImg: '/tdwag/rp-final.jpg',
    repoUrl: 'https://github.com/T-DWAG/remote_v1',
    roleLines: ['PYTHON', 'YOLO-SEG', 'RASTERIO / GEOPANDAS'],
    mossQa: [
      {
        q: '重叠只有 4 个像素，接缝怎么处理?',
        a: 'tile_size 1004、overlap_meters 4 除以 1 m/px 得 4 px，步长 1000，重叠只为了瓦片之间对得上。真正粘缝靠合并阶段的 buffer(+5e-6 度) → dissolve → buffer(-5e-6 度)。但 5e-6 度约 0.55 m，仍小于一个像素，所以被瓦片边切开的地块会留下直边，这是目前的已知问题。'
      },
      {
        q: 'dissolve 完为什么还要 split?',
        a: 'dissolve 会把所有瓦片的面并成一个 multipolygon，好处是重叠和细缝没了，代价是紧挨着的地块也粘成一片。所以接着用 multipolygon 拆分把每个独立部分还原成单独要素：519 → 1 → 431。'
      },
      {
        q: '断点续传和配置怎么做的?',
        a: '四个阶段各自落盘到 tiles / masks / shapes / final，任何一步断了直接用 main.py --stage mask|vectorize|shape <out> 接着跑；--status 扫目录报出各阶段已产出的数量。tile_size、overlap_meters、buffer_distance 都在 config/settings.yaml 里。'
      }
    ],
    info: 'LARGE REMOTE-SENSING TIFF PARCEL SEGMENTATION PIPELINE: FIXED-STEP TILING, YOLO INSTANCE SEGMENTATION, RASTERIO VECTORIZATION AND GEOPANDAS DISSOLVE / SPLIT INTO GEOREFERENCED SHAPEFILES.',
    screens: [
      {
        type: 'rp-brief',
        kicker: 'SCENARIO // 01 — 为什么做这个',
        headingLines: ['Parcel boundaries,', 'without the tracing.'],
        sub: '一景无人机 / 卫星影像 19352×11560，人工在 ArcGIS 里沿线描地块、量面积、填台账，一景要几天，还容易漏边。',
        img: '/tdwag/rp-ba.jpg',
        panelLabels: ['原图', '提取结果'],
        scene: {
          label: 'SCENE // 使用场景',
          lines: '地块台账、面积统计、变更核查，都要一份「这景影像里有哪些地块、各多大、在什么经纬度」的矢量底图。'
        },
        solution: {
          label: 'SOLUTION // 我的做法',
          lines: '一条命令跑完：定步长切片 → YOLO 分割模型逐块找地块 → 栅格矢量化成带经纬度的面 → 合并去重，输出能直接进 QGIS / ArcGIS 的 shapefile。'
        },
        stats: [
          { value: '431', label: '个地块' },
          { value: '4.83 km²', label: '总面积' },
          { value: '65.76 s', label: '全程耗时' },
        ],
        footLabel: 'RUN LOG >',
        foot: '大竹 20260709-1.tif · 本机 RTX 2080 Ti 实测 · 切片 → 掩膜 → 矢量 → 合并四步共 65.76 s',
      },
      {
        type: 'rp-case',
        kicker: '01 // TILING — 切片',
        headingLines: ['Cut at 1004,', 'step by 1000.'],
        sub: 'tile_size 1004 按像素算，overlap_meters 4 ÷ resolution 1.0 = 4 px，步长 1000：相邻瓦片只重 4 个像素，切片几乎不重复读盘。',
        img: '/tdwag/rp-tiling.jpg',
        value: '1004 / STEP 1000',
        valueLabel: '1004 一块，步长 1000，四边各多带 4 px。',
        spots: [
          { x: 0.57, y: 0.195, title: '1004 × 1004 瓦片', desc: 'tile_size 1004，步长 1000，四边各多带 4 px。' },
          { x: 0.857, y: 0.60, title: '4 px 重叠带', desc: '放大 2 倍看接缝：中间那条就是重叠带。' },
          { x: 0.25, y: 0.56, title: '1000 px 网格', desc: '20×12 格，边角残块 12 张丢掉，剩 228。' },
        ],
        foot: '19352×11560 ÷ 1000 → 20×12=240 格，丢掉 12 张残块，实际产出 228 张瓦片。',
      },
      {
        type: 'rp-case',
        kicker: '02 // MASKS — 逐块推理',
        headingLines: ['Tile in,', 'mask out.'],
        sub: 'YOLO 分割权重 best.pt，只有一个类 farms，confidence_threshold 0.5。228 块瓦片在 GPU 上 12 秒出完，每块得到一张同尺寸的二值掩膜。',
        img: '/tdwag/rp-mask.jpg',
        value: 'YOLO-SEG // 0.5',
        valueLabel: '一张瓦片进，一张 1004×1004 的二值掩膜出。',
        spots: [
          { x: 0.31, y: 0.52, title: '原瓦片', desc: 'x9000_y4000：46 个检出，长得最像地块。' },
          { x: 0.72, y: 0.16, title: '二值掩膜', desc: '白色是 farms，128 阈值切干净，落在 masks/。' },
          { x: 0.86, y: 0.72, title: '叠加核对', desc: '绿色是掩膜，叠回影像核对对不对得上。' },
        ],
        foot: '228 块里 124 块是纯山地林地，模型直接给空掩膜——没有硬凑结果。',
      },
      {
        type: 'rp-case',
        kicker: '03 // VECTORIZE — 掩膜转矢量',
        headingLines: ['Pixels become', 'coordinates.'],
        sub: 'rasterio.features.shapes 把二值掩膜按像素连成多边形，再乘上这块瓦片自己的 affine 矩阵算出经纬度；面积小于 10 px 的碎块丢掉，再按 0.5 px 容差简化。',
        img: '/tdwag/rp-vector.jpg',
        value: 'AFFINE → EPSG:4326',
        valueLabel: '像素点乘一次 affine，坐标就成了经纬度。',
        spots: [
          { x: 0.31, y: 0.52, title: '瓦片内轮廓', desc: '46 个检出合成 6 个面，全图 519 个要素。' },
          { x: 0.86, y: 0.22, title: '掩膜边 × 轮廓', desc: '米白线是矢量轮廓，贴着掩膜边走。' },
          { x: 0.86, y: 0.72, title: '简化后的边', desc: 'simplify_tolerance 0.5 ≈ 半个像素容差。' },
        ],
        foot: '产物：shapes/ 下 228 个 shapefile、519 个要素；每块用自己那张 1004 px 的 transform，坐标对得回原图。',
      },
      {
        type: 'rp-case',
        kicker: '04 // OUTPUT — 成果',
        headingLines: ['A shapefile,', 'not a picture.'],
        sub: '228 个瓦片面先 merge 成 519 个，再 dissolve 去重、split 拆回独立地块，最后输出 EPSG:4326 的 shapefile：每个面就是一个地块，带经纬度，直接拖进 QGIS / ArcGIS / PostGIS。',
        img: '/tdwag/rp-final.jpg',
        value: 'EPSG:4326 SHAPEFILE',
        valueLabel: '519 个瓦片面合并去重，拆成 431 个独立地块。',
        spots: [
          { x: 0.36, y: 0.51, title: '跨瓦片的地块', desc: '相邻瓦片各自检出的同一块地，合并后是一个完整的面。' },
          { x: 0.945, y: 0.225, title: '山坡梯田也找得到', desc: '不在连片坝子里、单独一垄的梯田一样有轮廓。' },
          { x: 0.55, y: 0.80, title: '边界沿田埂走', desc: '不是方框近似：轮廓贴着掩膜像素，0.5 px 容差简化。' },
        ],
        foot: '431 个面 · 合计 4.83 km² · 中位 2539 m²。已知问题：重叠带只有 4 px，少数跨瓦片的地块会留下直边。',
      },
      {
        type: 'rp-case',
        kicker: '05 // ENGINEERING — 工程性',
        headingLines: ['Resumable', 'by default.'],
        sub: '四个阶段各自落盘：瓦片、掩膜、shapefile 各占一个子目录，断了就 --stage 接着跑；参数全在 config/settings.yaml 里，不在代码里。',
        img: '/tdwag/rp-eng.jpg',
        value: '--stage / --status',
        valueLabel: '每个阶段都能单独重跑，状态一条命令查完。',
        spots: [
          { x: 0.545, y: 0.55, title: '四段日志', desc: '每步打印数量、耗时和落盘路径。' },
          { x: 0.80, y: 0.21, title: '--status', desc: '扫目录报进度，还给出下一条命令。' },
          { x: 0.88, y: 0.55, title: 'settings.yaml', desc: 'tile_size、buffer_distance、CRS 在这儿改。' },
        ],
        foot: '图注：左边是真实运行日志，右边是真实的 --status 输出和 YAML 节选，路径已脱敏。',
      },
    ]
  },
  {
    id: 'tdwag-blog-moss',
    indexLabel: '[04]',
    title: 'T-DWAG PORTFOLIO',
    brandMark: 'T-DWAG // MOSS',
    navItems: ['BOOT', 'HELIX', 'GALLERY', 'MOSS'],
    theme: 'dark',
    bgHex: '#03100a',
    inkHex: '#d6f5e1',
    mutedHex: '#a7d7bc',
    accentHex: '#38ff74',
    heroImg: '/tdwag/pf-overview.jpg',
    repoUrl: 'https://github.com/T-DWAG',
    roleLines: ['VITE + THREE.JS', 'CANVAS 2D', 'MOSS AI'],
    mossQa: [
      {
        q: '这个站是怎么做出来的?',
        a: '单页静态站，Vite + Three.js：开机终端是 canvas 2D 像素字，主视觉是体素方块拼字，螺旋作品带和点云唱片店在同一个 WebGL 场景里，作品屏是 2048×1280 实时绘制的纹理。'
      },
      {
        q: '网站分哪几段?',
        a: '四段：CRT 开机终端（敲 /login 或 ESC 跳过）→ 体素主视觉 → 三维螺旋作品带（点进去是暗房展厅）→ 点云唱片店 Contact；右上角常驻 MOSS 抽屉。'
      }
    ],
    info: 'T-DWAG PORTFOLIO 站点自身：CRT 开机终端 + 体素主视觉 + 三维螺旋作品带 + 暗房展厅 + 常驻 MOSS 终端抽屉 + 点云唱片店 Contact。',
    screens: [
      {
        type: 'pf-overview',
        kicker: 'OVERVIEW // 01 — 参观动线',
        headingLines: ['Not a resume.', 'A place you can boot.'],
        sub: '你现在看到的这个站：会开机的终端、螺旋作品带、暗房展厅和 MOSS。先看一条动线，后面四页各讲一个设计点。',
        img: '/tdwag/pf-overview.jpg',
        tiles: [
          { idx: '01', path: '/boot', title: '开机', desc: 'CRT 终端，敲 /login 进门' },
          { idx: '02', path: '/hero', title: '主视觉', desc: '体素字标 + 球面网格' },
          { idx: '03', path: '/helix', title: '螺旋作品带', desc: '滚轮一格一页，目录常驻' },
          { idx: '04', path: '/gallery', title: '暗房展厅', desc: '射灯、灯箱、长凳、倒影' },
          { idx: '05', path: '/moss', title: 'MOSS + 唱片店', desc: '点云唱片店 + 常驻绿灯' },
        ],
        route: '开机 → 站到主视觉前 → 滚进作品带挑一个项目 → 走进暗房展厅 → 临走跟 MOSS 说句话。',
        footLabel: 'WALKTHROUGH >',
        foot: '单页静态站 · Vite + Three.js · 无前端框架 · 源码见 GitHub',
      },
      {
        type: 'pf-case',
        kicker: '01 // BOOT & HERO — 开机与主视觉',
        headingLines: ['Turn off the lights,', 'then turn them on.'],
        sub: '进站第一眼不是作品，是一台黑底绿字的 CRT 终端：手敲 /login 才放行，不想等就按 ESC。',
        img: '/tdwag/pf-boot.jpg',
        value: 'BOOT → /LOGIN',
        valueLabel: '先给一个「到场」的动作，再放作品。',
        spots: [
          { x: 0.53, y: 0.17, title: 'CRT 像素终端', desc: '黑底绿字逐字打出 /login 提示。' },
          { x: 0.32, y: 0.39, title: '可跳过的仪式', desc: '不想等就按 ESC，动效永远留出口。' },
          { x: 0.83, y: 0.58, title: '体素字标', desc: '绿色方块逐块点亮 T-DWAG。' },
        ],
        foot: '读完这屏只记住一件事：这里要你自己走进去。',
      },
      {
        type: 'pf-case',
        kicker: '02 // HELIX — 螺旋作品带',
        headingLines: ['Work hangs on a helix,', 'not in a card grid.'],
        sub: '五个项目绕着一根三维螺旋排开，滚轮一格只走一页，滚到哪一个，哪一个转到正面。',
        img: '/tdwag/pf-helix.jpg',
        value: '1 SCROLL = 1 PAGE',
        valueLabel: '滚轮一格只挪一页，作品挂在三维螺旋上。',
        spots: [
          { x: 0.09, y: 0.46, title: '常驻目录', desc: 'SELECTED WORK 左侧常驻，当前项目亮绿点。' },
          { x: 0.80, y: 0.12, title: '当前项目屏', desc: '2048×1280 实时绘制，前后项目退场。' },
          { x: 0.50, y: 0.605, title: '暗房展厅', desc: '四块射灯灯箱 + 缩略图 + INSPECT HD。' },
        ],
        foot: '墙上有几块屏，缩略图和灯箱里就是几张图——同一个页数。',
      },
      {
        type: 'pf-case',
        kicker: '03 // GALLERY — 暗房展厅',
        headingLines: ['A dark room,', 'lights on the wall.'],
        sub: '点进项目不是弹一张大图，是镜头推进一间暗房：射灯、带厚度的灯箱、两张长凳和地面的倒影，整间屋子都是实时 3D 画的。',
        img: '/tdwag/pf-gallery.jpg',
        value: 'LIGHTS OFF. WALL ON.',
        valueLabel: '墙、灯、长凳、倒影全是代码搭的，没有贴图照片。',
        spots: [
          { x: 0.50, y: 0.255, title: '吊装射灯', desc: '轨道灯打下光柱，墙上光斑是 shader 算的。' },
          { x: 0.665, y: 0.445, title: '带厚度的灯箱', desc: '屏是实体灯箱：机壳、玻璃斜光、地面倒影。' },
          { x: 0.30, y: 0.71, title: '两张长凳', desc: '凳脚压着接触阴影，地面是反光水磨石。' },
        ],
        foot: '缩略图、INSPECT HD 和墙上灯箱是同一组页面——点哪张，镜头就推到哪张。',
      },
      {
        type: 'pf-case',
        kicker: '04 // MOSS & CONTACT — 活人的收尾',
        headingLines: ['Someone is home,', 'even at 3 a.m.'],
        sub: '右上角那盏小绿灯就是 MOSS，用命令行口吻说话；最后一屏不做表单，做成一家点云唱片店。',
        img: '/tdwag/pf-moss.jpg',
        value: 'MOSS // ONLINE',
        valueLabel: '不弹客服窗，只留一盏常驻的小绿灯。',
        spots: [
          { x: 0.61, y: 0.40, title: '点云唱片店', desc: '24000 个点搭出的店，四个入口在中间。' },
          { x: 0.86, y: 0.20, title: 'MOSS 抽屉', desc: '提示符 MOSS$ / you$，对话像日志行。' },
          { x: 0.80, y: 0.875, title: '快捷 chips', desc: 'whoami · ls · 天气 · 你是真人吗。' },
        ],
        foot: '不会就直说不知道——比装懂更像一个活人。',
      },
    ],
  },
  {
    id: 'agri-ocr-pipeline',
    indexLabel: '[05]',
    title: 'AGRI-OCR PIPELINE',
    brandMark: 'AGRI // OCR',
    navItems: ['VLM', 'EXIF', 'TLS-SHP'],
    theme: 'light',
    bgHex: '#e6f4ec',
    inkHex: '#062114',
    mutedHex: '#35664b',
    accentHex: '#0b8742',
    heroImg: '/tdwag/ocr-stage2-results.jpg',
    repoUrl: 'https://github.com/T-DWAG',
    roleLines: ['PYTHON', 'VLM + OCR', 'GIS / SHP'],
    metrics: [
      { value: '98.2%', label: '水印坐标命中' },
      { value: '100%', label: '保单编码保真' },
      { value: '0.77%', label: '矢量面积误差' },
      { value: '21/21', label: '地号校验全过' }
    ],
    mossQa: [
      {
        q: '保单 PDF 64 位长编码怎么防 LLM 截断?',
        a: 'pdfplumber 先逐页抽取文本与 7 列表格（文本不足 80 字自动回退 PyMuPDF），把表格作为 Hint 送豆包 LLM 后，再用精确表格规则直覆地块明细，无表格时用正则修补四至，保证编码 100% 保真。'
      },
      {
        q: '地号图矢量化怎么做到 0.77% 面积误差?',
        a: '先做黄框内部二次投影排除框外文字假峰，RapidOCR 四角坐标用中位数筛选抗 ° 误读为 9；再对蓝线掩膜做 Zhang-Suen 骨架细化，以 Douglas-Peucker 取初值后分段正交最小二乘 (TLS) 拟合直线求交，避免削角偏差。'
      }
    ],
    info: '农业保险核保与查勘的三类非标图文入库管线：现场水印照片（98.2% 坐标命中）· 农业保单 PDF（64 位编码 100% 保真）· 地号底图（0.77% 矢量面积误差），全程落盘可追溯。',
    screens: [
      {
        type: 'ocr-problem',
        kicker: 'OVERVIEW // 01 — 三类非标输入',
        headingLines: ['Three messy inputs,', 'three deep dives.'],
        sub: '农业保险核保与查勘的三类非标图文：现场水印照片、农业保单 PDF、地号底图。总览一屏，随后 CASE A / B / C 每类一页拆开讲。',
        rows: [
          {
            idx: '01',
            title: '现场水印照片',
            meta: '558 张 · 3 种相机版式',
            pain: '农田背景杂乱，直送 VLM 贵且易猜坐标；经纬度写反、GPS 0/0；禁止重编码原图',
            fix: 'EXIF 纠偏 → 左下角裁剪 → 豆包 VLM 防猜测识读 → 写反自动对调 → piexif 无损回写',
            result: '98.2%',
            resultLabel: '坐标命中'
          },
          {
            idx: '02',
            title: '农业保单 PDF',
            meta: '多页嵌套 7 列表格',
            pain: '64 位长编码被换行折断；超长保单直送 LLM 截断漏行；扫描件单引擎抽取失败',
            fix: 'pdfplumber 抽表 + PyMuPDF 兜底 → 表格 Hint 引导 LLM → 精确表格规则直覆明细',
            result: '100%',
            resultLabel: '编码保真'
          },
          {
            idx: '03',
            title: '地号底图矢量化',
            meta: '蓝线边界 + 四角标定',
            pain: '黄框外文字产生投影假峰；101°39′ 被误读为 101939；Douglas-Peucker 简化存在削角偏差',
            fix: '黄框内二次投影 → 中位数筛坐标抗误读 → Zhang-Suen 细化 → 分段 TLS 求交 → WGS84 SHP',
            result: '0.77%',
            resultLabel: '面积误差'
          }
        ]
      },
      {
        type: 'ocr-case',
        kicker: 'CASE A // 02 — 现场水印照片',
        headingLines: ['Watermark photos,', 'read without guessing.'],
        sub: '农田现场水印照片：经纬度写在水印里，但背景杂乱、写法不一，还禁止重编码原图。',
        value: '98.2%',
        valueLabel: '水印坐标命中率',
        notes: ['548 / 558 张有效坐标', 'Haversine 偏差 0.1~0.6 m', 'piexif 回读误差 < 1e-6'],
        pains: [
          '农田背景杂乱，直送 VLM 又贵又容易“猜”坐标',
          '经纬度写反、GPS 0/0 等异常写法混在批次里',
          '业务要求禁止重编码原图，只能无损回写 EXIF'
        ],
        steps: [
          { name: 'EXIF 方向纠偏', tool: '多相机版式统一' },
          { name: '左下角裁剪', tool: '72% × 48% 水印区' },
          { name: '豆包 VLM 识读', tool: '防猜测 Prompt' },
          { name: 'piexif 无损回写', tool: '548/558 · 98.2%', ok: true }
        ],
        img: '/tdwag/ocr-evidence-photo.jpg',
        caption: '脱敏看板 · 原图（左 IN）→ 水印裁剪送模图（右 CROP）',
        foot: '产物：偏差审计.csv · _ocr_logs/*.json · piexif 回写后原图可回读复验'
      },
      {
        type: 'ocr-case',
        kicker: 'CASE B // 03 — 农业保单 PDF',
        headingLines: ['Policy PDFs,', 'not a digit lost.'],
        sub: '农业保单 PDF：多页嵌套 7 列表格，64 位地块编码被换行折断，超长保单直送 LLM 会截断漏行。',
        value: '100%',
        valueLabel: '64 位保单编码保真',
        notes: ['7 列表格规则直覆 · 零截断 / 零漏行', 'pdfplumber + PyMuPDF 双引擎兜底', '每条地块展开一行落盘 CSV'],
        pains: [
          '64 位长编码被换行折断，LLM 直读常被截断',
          '超长保单整本送模型，漏行且不可逐条复验',
          '扫描件文本层缺失，单引擎抽取直接失败'
        ],
        steps: [
          { name: 'pdfplumber 抽表', tool: '文本 + 7 列表格' },
          { name: 'PyMuPDF 兜底', tool: '< 80 字自动切换' },
          { name: '表格 Hint + LLM', tool: '字段定位与补全' },
          { name: '规则直覆明细', tool: '编码 100% 保真', ok: true }
        ],
        img: '/tdwag/ocr-evidence-pdf.jpg',
        caption: '脱敏看板 · 保单第 2 页 7 列表格（左）→ 规则直覆 JSON（右）',
        foot: '产物：保单提取汇总.csv · _ocr_logs/*.json · 64 位编码 100% 保真'
      },
      {
        type: 'ocr-case',
        kicker: 'CASE C // 04 — 地号底图矢量化',
        headingLines: ['Parcel maps,', 'down to 0.77%.'],
        sub: '地号底图：蓝线边界要 OCR 出四角经纬度并还原成 WGS84 矢量面，面积误差按中位数考核。',
        value: '0.77%',
        valueLabel: '矢量面积中位误差',
        notes: ['21 / 21 张校验全过', '本例 6.326 亩 vs 标签 6.36 亩（-0.53%）', '输出 WGS84 .shp + QGIS .qml'],
        pains: [
          '黄框外文字干扰投影，产生假峰',
          '101°39′ 被 OCR 误读成 101939',
          'Douglas-Peucker 简化存在削角偏差'
        ],
        steps: [
          { name: '黄框内二次投影', tool: '排除框外假峰' },
          { name: 'RapidOCR 四角标定', tool: '中位数抗 °→9 误读' },
          { name: 'Zhang-Suen 细化', tool: '蓝线 → 1px 骨架' },
          { name: '分段 TLS 求交', tool: '21/21 · 误差 0.77%', ok: true }
        ],
        img: '/tdwag/ocr-evidence-vector.jpg',
        caption: '脱敏看板 · 地号图输入（左）→ _debug.png 蓝线拟合（右）',
        foot: '产物：WGS84 .shp + QGIS .qml · _debug.png · _ocr_logs/*.json'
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

/* ------------------------------------------------------------------
 * [05] AGRI-OCR 专用展示屏
 * 阅读顺序：01 场景痛点 -> 02 实测成果 -> 03 容错流水线 -> 04 证据与留痕
 * ------------------------------------------------------------------ */
const OCR_FONT_DISPLAY = '"Cormorant Garamond", Georgia, "Songti SC", "Noto Serif SC", serif';
const OCR_FONT_SANS = '"Inter", "Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif';
const OCR_FONT_MONO = '"JetBrains Mono", "Microsoft YaHei", monospace';
const OCR_DARK = '#062114';
const OCR_MUTED = '#35664b';
const OCR_ACCENT = '#0b8742';
const OCR_BORDER = 'rgba(6, 33, 20, 0.18)';

function isOcrScreen(screen) {
  return !!screen && typeof screen.type === 'string' && (screen.type.startsWith('ocr-') || screen.type.startsWith('pf-') || screen.type.startsWith('rp-'));
}

function getScreenImageSources(project, screen) {
  const list = [];
  const push = (src) => {
    if (src && !list.includes(src)) list.push(src);
  };
  if (screen.type === 'ocr-case') push(screen.img);
  if (screen.type === 'ocr-results') (screen.cards || []).forEach((c) => push(c.img));
  if (screen.type === 'pf-overview' || screen.type === 'pf-case') push(screen.img);
  if (screen.type === 'rp-brief' || screen.type === 'rp-case') push(screen.img);
  return list;
}

function wrapCanvasText(ctx, text, maxWidth) {
  const tokens = String(text || '').match(/[A-Za-z0-9_.°×%\/+'"()–—:;!?=<>-]+|\s+|[\s\S]/gu) || [];
  const lines = [];
  let line = '';
  for (const token of tokens) {
    if (!line && /^\s+$/.test(token)) continue;
    const candidate = line + token;
    if (line && ctx.measureText(candidate.trimEnd()).width > maxWidth) {
      lines.push(line.trimEnd());
      line = /^\s+$/.test(token) ? '' : token;
    } else {
      line = candidate;
    }
  }
  if (line.trim()) lines.push(line.trimEnd());
  return lines;
}

function paintOcrChrome(ctx, project, kicker, W, H) {
  ctx.fillStyle = '#e6f4ec';
  ctx.fillRect(0, 0, W, H);

  // 工程坐标网格
  ctx.strokeStyle = 'rgba(6, 33, 20, 0.045)';
  ctx.lineWidth = 1;
  for (let gx = 0; gx <= W; gx += 64) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, H);
    ctx.stroke();
  }
  for (let gy = 0; gy <= H; gy += 64) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(W, gy);
    ctx.stroke();
  }

  // 品牌 + 右侧导航
  ctx.fillStyle = OCR_DARK;
  ctx.font = '500 26px "JetBrains Mono", monospace';
  ctx.fillText(project.brandMark, 68, 74);

  ctx.font = '500 17px "JetBrains Mono", monospace';
  ctx.globalAlpha = 0.72;
  ctx.textAlign = 'right';
  let nx = W - 68;
  [...project.navItems].reverse().forEach((item) => {
    ctx.fillText(item, nx, 72);
    nx -= ctx.measureText(item).width + 44;
  });
  ctx.textAlign = 'left';
  ctx.globalAlpha = 1;

  ctx.strokeStyle = 'rgba(6, 33, 20, 0.16)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(68, 96);
  ctx.lineTo(W - 68, 96);
  ctx.stroke();

  if (kicker) {
    ctx.fillStyle = OCR_ACCENT;
    ctx.font = `500 20px ${OCR_FONT_MONO}`;
    ctx.fillText(kicker, 68, 146);
  }
}

// 标题 + 副标题，返回副标题最后一行的基线 y
function paintOcrHeadline(ctx, project, screen, W, options = {}) {
  const fontSize = options.titleSize || 60;
  const lineStep = Math.round(fontSize * 1.07);
  const top = options.top || 200;
  const subSize = options.subSize || 20;
  const subLead = options.subLead || 28;

  ctx.fillStyle = OCR_DARK;
  ctx.font = `600 ${fontSize}px ${OCR_FONT_DISPLAY}`;
  const headingLines = screen.headingLines || [];
  headingLines.forEach((line, i) => ctx.fillText(line, 68, top + i * lineStep));

  const lastBaseline = top + Math.max(0, headingLines.length - 1) * lineStep;
  const subBaseline = lastBaseline + fontSize * 0.36 + 28;

  let subLines = [];
  if (screen.sub) {
    ctx.font = `400 ${subSize}px ${OCR_FONT_SANS}`;
    subLines = wrapCanvasText(ctx, screen.sub, W - 136);
  }
  if (subLines.length) {
    ctx.fillStyle = OCR_MUTED;
    ctx.font = `400 ${subSize}px ${OCR_FONT_SANS}`;
    subLines.forEach((line, i) => ctx.fillText(line, 68, subBaseline + i * subLead));
    return subBaseline + (subLines.length - 1) * subLead;
  }
  return lastBaseline;
}

// 01 痛点：三行卡片 = 输入 -> 痛点 -> 解法
function paintOcrProblem(ctx, project, screen, W, H) {
  paintOcrChrome(ctx, project, screen.kicker, W, H);
  const lastSub = paintOcrHeadline(ctx, project, screen, W, { titleSize: 60, top: 200, subSize: 20, subLead: 28 });

  const rows = screen.rows || [];
  const rowX = 68;
  const rowW = W - 136;
  const textX = rowX + 132;
  const resultW = 170;
  const maxTextW = rowW - 132 - 28 - resultW;
  const topY = lastSub + 26;
  const gap = 12;
  const avail = H - 22 - topY;

  const measureRows = (size) => {
    const lineH = Math.round(size * 1.32);
    return rows.map((row) => {
      ctx.font = `400 ${size}px ${OCR_FONT_SANS}`;
      const pain = wrapCanvasText(ctx, row.pain || '', maxTextW);
      const fix = wrapCanvasText(ctx, row.fix || '', maxTextW);
      const height = 56 + (pain.length + fix.length) * lineH + (pain.length ? 8 : 0) + 14;
      return { pain, fix, lineH, height };
    });
  };

  let size = 21;
  let metrics = measureRows(size);
  while (size > 16 && metrics.reduce((s, m) => s + m.height, 0) + gap * (rows.length - 1) > avail) {
    size -= 1;
    metrics = measureRows(size);
  }
  const natural = metrics.reduce((s, m) => s + m.height, 0) + gap * (rows.length - 1);
  const stretch = rows.length && natural < avail ? (avail - natural) / rows.length : 0;

  let y = topY;
  rows.forEach((row, idx) => {
    const m = metrics[idx];
    const h = m.height + stretch;

    ctx.fillStyle = 'rgba(255, 255, 255, 0.64)';
    ctx.fillRect(rowX, y, rowW, h);
    ctx.strokeStyle = OCR_BORDER;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(rowX + 0.75, y + 0.75, rowW - 1.5, h - 1.5);
    ctx.fillStyle = OCR_ACCENT;
    ctx.fillRect(rowX, y, 6, h);

    ctx.font = '500 20px "JetBrains Mono", monospace';
    ctx.fillStyle = OCR_ACCENT;
    ctx.fillText(row.idx, rowX + 26, y + 40);

    ctx.font = `700 27px ${OCR_FONT_SANS}`;
    ctx.fillStyle = OCR_DARK;
    ctx.fillText(row.title, rowX + 66, y + 42);
    const titleW = ctx.measureText(row.title).width;
    if (row.meta) {
      ctx.font = `500 18px ${OCR_FONT_MONO}`;
      ctx.fillStyle = OCR_MUTED;
      ctx.fillText(row.meta, rowX + 66 + titleW + 18, y + 41);
    }

    // 右侧主指标，一眼看到这类输入最后的成果
    if (row.result) {
      ctx.textAlign = 'right';
      ctx.fillStyle = OCR_ACCENT;
      ctx.font = '700 34px "JetBrains Mono", monospace';
      ctx.fillText(row.result, rowX + rowW - 26, y + 46);
      if (row.resultLabel) {
        ctx.fillStyle = OCR_MUTED;
        ctx.font = `500 15px ${OCR_FONT_MONO}`;
        ctx.fillText(row.resultLabel, rowX + rowW - 26, y + 70);
      }
      ctx.textAlign = 'left';
    }

    let ty = y + 56;
    const drawBlock = (label, lines, color, afterGap) => {
      if (!lines.length) return;
      ctx.font = `500 16px ${OCR_FONT_MONO}`;
      ctx.fillStyle = OCR_ACCENT;
      ctx.fillText(label, rowX + 68, ty + m.lineH - 6);
      ctx.font = `400 ${size}px ${OCR_FONT_SANS}`;
      ctx.fillStyle = color;
      lines.forEach((line, li) => ctx.fillText(line, textX, ty + m.lineH - 6 + li * m.lineH));
      ty += lines.length * m.lineH + afterGap;
    };
    drawBlock('痛点', m.pain, OCR_MUTED, 8);
    drawBlock('解法', m.fix, OCR_DARK, 0);

    y += h + gap;
  });
}

// 02 实测成果：三列 = 证据截图 + 主指标 + 数据注脚
function paintOcrResults(ctx, project, screen, imgMap, W, H) {
  paintOcrChrome(ctx, project, screen.kicker, W, H);
  const lastSub = paintOcrHeadline(ctx, project, screen, W, { titleSize: 60, top: 200, subSize: 20, subLead: 28 });

  const cards = screen.cards || [];
  const gap = 30;
  const cardW = (W - 136 - gap * Math.max(0, cards.length - 1)) / Math.max(1, cards.length);
  const cardY = lastSub + 32;
  const cardH = Math.min(408, 742 - cardY);

  cards.forEach((card, i) => {
    const x = 68 + i * (cardW + gap);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.66)';
    ctx.fillRect(x, cardY, cardW, cardH);
    ctx.strokeStyle = 'rgba(6, 33, 20, 0.2)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x + 0.75, cardY + 0.75, cardW - 1.5, cardH - 1.5);

    const frameX = x + 14;
    const frameY = cardY + 14;
    const frameW = cardW - 28;
    const frameH = Math.round(cardH * 0.48);
    const image = imgMap && card.img ? imgMap[card.img] : null;
    if (image) {
      drawImageContain(ctx, image, frameX, frameY, frameW, frameH, 8, 'rgba(6, 33, 20, 0.14)');
    } else {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(frameX, frameY, frameW, frameH);
      ctx.strokeStyle = 'rgba(6, 33, 20, 0.14)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(frameX, frameY, frameW, frameH);
    }

    const valueY = frameY + frameH + 62;
    ctx.fillStyle = OCR_ACCENT;
    ctx.font = '700 50px "JetBrains Mono", monospace';
    ctx.fillText(card.value, frameX, valueY);

    ctx.fillStyle = OCR_DARK;
    ctx.font = `700 23px ${OCR_FONT_SANS}`;
    ctx.fillText(card.label, frameX, valueY + 38);

    ctx.fillStyle = OCR_MUTED;
    ctx.font = `500 17px ${OCR_FONT_MONO}`;
    wrapCanvasText(ctx, card.note || '', frameW).slice(0, 2).forEach((line, li) => {
      ctx.fillText(line, frameX, valueY + 68 + li * 25);
    });
  });

  const footY = cardY + cardH + 40;
  ctx.strokeStyle = 'rgba(6, 33, 20, 0.16)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(68, footY - 24);
  ctx.lineTo(W - 68, footY - 24);
  ctx.stroke();

  ctx.font = `500 19px ${OCR_FONT_MONO}`;
  ctx.fillStyle = OCR_ACCENT;
  ctx.fillText('AUDIT >', 68, footY);
  const prefixW = ctx.measureText('AUDIT >').width + 16;
  ctx.fillStyle = OCR_MUTED;
  ctx.fillText(screen.foot || '', 68 + prefixW, footY);
}

// 03 容错流水线：三路并行，每路 4 步，末步高亮为交付物
function paintOcrPipeline(ctx, project, screen, W, H) {
  paintOcrChrome(ctx, project, screen.kicker, W, H);
  const lastSub = paintOcrHeadline(ctx, project, screen, W, { titleSize: 56, top: 194, subSize: 19, subLead: 27 });

  const lanes = screen.lanes || [];
  const laneX = 68;
  const laneW = W - 136;
  const labelW = 206;
  const boxesX = laneX + labelW + 6;
  const boxesRight = laneX + laneW;
  const boxGap = 22;
  const stepsCount = 4;
  const boxW = (boxesRight - boxesX - boxGap * (stepsCount - 1)) / stepsCount;
  const boxH = 94;
  const laneGap = 14;
  const laneTop = lastSub + 22;
  const laneH = (H - 22 - laneTop - laneGap * Math.max(0, lanes.length - 1)) / Math.max(1, lanes.length);

  lanes.forEach((lane, li) => {
    const ly = laneTop + li * (laneH + laneGap);

    ctx.fillStyle = OCR_ACCENT;
    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.fillText(lane.idx, laneX, ly + 52);

    ctx.fillStyle = OCR_DARK;
    ctx.font = `700 24px ${OCR_FONT_SANS}`;
    ctx.fillText(lane.title, laneX + 32, ly + 54);

    ctx.fillStyle = OCR_MUTED;
    ctx.font = `500 15px ${OCR_FONT_MONO}`;
    ctx.fillText(lane.tools, laneX, ly + 86);

    const boxY = ly + (laneH - boxH) / 2;
    (lane.steps || []).slice(0, stepsCount).forEach((step, si) => {
      const bx = boxesX + si * (boxW + boxGap);

      ctx.fillStyle = step.ok ? 'rgba(11, 135, 66, 0.12)' : 'rgba(255, 255, 255, 0.74)';
      ctx.fillRect(bx, boxY, boxW, boxH);
      ctx.strokeStyle = step.ok ? OCR_ACCENT : 'rgba(6, 33, 20, 0.22)';
      ctx.lineWidth = step.ok ? 2 : 1.5;
      ctx.strokeRect(bx + 0.75, boxY + 0.75, boxW - 1.5, boxH - 1.5);

      ctx.fillStyle = OCR_ACCENT;
      ctx.font = '500 14px "JetBrains Mono", monospace';
      ctx.fillText(`0${si + 1}`, bx + 16, boxY + 26);

      ctx.fillStyle = OCR_DARK;
      ctx.font = `700 20px ${OCR_FONT_SANS}`;
      ctx.fillText(step.name, bx + 16, boxY + 54);

      ctx.fillStyle = step.ok ? OCR_ACCENT : OCR_MUTED;
      ctx.font = `500 14px ${OCR_FONT_MONO}`;
      ctx.fillText(step.tool, bx + 16, boxY + 78);

      if (si < (lane.steps || []).length - 1) {
        ctx.fillStyle = OCR_ACCENT;
        ctx.font = '600 20px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('→', bx + boxW + boxGap / 2, boxY + boxH / 2 + 7);
        ctx.textAlign = 'left';
      }
    });
  });
}

// 04 证据与留痕：三行回执（样例 → 流程 → 回读 → 产物），纯文字原生绘制保证清晰
function paintOcrEvidence(ctx, project, screen, imgMap, W, H) {
  paintOcrChrome(ctx, project, screen.kicker, W, H);
  const lastSub = paintOcrHeadline(ctx, project, screen, W, { titleSize: 54, top: 188, subSize: 19, subLead: 27 });

  const receipts = screen.receipts || [];
  const rowX = 68;
  const rowW = W - 136;
  const topY = lastSub + 22;
  const gap = 14;
  const rowsBottom = 742;
  const rowH = (rowsBottom - topY - gap * Math.max(0, receipts.length - 1)) / Math.max(1, receipts.length);
  const leftW = 318;
  const labelX = rowX + leftW + 24;
  const valueX = labelX + 62;
  const maxValueW = rowX + rowW - valueX - 18;

  receipts.forEach((item, i) => {
    const y = topY + i * (rowH + gap);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.64)';
    ctx.fillRect(rowX, y, rowW, rowH);
    ctx.strokeStyle = OCR_BORDER;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(rowX + 0.75, y + 0.75, rowW - 1.5, rowH - 1.5);
    ctx.fillStyle = OCR_ACCENT;
    ctx.fillRect(rowX, y, 6, rowH);

    // 左侧：CASE 编号 + 标题 + 主指标
    ctx.fillStyle = OCR_ACCENT;
    ctx.font = `600 15px ${OCR_FONT_MONO}`;
    ctx.fillText(item.idx, rowX + 26, y + 30);

    ctx.fillStyle = OCR_DARK;
    ctx.font = `700 23px ${OCR_FONT_SANS}`;
    ctx.fillText(item.title, rowX + 26, y + 60);

    ctx.fillStyle = OCR_ACCENT;
    ctx.font = '700 38px "JetBrains Mono", monospace';
    ctx.fillText(item.value, rowX + 24, y + rowH - 22);

    // 分隔线
    ctx.strokeStyle = 'rgba(6, 33, 20, 0.12)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(rowX + leftW, y + 16);
    ctx.lineTo(rowX + leftW, y + rowH - 16);
    ctx.stroke();

    // 右侧：样例 / 流程 / 回读 / 产物
    const lines = item.lines || [];
    const lineH = 26;
    const totalH = lines.length * lineH;
    let ly = y + (rowH - totalH) / 2 + 19;
    lines.forEach(([label, text]) => {
      ctx.fillStyle = OCR_ACCENT;
      ctx.font = `600 15px ${OCR_FONT_MONO}`;
      ctx.fillText(label, labelX, ly);

      ctx.fillStyle = OCR_DARK;
      ctx.font = `400 17px ${OCR_FONT_SANS}`;
      ctx.fillText(wrapCanvasText(ctx, text, maxValueW)[0] || '', valueX, ly);
      ly += lineH;
    });
  });

  ctx.strokeStyle = 'rgba(6, 33, 20, 0.16)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(68, 758);
  ctx.lineTo(W - 68, 758);
  ctx.stroke();

  ctx.font = `500 18px ${OCR_FONT_MONO}`;
  ctx.fillStyle = OCR_ACCENT;
  ctx.fillText('ARTIFACTS >', 68, 782);
  const prefixW = ctx.measureText('ARTIFACTS >').width + 16;
  ctx.fillStyle = OCR_MUTED;
  ctx.fillText(screen.foot || '', 68 + prefixW, 782);
}

// CASE 单类型页：左侧脱敏看板图，右侧 主指标 / 痛点 / 解法
function paintOcrCase(ctx, project, screen, imgMap, W, H) {
  paintOcrChrome(ctx, project, screen.kicker, W, H);
  const lastSub = paintOcrHeadline(ctx, project, screen, W, { titleSize: 46, top: 190, subSize: 18, subLead: 26 });

  const topY = lastSub + 22;
  const bottomY = 742;
  const panelH = bottomY - topY;

  // ---- 左侧：脱敏看板图
  const panelX = 68;
  const panelW = 600;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.68)';
  ctx.fillRect(panelX, topY, panelW, panelH);
  ctx.strokeStyle = OCR_BORDER;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(panelX + 0.75, topY + 0.75, panelW - 1.5, panelH - 1.5);
  ctx.fillStyle = OCR_ACCENT;
  ctx.fillRect(panelX, topY, 6, panelH);

  const imgX = panelX + 14;
  const imgY = topY + 12;
  const imgW = panelW - 28;
  const capH = 30;
  const imgH = panelH - 24 - capH;
  const image = imgMap && screen.img ? imgMap[screen.img] : null;
  if (image) {
    drawImageContain(ctx, image, imgX, imgY, imgW, imgH, 6, 'rgba(6, 33, 20, 0.14)');
  } else {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(imgX, imgY, imgW, imgH);
    ctx.strokeStyle = 'rgba(6, 33, 20, 0.14)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(imgX, imgY, imgW, imgH);
  }

  ctx.fillStyle = OCR_MUTED;
  ctx.font = `500 14px ${OCR_FONT_MONO}`;
  ctx.fillText(wrapCanvasText(ctx, screen.caption || '', imgW - 8)[0] || '', imgX + 4, topY + panelH - 12);

  // ---- 右侧：主指标 / 痛点 / 解法（2x2 步骤）
  const colX = panelX + panelW + 24;
  const colW = W - 68 - colX;
  let y = topY;

  ctx.fillStyle = OCR_ACCENT;
  ctx.font = `600 13px ${OCR_FONT_MONO}`;
  ctx.fillText('MEASURED', colX, y + 12);

  ctx.fillStyle = OCR_ACCENT;
  ctx.font = '700 46px "JetBrains Mono", monospace';
  ctx.fillText(screen.value || '', colX - 2, y + 60);

  ctx.fillStyle = OCR_DARK;
  ctx.font = `700 20px ${OCR_FONT_SANS}`;
  ctx.fillText(screen.valueLabel || '', colX, y + 86);

  ctx.fillStyle = OCR_MUTED;
  ctx.font = `400 14px ${OCR_FONT_MONO}`;
  let ny = y + 108;
  (screen.notes || []).forEach((note) => {
    ctx.fillText(wrapCanvasText(ctx, note, colW)[0] || '', colX, ny);
    ny += 20;
  });

  ctx.strokeStyle = 'rgba(6, 33, 20, 0.14)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(colX, ny + 2);
  ctx.lineTo(W - 68, ny + 2);
  ctx.stroke();

  y = ny + 2;

  const sectionLabel = (text, yy) => {
    ctx.fillStyle = OCR_ACCENT;
    ctx.font = `600 15px ${OCR_FONT_MONO}`;
    ctx.fillText(text, colX, yy);
  };

  sectionLabel('PAIN // 痛点', y + 24);
  y += 42;
  (screen.pains || []).forEach((pain) => {
    ctx.fillStyle = OCR_ACCENT;
    ctx.font = '600 16px "JetBrains Mono", monospace';
    ctx.fillText('×', colX + 2, y + 16);
    ctx.fillStyle = OCR_DARK;
    ctx.font = `400 17px ${OCR_FONT_SANS}`;
    wrapCanvasText(ctx, pain, colW - 26).forEach((line) => {
      ctx.fillText(line, colX + 24, y + 16);
      y += 23;
    });
    y += 3;
  });

  y += 6;
  sectionLabel('FIX // 解法', y + 14);
  y += 24;

  const steps = screen.steps || [];
  const colGap = 12;
  const rowGap = 6;
  const boxW = (colW - colGap) / 2;
  const boxH = 46;
  steps.slice(0, 4).forEach((step, i) => {
    const bx = colX + (i % 2) * (boxW + colGap);
    const by = y + Math.floor(i / 2) * (boxH + rowGap);

    ctx.fillStyle = step.ok ? 'rgba(11, 135, 66, 0.12)' : 'rgba(255, 255, 255, 0.72)';
    ctx.fillRect(bx, by, boxW, boxH);
    ctx.strokeStyle = step.ok ? OCR_ACCENT : 'rgba(6, 33, 20, 0.22)';
    ctx.lineWidth = step.ok ? 2 : 1.5;
    ctx.strokeRect(bx + 0.75, by + 0.75, boxW - 1.5, boxH - 1.5);

    ctx.fillStyle = OCR_ACCENT;
    ctx.font = '500 12px "JetBrains Mono", monospace';
    ctx.fillText(`0${i + 1}`, bx + 10, by + 19);

    ctx.fillStyle = OCR_DARK;
    ctx.font = `700 15px ${OCR_FONT_SANS}`;
    ctx.fillText(wrapCanvasText(ctx, step.name, boxW - 48)[0] || '', bx + 34, by + 20);

    ctx.fillStyle = step.ok ? OCR_ACCENT : OCR_MUTED;
    ctx.font = `500 12px ${OCR_FONT_MONO}`;
    ctx.fillText(wrapCanvasText(ctx, step.tool, boxW - 20)[0] || '', bx + 10, by + 38);
  });

  // 页脚
  ctx.strokeStyle = 'rgba(6, 33, 20, 0.16)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(68, 758);
  ctx.lineTo(W - 68, 758);
  ctx.stroke();

  ctx.font = `500 17px ${OCR_FONT_MONO}`;
  ctx.fillStyle = OCR_ACCENT;
  ctx.fillText('RECEIPTS >', 68, 782);
  const prefixW = ctx.measureText('RECEIPTS >').width + 14;
  ctx.fillStyle = OCR_MUTED;
  ctx.fillText(screen.foot || '样例均以 **** 脱敏 · 每阶段落盘 _ocr_logs/*.json', 68 + prefixW, 782);
}

/* ------------------------------------------------------------------
 * [04] T-DWAG PORTFOLIO 自身设计解读屏（先总后分：总览 + 三个设计点）
 * ------------------------------------------------------------------ */
const PF_BG = '#04130b';
const PF_INK = '#d6f5e1';
const PF_MUTED = '#8fbfa4';
const PF_ACCENT = '#38ff74';
const PF_BORDER = 'rgba(56, 255, 116, 0.28)';

function paintPfChrome(ctx, project, kicker, W, H) {
  ctx.fillStyle = PF_BG;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = 'rgba(56, 255, 116, 0.05)';
  ctx.lineWidth = 1;
  for (let gx = 0; gx <= W; gx += 64) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, H);
    ctx.stroke();
  }
  for (let gy = 0; gy <= H; gy += 64) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(W, gy);
    ctx.stroke();
  }

  ctx.fillStyle = 'rgba(214, 245, 225, 0.016)';
  for (let sy = 0; sy < H; sy += 4) {
    ctx.fillRect(0, sy, W, 1);
  }

  ctx.fillStyle = PF_INK;
  ctx.font = '600 24px "JetBrains Mono", "Microsoft YaHei", monospace';
  ctx.fillText(project.brandMark, 68, 72);

  ctx.fillStyle = PF_MUTED;
  ctx.globalAlpha = 0.8;
  ctx.font = '500 15px "JetBrains Mono", "Microsoft YaHei", monospace';
  ctx.textAlign = 'right';
  let nx = W - 68;
  [...(project.navItems || [])].reverse().forEach((item) => {
    ctx.fillText(item, nx, 70);
    nx -= ctx.measureText(item).width + 40;
  });
  ctx.textAlign = 'left';
  ctx.globalAlpha = 1;

  ctx.strokeStyle = 'rgba(56, 255, 116, 0.24)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(68, 96);
  ctx.lineTo(W - 68, 96);
  ctx.stroke();

  if (kicker) {
    ctx.fillStyle = PF_ACCENT;
    ctx.font = '600 17px "JetBrains Mono", "Microsoft YaHei", monospace';
    ctx.fillText(kicker, 68, 142);
  }
}

// 全站统一等宽字族：标题 / 正文 / 标注同一种字体，只靠字重与灰度区分层级
function paintPfHeadline(ctx, project, screen, W, options = {}) {
  const fontSize = options.titleSize || 44;
  const lineStep = Math.round(fontSize * 1.12);
  const top = options.top || 190;
  const subSize = options.subSize || 16;
  const subLead = options.subLead || 25;

  ctx.fillStyle = PF_INK;
  ctx.font = `600 ${fontSize}px "JetBrains Mono", "Microsoft YaHei", monospace`;
  const headingLines = screen.headingLines || [];
  headingLines.forEach((line, i) => ctx.fillText(String(line).toUpperCase(), 68, top + i * lineStep));

  const lastBaseline = top + Math.max(0, headingLines.length - 1) * lineStep;
  const subBaseline = lastBaseline + fontSize * 0.4 + 30;

  let subLines = [];
  if (screen.sub) {
    ctx.font = `400 ${subSize}px "JetBrains Mono", "Microsoft YaHei", monospace`;
    subLines = wrapCanvasText(ctx, screen.sub, W - 136);
  }
  if (subLines.length) {
    ctx.fillStyle = PF_MUTED;
    ctx.font = `400 ${subSize}px "JetBrains Mono", "Microsoft YaHei", monospace`;
    subLines.forEach((line, i) => ctx.fillText(line, 68, subBaseline + i * subLead));
    return subBaseline + (subLines.length - 1) * subLead;
  }
  return lastBaseline;
}

function paintPfFoot(ctx, screen, W) {
  ctx.strokeStyle = 'rgba(56, 255, 116, 0.18)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(68, 758);
  ctx.lineTo(W - 68, 758);
  ctx.stroke();

  ctx.fillStyle = 'rgba(56, 255, 116, 0.55)';
  ctx.fillRect(68, 770, 4, 16);

  const label = screen.footLabel || 'SCREEN >';
  ctx.font = '600 15px "JetBrains Mono", "Microsoft YaHei", monospace';
  ctx.fillStyle = PF_ACCENT;
  ctx.fillText(label, 84, 783);
  const prefixW = ctx.measureText(label).width + 14;
  ctx.fillStyle = PF_MUTED;
  ctx.font = '500 15px "JetBrains Mono", "Microsoft YaHei", monospace';
  ctx.fillText(screen.foot || '', 84 + prefixW, 783);
}

function drawPfMarker(ctx, x, y, n, r = 14) {
  ctx.beginPath();
  ctx.arc(x, y, r + 4, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(4, 19, 11, 0.86)';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(4, 19, 11, 0.94)';
  ctx.fill();
  ctx.strokeStyle = PF_ACCENT;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = PF_ACCENT;
  ctx.font = `600 ${Math.round(r * 1.05)}px "JetBrains Mono", monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(n), x, y + 1);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
}

// 总览：一条参观动线（开机 → 主视觉 → 展厅 → 唱片店）
function paintPfOverview(ctx, project, screen, imgMap, W, H) {
  paintPfChrome(ctx, project, screen.kicker, W, H);
  const lastSub = paintPfHeadline(ctx, project, screen, W, { titleSize: 44, top: 190, subSize: 16, subLead: 25 });

  const topY = lastSub + 28;
  const tiles = screen.tiles || [];
  const gap = 16;
  const tileW = (W - 136 - gap * Math.max(0, tiles.length - 1)) / Math.max(1, tiles.length);
  const tileH = Math.round(tileW / 1.6);
  const image = imgMap && screen.img ? imgMap[screen.img] : null;
  const srcTiles = tiles.length === 5
    ? [0, 1, 2, 3, 4].map((i) => [i * 281 + 2, 1, 276, 173])
    : [[0, 0, 697, 434], [703, 0, 697, 434], [0, 440, 697, 434], [703, 440, 697, 434]];

  tiles.forEach((tile, i) => {
    const x = 68 + i * (tileW + gap);
    ctx.fillStyle = '#010805';
    ctx.fillRect(x, topY, tileW, tileH);
    ctx.strokeStyle = 'rgba(56, 255, 116, 0.28)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 0.5, topY + 0.5, tileW - 1, tileH - 1);
    if (image && srcTiles[i]) {
      const [sx, sy, sw, sh] = srcTiles[i];
      ctx.drawImage(image, sx, sy, sw, sh, x + 1.5, topY + 1.5, tileW - 3, tileH - 3);
    }
    if (i < tiles.length - 1) {
      ctx.fillStyle = 'rgba(56, 255, 116, 0.6)';
      ctx.font = '600 18px "JetBrains Mono", monospace';
      ctx.fillText('›', x + tileW + gap / 2 - 4, topY + tileH / 2 + 6);
    }

    ctx.fillStyle = PF_ACCENT;
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.fillText(`${tile.idx} ${tile.path}`, x, topY + tileH + 28);

    ctx.fillStyle = PF_INK;
    ctx.font = '600 20px "JetBrains Mono", "Microsoft YaHei", monospace';
    ctx.fillText(tile.title, x, topY + tileH + 56);

    ctx.fillStyle = PF_MUTED;
    const descSize = tiles.length > 4 ? 13.5 : 14;
    ctx.font = `400 ${descSize}px "JetBrains Mono", "Microsoft YaHei", monospace`;
    wrapCanvasText(ctx, tile.desc, tileW).slice(0, 3).forEach((line, li) => {
      ctx.fillText(line, x, topY + tileH + 84 + li * 20);
    });
  });

  ctx.strokeStyle = 'rgba(56, 255, 116, 0.18)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(68, 648);
  ctx.lineTo(W - 68, 648);
  ctx.stroke();

  ctx.font = '600 15px "JetBrains Mono", "Microsoft YaHei", monospace';
  ctx.fillStyle = PF_ACCENT;
  ctx.fillText('ROUTE >', 68, 682);
  const prefixW = ctx.measureText('ROUTE >').width + 14;
  ctx.fillStyle = PF_INK;
  ctx.font = '500 16px "JetBrains Mono", "Microsoft YaHei", monospace';
  ctx.fillText(screen.route || '', 68 + prefixW, 682);

  paintPfFoot(ctx, screen, W);
}

// 设计点单页：整张真实截图 + 图上编号标注，右侧是标注释义
function paintPfCase(ctx, project, screen, imgMap, W, H) {
  paintPfChrome(ctx, project, screen.kicker, W, H);
  const lastSub = paintPfHeadline(ctx, project, screen, W, { titleSize: 44, top: 190, subSize: 16, subLead: 25 });

  const topY = lastSub + 22;
  const bottomY = 742;
  const imgH = bottomY - topY;
  const imgW = Math.min(760, Math.round(imgH * 1.6));
  const imgX = 68;
  const image = imgMap && screen.img ? imgMap[screen.img] : null;

  ctx.fillStyle = '#010805';
  ctx.fillRect(imgX, topY, imgW, imgH);
  ctx.strokeStyle = 'rgba(56, 255, 116, 0.28)';
  ctx.lineWidth = 1;
  ctx.strokeRect(imgX + 0.5, topY + 0.5, imgW - 1, imgH - 1);
  // 四角刻线
  ctx.strokeStyle = PF_ACCENT;
  ctx.lineWidth = 2;
  const cLen = 14;
  [[imgX, topY, 1, 1], [imgX + imgW, topY, -1, 1], [imgX, topY + imgH, 1, -1], [imgX + imgW, topY + imgH, -1, -1]].forEach(([cx, cy, dx, dy]) => {
    ctx.beginPath();
    ctx.moveTo(cx + dx * cLen, cy);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx, cy + dy * cLen);
    ctx.stroke();
  });

  if (image) {
    const iw = image.naturalWidth;
    const ih = image.naturalHeight;
    const scale = Math.min((imgW - 4) / iw, (imgH - 4) / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = imgX + (imgW - dw) / 2;
    const dy = topY + (imgH - dh) / 2;
    ctx.drawImage(image, 0, 0, iw, ih, dx, dy, dw, dh);
    (screen.spots || []).forEach((spot, i) => {
      drawPfMarker(ctx, dx + spot.x * dw, dy + spot.y * dh, i + 1);
    });
  }

  const colX = imgX + imgW + 30;
  const colW = W - 68 - colX;
  let y = topY;

  ctx.fillStyle = PF_ACCENT;
  ctx.font = '600 13px "JetBrains Mono", monospace';
  ctx.fillText('DESIGN NOTE', colX, y + 12);

  ctx.fillStyle = PF_ACCENT;
  ctx.font = '700 34px "JetBrains Mono", monospace';
  ctx.fillText(String(screen.value || '').toUpperCase(), colX - 2, y + 54);

  ctx.fillStyle = PF_INK;
  ctx.font = '600 18px "JetBrains Mono", "Microsoft YaHei", monospace';
  const labelLines = wrapCanvasText(ctx, screen.valueLabel || '', colW).slice(0, 2);
  labelLines.forEach((line, li) => ctx.fillText(line, colX, y + 84 + li * 25));

  y += 84 + Math.max(1, labelLines.length) * 25 + 4;

  ctx.strokeStyle = 'rgba(56, 255, 116, 0.2)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(colX, y);
  ctx.lineTo(W - 68, y);
  ctx.stroke();

  y += 26;
  ctx.fillStyle = PF_ACCENT;
  ctx.font = '600 14px "JetBrains Mono", "Microsoft YaHei", monospace';
  ctx.fillText('ON THE SCREEN // 图上标注', colX, y);

  y += 12;
  const spots = screen.spots || [];
  spots.slice(0, 3).forEach((spot, i) => {
    const rowTop = y;
    drawPfMarker(ctx, colX + 11, rowTop + 12, i + 1, 11);

    ctx.fillStyle = PF_INK;
    ctx.font = '600 16px "JetBrains Mono", "Microsoft YaHei", monospace';
    ctx.fillText(spot.title || '', colX + 32, rowTop + 18);

    const lines = wrapCanvasText(ctx, spot.desc || '', colW - 32).slice(0, 2);
    ctx.fillStyle = PF_MUTED;
    ctx.font = '400 14px "JetBrains Mono", "Microsoft YaHei", monospace';
    lines.forEach((line, li) => ctx.fillText(line, colX + 32, rowTop + 42 + li * 20));

    y = rowTop + 42 + Math.max(1, lines.length) * 20 + 12;
  });

  paintPfFoot(ctx, screen, W);
}

/* ------------------------------------------------------------------
 * [03] REMOTE PARCEL GIS 专用展示屏（浅色纸面 + 锈橙 accent）
 * 阅读顺序：01 总览 filmstrip -> 02 切片 -> 03 掩膜 -> 04 矢量 -> 05 合并 -> 06 工程
 * ------------------------------------------------------------------ */
const RP_FONT = '"JetBrains Mono", "Microsoft YaHei", monospace';
const RP_BG = '#f2ecdb';
const RP_INK = '#1b1e15';
const RP_MUTED = '#6f6752';
const RP_ACCENT = '#b0561c';
const RP_FRAME = '#0d120c';

function paintRpChrome(ctx, project, kicker, W, H) {
  ctx.fillStyle = RP_BG;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = 'rgba(27, 30, 21, 0.05)';
  ctx.lineWidth = 1;
  for (let gx = 0; gx <= W; gx += 64) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, H);
    ctx.stroke();
  }
  for (let gy = 0; gy <= H; gy += 64) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(W, gy);
    ctx.stroke();
  }

  ctx.fillStyle = 'rgba(27, 30, 21, 0.016)';
  for (let sy = 0; sy < H; sy += 4) {
    ctx.fillRect(0, sy, W, 1);
  }

  ctx.fillStyle = RP_INK;
  ctx.font = `600 24px ${RP_FONT}`;
  ctx.fillText(project.brandMark, 68, 72);

  ctx.fillStyle = RP_MUTED;
  ctx.globalAlpha = 0.8;
  ctx.font = `500 15px ${RP_FONT}`;
  ctx.textAlign = 'right';
  let nx = W - 68;
  [...(project.navItems || [])].reverse().forEach((item) => {
    ctx.fillText(item, nx, 70);
    nx -= ctx.measureText(item).width + 40;
  });
  ctx.textAlign = 'left';
  ctx.globalAlpha = 1;

  ctx.strokeStyle = 'rgba(27, 30, 21, 0.22)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(68, 96);
  ctx.lineTo(W - 68, 96);
  ctx.stroke();

  if (kicker) {
    ctx.fillStyle = RP_ACCENT;
    ctx.font = `600 17px ${RP_FONT}`;
    ctx.fillText(kicker, 68, 142);
  }
}

function paintRpHeadline(ctx, project, screen, W, options = {}) {
  const fontSize = options.titleSize || 44;
  const lineStep = Math.round(fontSize * 1.12);
  const top = options.top || 190;
  const subSize = options.subSize || 16;
  const subLead = options.subLead || 25;

  ctx.fillStyle = RP_INK;
  ctx.font = `600 ${fontSize}px ${RP_FONT}`;
  const headingLines = screen.headingLines || [];
  headingLines.forEach((line, i) => ctx.fillText(String(line).toUpperCase(), 68, top + i * lineStep));

  const lastBaseline = top + Math.max(0, headingLines.length - 1) * lineStep;
  const subBaseline = lastBaseline + fontSize * 0.4 + 30;

  let subLines = [];
  if (screen.sub) {
    ctx.font = `400 ${subSize}px ${RP_FONT}`;
    subLines = wrapCanvasText(ctx, screen.sub, W - 136);
  }
  if (subLines.length) {
    ctx.fillStyle = RP_MUTED;
    ctx.font = `400 ${subSize}px ${RP_FONT}`;
    subLines.slice(0, 3).forEach((line, i) => ctx.fillText(line, 68, subBaseline + i * subLead));
    return subBaseline + (Math.min(subLines.length, 3) - 1) * subLead;
  }
  return lastBaseline;
}

function paintRpFoot(ctx, screen, W) {
  ctx.strokeStyle = 'rgba(27, 30, 21, 0.18)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(68, 758);
  ctx.lineTo(W - 68, 758);
  ctx.stroke();

  ctx.fillStyle = 'rgba(176, 86, 28, 0.7)';
  ctx.fillRect(68, 770, 4, 16);

  const label = screen.footLabel || 'NOTE >';
  ctx.font = `600 15px ${RP_FONT}`;
  ctx.fillStyle = RP_ACCENT;
  ctx.fillText(label, 84, 783);
  const prefixW = ctx.measureText(label).width + 14;
  ctx.fillStyle = RP_MUTED;
  ctx.font = `500 15px ${RP_FONT}`;
  ctx.fillText(screen.foot || '', 84 + prefixW, 783);
}

function drawRpMarker(ctx, x, y, n, r = 14) {
  ctx.beginPath();
  ctx.arc(x, y, r + 4, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(242, 236, 219, 0.88)';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(27, 30, 21, 0.94)';
  ctx.fill();
  ctx.strokeStyle = RP_ACCENT;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#f2d9bf';
  ctx.font = `600 ${Math.round(r * 1.05)}px ${RP_FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(n), x, y + 1);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
}

// 首屏：先讲场景与方案，再给原图 / 提取结果对照
function paintRpBrief(ctx, project, screen, imgMap, W, H) {
  paintRpChrome(ctx, project, screen.kicker, W, H);

  const titleSize = 38;
  const titleStep = Math.round(titleSize * 1.12);
  const titleTop = 182;
  const headingLines = screen.headingLines || [];
  ctx.fillStyle = RP_INK;
  ctx.font = `600 ${titleSize}px ${RP_FONT}`;
  headingLines.forEach((line, i) => ctx.fillText(String(line).toUpperCase(), 68, titleTop + i * titleStep));
  const lastBaseline = titleTop + Math.max(0, headingLines.length - 1) * titleStep;

  let y = lastBaseline + 44;
  ctx.fillStyle = RP_MUTED;
  ctx.font = `400 15px ${RP_FONT}`;
  const subLines = wrapCanvasText(ctx, screen.sub || '', W - 136).slice(0, 2);
  subLines.forEach((line, i) => ctx.fillText(line, 68, y + i * 23));

  const colTop = y + subLines.length * 23 + 30;
  const colW = 540;
  const cols = [
    { block: screen.scene, x: 68 },
    { block: screen.solution, x: 68 + colW + 34 },
  ];
  cols.forEach(({ block, x }) => {
    if (!block) return;
    ctx.fillStyle = RP_ACCENT;
    ctx.font = `600 13px ${RP_FONT}`;
    ctx.fillText(block.label || '', x, colTop);
    ctx.fillStyle = RP_INK;
    ctx.font = `400 15px ${RP_FONT}`;
    wrapCanvasText(ctx, block.lines || '', colW).slice(0, 3).forEach((line, i) => {
      ctx.fillText(line, x, colTop + 24 + i * 23);
    });
  });

  const bandY = 428;
  const bandH = 310;
  const panelW = 496;
  const gap = 8;
  const image = imgMap && screen.img ? imgMap[screen.img] : null;

  ctx.fillStyle = RP_FRAME;
  ctx.fillRect(68, bandY, panelW * 2 + gap, bandH);
  if (image) {
    ctx.drawImage(image, 0, 0, image.naturalWidth, image.naturalHeight, 68, bandY, panelW * 2 + gap, bandH);
  }

  ctx.strokeStyle = RP_ACCENT;
  ctx.lineWidth = 2;
  const cLen = 12;
  [[68, bandY, 1, 1], [68 + panelW * 2 + gap, bandY, -1, 1],
   [68, bandY + bandH, 1, -1], [68 + panelW * 2 + gap, bandY + bandH, -1, -1]].forEach(([cx, cy, dx, dy]) => {
    ctx.beginPath();
    ctx.moveTo(cx + dx * cLen, cy);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx, cy + dy * cLen);
    ctx.stroke();
  });

  (screen.panelLabels || []).forEach((label, i) => {
    const px = 68 + i * (panelW + gap);
    ctx.font = `600 13px ${RP_FONT}`;
    const w = ctx.measureText(label).width + 20;
    ctx.fillStyle = 'rgba(14, 18, 12, 0.82)';
    ctx.fillRect(px + 12, bandY + 12, w, 26);
    ctx.fillStyle = '#f2d9bf';
    ctx.fillText(label, px + 22, bandY + 30);
  });

  const statsX = 68 + panelW * 2 + gap + 22;
  ctx.strokeStyle = 'rgba(27, 30, 21, 0.2)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(statsX - 12, bandY);
  ctx.lineTo(statsX - 12, bandY + bandH);
  ctx.stroke();

  (screen.stats || []).forEach((st, i) => {
    const sy = bandY + 22 + i * 96;
    ctx.fillStyle = RP_ACCENT;
    ctx.font = `700 24px ${RP_FONT}`;
    ctx.fillText(String(st.value || ''), statsX, sy + 24);
    ctx.fillStyle = RP_MUTED;
    ctx.font = `500 13px ${RP_FONT}`;
    ctx.fillText(String(st.label || ''), statsX, sy + 46);
  });

  paintRpFoot(ctx, screen, W);
}

// 单页：整张真实产物图 + 图上编号标注，右侧标注释义
function paintRpCase(ctx, project, screen, imgMap, W, H) {
  paintRpChrome(ctx, project, screen.kicker, W, H);
  const lastSub = paintRpHeadline(ctx, project, screen, W, { titleSize: 44, top: 190, subSize: 16, subLead: 25 });

  const topY = lastSub + 22;
  const bottomY = 742;
  const imgH = bottomY - topY;
  const imgW = Math.min(760, Math.round(imgH * 1.6));
  const imgX = 68;
  const image = imgMap && screen.img ? imgMap[screen.img] : null;

  ctx.fillStyle = RP_FRAME;
  ctx.fillRect(imgX, topY, imgW, imgH);
  ctx.strokeStyle = 'rgba(27, 30, 21, 0.35)';
  ctx.lineWidth = 1;
  ctx.strokeRect(imgX + 0.5, topY + 0.5, imgW - 1, imgH - 1);
  ctx.strokeStyle = RP_ACCENT;
  ctx.lineWidth = 2;
  const cLen = 14;
  [[imgX, topY, 1, 1], [imgX + imgW, topY, -1, 1], [imgX, topY + imgH, 1, -1], [imgX + imgW, topY + imgH, -1, -1]].forEach(([cx, cy, dx, dy]) => {
    ctx.beginPath();
    ctx.moveTo(cx + dx * cLen, cy);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx, cy + dy * cLen);
    ctx.stroke();
  });

  if (image) {
    const iw = image.naturalWidth;
    const ih = image.naturalHeight;
    const scale = Math.min((imgW - 4) / iw, (imgH - 4) / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = imgX + (imgW - dw) / 2;
    const dy = topY + (imgH - dh) / 2;
    ctx.drawImage(image, 0, 0, iw, ih, dx, dy, dw, dh);
    (screen.spots || []).forEach((spot, i) => {
      drawRpMarker(ctx, dx + spot.x * dw, dy + spot.y * dh, i + 1);
    });
  }

  const colX = imgX + imgW + 30;
  const colW = W - 68 - colX;
  let y = topY;

  ctx.fillStyle = RP_ACCENT;
  ctx.font = `600 13px ${RP_FONT}`;
  ctx.fillText('DESIGN NOTE', colX, y + 12);

  ctx.fillStyle = RP_ACCENT;
  ctx.font = `700 34px ${RP_FONT}`;
  ctx.fillText(String(screen.value || '').toUpperCase(), colX - 2, y + 54);

  ctx.fillStyle = RP_INK;
  ctx.font = `600 18px ${RP_FONT}`;
  const labelLines = wrapCanvasText(ctx, screen.valueLabel || '', colW).slice(0, 2);
  labelLines.forEach((line, li) => ctx.fillText(line, colX, y + 84 + li * 25));

  y += 84 + Math.max(1, labelLines.length) * 25 + 4;

  ctx.strokeStyle = 'rgba(27, 30, 21, 0.2)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(colX, y);
  ctx.lineTo(W - 68, y);
  ctx.stroke();

  y += 26;
  ctx.fillStyle = RP_ACCENT;
  ctx.font = `600 14px ${RP_FONT}`;
  ctx.fillText('ON THE SCREEN // 图上标注', colX, y);

  y += 12;
  const spots = screen.spots || [];
  spots.slice(0, 3).forEach((spot, i) => {
    const rowTop = y;
    drawRpMarker(ctx, colX + 11, rowTop + 12, i + 1, 11);

    ctx.fillStyle = RP_INK;
    ctx.font = `600 16px ${RP_FONT}`;
    ctx.fillText(spot.title || '', colX + 32, rowTop + 18);

    const lines = wrapCanvasText(ctx, spot.desc || '', colW - 32).slice(0, 2);
    ctx.fillStyle = RP_MUTED;
    ctx.font = `400 14px ${RP_FONT}`;
    lines.forEach((line, li) => ctx.fillText(line, colX + 32, rowTop + 42 + li * 20));

    y = rowTop + 42 + Math.max(1, lines.length) * 20 + 12;
  });

  paintRpFoot(ctx, screen, W);
}

function paintOcrCanvas(ctx, project, screen, imgMap, W, H) {
  switch (screen.type) {
    case 'ocr-problem':
      paintOcrProblem(ctx, project, screen, W, H);
      break;
    case 'ocr-case':
      paintOcrCase(ctx, project, screen, imgMap, W, H);
      break;
    case 'ocr-results':
      paintOcrResults(ctx, project, screen, imgMap, W, H);
      break;
    case 'ocr-pipeline':
      paintOcrPipeline(ctx, project, screen, W, H);
      break;
    case 'ocr-evidence':
      paintOcrEvidence(ctx, project, screen, imgMap, W, H);
      break;
    case 'pf-overview':
      paintPfOverview(ctx, project, screen, imgMap, W, H);
      break;
    case 'pf-case':
      paintPfCase(ctx, project, screen, imgMap, W, H);
      break;
    case 'rp-brief':
      paintRpBrief(ctx, project, screen, imgMap, W, H);
      break;
    case 'rp-case':
      paintRpCase(ctx, project, screen, imgMap, W, H);
      break;
    default:
      break;
  }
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

  // [05] AGRI-OCR 使用专用信息屏（痛点 / 成果 / 流水线 / 证据）
  if (isOcrScreen(screen)) {
    paintOcrCanvas(ctx, project, screen, img && typeof img === 'object' ? img : {}, W, H);
    ctx.restore();
    return;
  }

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

export function createProjectTexture(project, screenIdx = 1, onImageReady = null, opts = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = opts.width || 2048;
  canvas.height = opts.height || 1280;

  const screen = project.screens[screenIdx % project.screens.length];

  if (isOcrScreen(screen)) {
    const imgMap = {};
    paintScreenCanvas(canvas, project, screenIdx, imgMap);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 16;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = true;

    const sources = getScreenImageSources(project, screen);
    if (!sources.length) {
      if (onImageReady) onImageReady(canvas.toDataURL('image/jpeg', 0.72));
      return { texture: tex, canvas };
    }

    let remaining = sources.length;
    sources.forEach((src) => {
      loadImage(src, (img) => {
        imgMap[src] = img;
        remaining -= 1;
        paintScreenCanvas(canvas, project, screenIdx, imgMap);
        tex.needsUpdate = true;
        if (remaining <= 0 && onImageReady) onImageReady(canvas.toDataURL('image/jpeg', 0.72));
      });
    });

    return { texture: tex, canvas };
  }

  paintScreenCanvas(canvas, project, screenIdx, null);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;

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
