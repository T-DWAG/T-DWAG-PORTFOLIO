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
        kicker: 'OVERVIEW // 01 — 这个站现在长这样',
        headingLines: ['Not a resume.', 'A place you can boot.'],
        sub: '这就是你现在看到的 T-DWAG 个人站：一台会打字的终端、一条三维螺旋作品带、一间打光的暗房展厅，还有一个叫 MOSS 的 AI。一页看全貌，后面三页拆开讲取舍。',
        img: '/tdwag/pf-overview.jpg',
        caption: '真实画面 · 左上 主视觉 ／ 右上 螺旋作品带 ／ 左下 MOSS 抽屉 ／ 右下 点云唱片店',
        rows: [
          { idx: '01', title: '开机', path: '/boot', desc: '打开先是一台 CRT 终端，敲 /login 才进门，或按 ESC 跳过。' },
          { idx: '02', title: '主视觉 + 螺旋', path: '/hero', desc: '体素拼出的 T-DWAG 悬在弯曲网格上，往下滚进入螺旋作品带。' },
          { idx: '03', title: '展厅', path: '/gallery', desc: '五个项目各是一间暗房，四块灯箱屏 + INSPECT HD。' },
          { idx: '04', title: 'MOSS + 唱片店', path: '/contact', desc: '右上角绿灯随时能问；结尾不是表单，是一家点云唱片店。' },
        ],
        footLabel: 'WALKTHROUGH >',
        foot: '单页静态站 · Vite + Three.js · 无前端框架 · 源码见 GitHub',
      },
      {
        type: 'pf-case',
        kicker: '01 // BOOT & HERO — 开机与主视觉',
        headingLines: ['Turn off the lights,', 'then turn them on.'],
        sub: '进站第一眼不是作品，是一台黑底绿字的 CRT 终端。它一个字一个字打完，让你手敲 /login 再进去。',
        img: '/tdwag/pf-boot.jpg',
        caption: '真实画面 · 上：开机终端（敲 /login 进入）／ 下：体素主视觉',
        value: 'BOOT → /LOGIN',
        valueLabel: '先给一个「到场」的动作，再放作品',
        notes: ['终端原文：welcome to t-dwag@blog.', '敲 /login 进门，或直接按 ESC 跳过', '主视觉：体素 T-DWAG + 球面经纬网格'],
        pains: [
          '首屏不直接摊作品，先让人「走进来」',
          '动效再好看也要有出口，ESC 随时能跳过',
          '像素字在小屏容易糊，字距按 1600 宽重调',
        ],
        steps: [
          { name: 'CRT 开机', tool: '等宽像素字 + 扫描线', ok: false },
          { name: '/login 口令', tool: '手敲回车才放行', ok: false },
          { name: '体素字标', tool: '绿色方块逐块点亮', ok: false },
          { name: '弯曲网格', tool: '球面经纬线做背景', ok: true },
        ],
        foot: '> welcome to t-dwag@blog.  type "/login" and press Enter to enter the site.',
      },
      {
        type: 'pf-case',
        kicker: '02 // HELIX & GALLERY — 作品带与展厅',
        headingLines: ['Work hangs on a helix,', 'not in a card grid.'],
        sub: '五个项目绕着一根三维螺旋排开，滚轮一格只走一页；点开任意一个，走进一间只给你打四盏灯的暗房。',
        img: '/tdwag/pf-helix.jpg',
        caption: '真实画面 · 上：螺旋作品带 ／ 下：进入展厅后的四块灯箱屏',
        value: '1 SCROLL = 1 PAGE',
        valueLabel: '滚轮一格一页，作品挂在三维螺旋上',
        notes: ['左侧常驻 SELECTED WORK 目录，当前项亮绿点', '每块屏都是 2048×1280 实时绘制的纹理', '展厅底部：项目说明 + 指标 + 缩略图 + INSPECT HD'],
        pains: [
          '不用九宫格卡片墙，用纵深和透视制造「逛」的感觉',
          '滚动做吸附，一次只停一页，不让读者滑丢',
          '屏幕数量跟着项目真实页数走，墙上几块就点几块',
        ],
        steps: [
          { name: '滚轮吸附', tool: '一格一页，不滑飞', ok: false },
          { name: '螺旋透视', tool: '前后项目自然退场', ok: false },
          { name: '暗房展厅', tool: '四盏射灯 + 长凳', ok: false },
          { name: 'INSPECT HD', tool: '灯箱看 2048 原图', ok: true },
        ],
        foot: 'SELECTED WORK · 05 个项目 · 每项 4 屏 · 墙 / 缩略图 / 灯箱共用同一页数',
      },
      {
        type: 'pf-case',
        kicker: '03 // MOSS & CONTACT — 活人的收尾',
        headingLines: ['Someone is home,', 'even at 3 a.m.'],
        sub: '右上角那盏小绿灯就是 MOSS。点开是终端抽屉，用命令行口吻说话，不会就直说不知道。最后一屏把「联系我」做成一家点云唱片店。',
        img: '/tdwag/pf-moss.jpg',
        caption: '真实画面 · 主：点云唱片店 Contact ／ 右：MOSS 终端抽屉',
        value: 'MOSS // ONLINE',
        valueLabel: '不弹客服窗，只留一盏常驻的小绿灯',
        notes: ['提示符是 MOSS$ 和 you$，对话写成日志行', '快捷 chips：whoami · ls · 天气 · 你是真人吗', '问不到的内容，它会说不知道并指向对应页面'],
        pains: [
          '不装「您好有什么可以帮您」，用命令行口吻说话',
          '不写滚动的合作宣言，一句话 + 四个入口收尾',
          '整屏点云很吃性能，压到 24000 点刚好流畅',
        ],
        steps: [
          { name: '常驻绿点', tool: '右上角一直在线', ok: false },
          { name: '终端抽屉', tool: '从侧边滑出对话', ok: false },
          { name: '快捷 chips', tool: '一键问出好问题', ok: false },
          { name: '点云唱片店', tool: '24000 点的结尾场景', ok: true },
        ],
        foot: "LET'S BUILD YOUR NEXT AI SYSTEM · CHENGDU · REPLY IN 24HRS",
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
  return !!screen && typeof screen.type === 'string' && (screen.type.startsWith('ocr-') || screen.type.startsWith('pf-'));
}

function getScreenImageSources(project, screen) {
  const list = [];
  const push = (src) => {
    if (src && !list.includes(src)) list.push(src);
  };
  if (screen.type === 'ocr-case') push(screen.img);
  if (screen.type === 'ocr-results') (screen.cards || []).forEach((c) => push(c.img));
  if (screen.type === 'pf-overview' || screen.type === 'pf-case') push(screen.img);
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

  ctx.fillStyle = PF_INK;
  ctx.font = '500 26px "JetBrains Mono", monospace';
  ctx.fillText(project.brandMark, 68, 74);

  ctx.fillStyle = PF_INK;
  ctx.globalAlpha = 0.72;
  ctx.font = '500 17px "JetBrains Mono", monospace';
  ctx.textAlign = 'right';
  let nx = W - 68;
  [...(project.navItems || [])].reverse().forEach((item) => {
    ctx.fillText(item, nx, 72);
    nx -= ctx.measureText(item).width + 44;
  });
  ctx.textAlign = 'left';
  ctx.globalAlpha = 1;

  ctx.strokeStyle = 'rgba(56, 255, 116, 0.3)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(68, 96);
  ctx.lineTo(W - 68, 96);
  ctx.stroke();

  if (kicker) {
    ctx.fillStyle = PF_ACCENT;
    ctx.font = '500 20px "JetBrains Mono", monospace';
    ctx.fillText(kicker, 68, 146);
  }
}

function paintPfHeadline(ctx, project, screen, W, options = {}) {
  const fontSize = options.titleSize || 46;
  const lineStep = Math.round(fontSize * 1.07);
  const top = options.top || 190;
  const subSize = options.subSize || 18;
  const subLead = options.subLead || 26;

  ctx.fillStyle = PF_INK;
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
    ctx.fillStyle = PF_MUTED;
    ctx.font = `400 ${subSize}px ${OCR_FONT_SANS}`;
    subLines.forEach((line, i) => ctx.fillText(line, 68, subBaseline + i * subLead));
    return subBaseline + (subLines.length - 1) * subLead;
  }
  return lastBaseline;
}

function paintPfFoot(ctx, screen, W) {
  ctx.strokeStyle = 'rgba(56, 255, 116, 0.22)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(68, 758);
  ctx.lineTo(W - 68, 758);
  ctx.stroke();

  const label = screen.footLabel || 'SCREEN >';
  ctx.font = `500 17px ${OCR_FONT_MONO}`;
  ctx.fillStyle = PF_ACCENT;
  ctx.fillText(label, 68, 782);
  const prefixW = ctx.measureText(label).width + 14;
  ctx.fillStyle = PF_MUTED;
  ctx.fillText(screen.foot || '', 68 + prefixW, 782);
}

function paintPfPanel(ctx, img, imgMap, screen, topY, panelH, panelX, panelW) {
  ctx.fillStyle = 'rgba(56, 255, 116, 0.05)';
  ctx.fillRect(panelX, topY, panelW, panelH);
  ctx.strokeStyle = PF_BORDER;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(panelX + 0.75, topY + 0.75, panelW - 1.5, panelH - 1.5);
  ctx.fillStyle = PF_ACCENT;
  ctx.fillRect(panelX, topY, 6, panelH);

  const imgX = panelX + 14;
  const imgY = topY + 12;
  const imgW = panelW - 28;
  const capH = 30;
  const imgH = panelH - 24 - capH;
  const image = imgMap && img ? imgMap[img] : null;
  ctx.fillStyle = '#010805';
  ctx.fillRect(imgX, imgY, imgW, imgH);
  ctx.strokeStyle = 'rgba(56, 255, 116, 0.24)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(imgX, imgY, imgW, imgH);
  if (image) {
    const pad = 6;
    const iw = image.naturalWidth;
    const ih = image.naturalHeight;
    const scale = Math.min((imgW - pad * 2) / iw, (imgH - pad * 2) / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    ctx.drawImage(image, 0, 0, iw, ih, imgX + (imgW - dw) / 2, imgY + (imgH - dh) / 2, dw, dh);
  }

  ctx.fillStyle = PF_MUTED;
  ctx.font = `500 14px ${OCR_FONT_MONO}`;
  ctx.fillText(wrapCanvasText(ctx, screen.caption || '', imgW - 8)[0] || '', imgX + 4, topY + panelH - 12);
}

// 总览：左侧四格真实画面，右侧四站导航
function paintPfOverview(ctx, project, screen, imgMap, W, H) {
  paintPfChrome(ctx, project, screen.kicker, W, H);
  const lastSub = paintPfHeadline(ctx, project, screen, W, { titleSize: 46, top: 190, subSize: 18, subLead: 26 });

  const topY = lastSub + 22;
  const bottomY = 742;
  const panelH = bottomY - topY;
  const panelW = 600;
  paintPfPanel(ctx, screen.img, imgMap, screen, topY, panelH, 68, panelW);

  const colX = 68 + panelW + 24;
  const colW = W - 68 - colX;
  ctx.fillStyle = PF_ACCENT;
  ctx.font = `600 13px ${OCR_FONT_MONO}`;
  ctx.fillText('THE SITE, IN FOUR STOPS', colX, topY + 12);

  const rows = screen.rows || [];
  const listTop = topY + 24;
  const rowH = (bottomY - listTop) / Math.max(1, rows.length);
  rows.forEach((row, i) => {
    const y = listTop + i * rowH;
    if (i > 0) {
      ctx.strokeStyle = 'rgba(56, 255, 116, 0.16)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(colX, y);
      ctx.lineTo(W - 68, y);
      ctx.stroke();
    }

    ctx.fillStyle = PF_ACCENT;
    ctx.font = '600 20px "JetBrains Mono", monospace';
    ctx.fillText(row.idx, colX, y + 38);

    ctx.fillStyle = PF_INK;
    ctx.font = `700 23px ${OCR_FONT_SANS}`;
    ctx.fillText(row.title, colX + 46, y + 38);
    const titleW = ctx.measureText(row.title).width;

    ctx.fillStyle = PF_MUTED;
    ctx.font = `500 14px ${OCR_FONT_MONO}`;
    ctx.fillText(row.path || '', colX + 46 + titleW + 14, y + 36);

    ctx.fillStyle = PF_MUTED;
    ctx.font = `400 16px ${OCR_FONT_SANS}`;
    wrapCanvasText(ctx, row.desc || '', colW - 46).slice(0, 2).forEach((line, li) => {
      ctx.fillText(line, colX + 46, y + 66 + li * 22);
    });
  });

  paintPfFoot(ctx, screen, W);
}

// 设计点单页：左侧真实截图，右侧 设计一句话 / 取舍 / 看点
function paintPfCase(ctx, project, screen, imgMap, W, H) {
  paintPfChrome(ctx, project, screen.kicker, W, H);
  const lastSub = paintPfHeadline(ctx, project, screen, W, { titleSize: 46, top: 190, subSize: 18, subLead: 26 });

  const topY = lastSub + 22;
  const bottomY = 742;
  const panelH = bottomY - topY;
  const panelW = 600;
  paintPfPanel(ctx, screen.img, imgMap, screen, topY, panelH, 68, panelW);

  const colX = 68 + panelW + 24;
  const colW = W - 68 - colX;
  let y = topY;

  ctx.fillStyle = PF_ACCENT;
  ctx.font = `600 13px ${OCR_FONT_MONO}`;
  ctx.fillText('DESIGN NOTE', colX, y + 12);

  ctx.fillStyle = PF_ACCENT;
  ctx.font = '700 42px "JetBrains Mono", monospace';
  ctx.fillText(screen.value || '', colX - 2, y + 58);

  ctx.fillStyle = PF_INK;
  ctx.font = `700 20px ${OCR_FONT_SANS}`;
  ctx.fillText(wrapCanvasText(ctx, screen.valueLabel || '', colW)[0] || '', colX, y + 84);

  ctx.fillStyle = PF_MUTED;
  ctx.font = `400 14px ${OCR_FONT_MONO}`;
  let ny = y + 108;
  (screen.notes || []).forEach((note) => {
    ctx.fillText(wrapCanvasText(ctx, note, colW)[0] || '', colX, ny);
    ny += 20;
  });

  ctx.strokeStyle = 'rgba(56, 255, 116, 0.2)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(colX, ny + 2);
  ctx.lineTo(W - 68, ny + 2);
  ctx.stroke();

  y = ny + 2;

  const sectionLabel = (text, yy) => {
    ctx.fillStyle = PF_ACCENT;
    ctx.font = `600 15px ${OCR_FONT_MONO}`;
    ctx.fillText(text, colX, yy);
  };

  sectionLabel('TRADEOFF // 取舍', y + 24);
  y += 42;
  (screen.pains || []).forEach((pain) => {
    ctx.fillStyle = PF_ACCENT;
    ctx.font = '600 16px "JetBrains Mono", monospace';
    ctx.fillText('×', colX + 2, y + 16);
    ctx.fillStyle = PF_INK;
    ctx.font = `400 17px ${OCR_FONT_SANS}`;
    wrapCanvasText(ctx, pain, colW - 26).forEach((line) => {
      ctx.fillText(line, colX + 24, y + 16);
      y += 23;
    });
    y += 3;
  });

  y += 6;
  sectionLabel('DETAILS // 看点', y + 14);
  y += 24;

  const steps = screen.steps || [];
  const colGap = 12;
  const rowGap = 6;
  const boxW = (colW - colGap) / 2;
  const boxH = 46;
  steps.slice(0, 4).forEach((step, i) => {
    const bx = colX + (i % 2) * (boxW + colGap);
    const by = y + Math.floor(i / 2) * (boxH + rowGap);

    ctx.fillStyle = step.ok ? 'rgba(56, 255, 116, 0.16)' : 'rgba(214, 245, 225, 0.04)';
    ctx.fillRect(bx, by, boxW, boxH);
    ctx.strokeStyle = step.ok ? PF_ACCENT : 'rgba(56, 255, 116, 0.3)';
    ctx.lineWidth = step.ok ? 2 : 1.5;
    ctx.strokeRect(bx + 0.75, by + 0.75, boxW - 1.5, boxH - 1.5);

    ctx.fillStyle = PF_ACCENT;
    ctx.font = '500 12px "JetBrains Mono", monospace';
    ctx.fillText(`0${i + 1}`, bx + 10, by + 19);

    ctx.fillStyle = PF_INK;
    ctx.font = `700 15px ${OCR_FONT_SANS}`;
    ctx.fillText(wrapCanvasText(ctx, step.name, boxW - 48)[0] || '', bx + 34, by + 20);

    ctx.fillStyle = step.ok ? PF_ACCENT : PF_MUTED;
    ctx.font = `500 12px ${OCR_FONT_MONO}`;
    ctx.fillText(wrapCanvasText(ctx, step.tool, boxW - 20)[0] || '', bx + 10, by + 38);
  });

  paintPfFoot(ctx, screen, W);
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

export function createProjectTexture(project, screenIdx = 1, onImageReady = null) {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1280;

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
