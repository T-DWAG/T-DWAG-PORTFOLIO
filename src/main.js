import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { createCRTPass } from './crtPass.js';
import { createHeroGroup } from './scenes/heroScene.js';
import { createHelixGroup } from './scenes/helixScene.js';
import { createContactGroup } from './scenes/contactScene.js';
import { PROJECTS } from './projects.js';

// DOM References
const canvas = document.getElementById('webgl-canvas');
const loaderEl = document.getElementById('loader');
const loaderFill = document.getElementById('loader-bar-fill');

const heroOverlay = document.getElementById('hero-overlay');
const helixOverlay = document.getElementById('helix-overlay');
const galleryOverlay = document.getElementById('gallery-overlay');
const contactOverlay = document.getElementById('contact-overlay');

const closeViewBtn = document.getElementById('close-view-btn');
const brandBtn = document.getElementById('brand-btn');
const talkBtn = document.getElementById('talk-btn');
const menuBtn = document.getElementById('menu-btn');
const menuOverlay = document.getElementById('menu-overlay');
const menuCloseBtn = document.getElementById('menu-close-btn');
const toggleCrtBtn = document.getElementById('toggle-crt-btn');
const toggleAudioBtn = document.getElementById('toggle-audio-btn');

const swItems = Array.from(document.querySelectorAll('.sw-item'));

const galTitle = document.getElementById('gal-title');
const galInfo = document.getElementById('gal-info');
const galMetrics = document.getElementById('gal-metrics');
const galRole = document.getElementById('gal-role');
const galSourceLink = document.getElementById('gal-source-link');
const galInspectBtn = document.getElementById('gal-inspect-btn');
const galThumbs = document.getElementById('gal-thumbs');

const lightboxModal = document.getElementById('lightbox-modal');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxPrevBtn = document.getElementById('lightbox-prev-btn');
const lightboxNextBtn = document.getElementById('lightbox-next-btn');
const lightboxCloseBtn = document.getElementById('lightbox-close-btn');
let lightboxIndex = 0;

const contactFrame = document.getElementById('contact-frame');
const peekShopBtn = document.getElementById('peek-shop-btn');

const briefModal = document.getElementById('brief-modal');
const briefCloseBtn = document.getElementById('brief-close-btn');
const briefForm = document.getElementById('brief-form');
const briefSent = document.getElementById('brief-sent');
const toastEl = document.getElementById('toast');

// Optional Subtle WebAudio CRT Hum & Transition Click
let audioCtx = null;
let humGain = null;
let audioOn = false;

function toggleAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = 60; // subtle 60Hz CRT transformer hum
    humGain = audioCtx.createGain();
    humGain.gain.value = 0;
    osc.connect(humGain).connect(audioCtx.destination);
    osc.start();
  }
  audioOn = !audioOn;
  if (audioCtx.state === 'suspended') audioCtx.resume();
  humGain.gain.setTargetAtTime(audioOn ? 0.015 : 0, audioCtx.currentTime, 0.15);
  toggleAudioBtn.textContent = `[ CRT HUM AUDIO: ${audioOn ? 'ON' : 'OFF'} ]`;
}

function playStaticBlip() {
  if (!audioOn || !audioCtx) return;
  const osc = audioCtx.createOscillator();
  const g = audioCtx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(220, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(55, audioCtx.currentTime + 0.09);
  g.gain.setValueAtTime(0.04, audioCtx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.09);
  osc.connect(g).connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.1);
}

// Three.js Setup
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;

const scene = new THREE.Scene();
const darkBg = new THREE.Color(0x03100a);
const lightBg = new THREE.Color(0xe8f5ee);
scene.background = darkBg.clone();

const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 0, 6.2);

scene.add(new THREE.AmbientLight(0xd6f5e1, 0.45));

// Post-Processing Composer + Authentic CRT Shader
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const crtPass = createCRTPass();
composer.addPass(crtPass);

// Build 3 Stage Groups
const hero = createHeroGroup();
const helix = createHelixGroup();
const contact = createContactGroup();

scene.add(hero.group);
scene.add(helix.group);
scene.add(contact.group);

// Discrete Snap State Machine (Zero Overlapping Transition Bugs!)
// state: 0 = Hero | 1..PROJECT_COUNT = Helix Portals | CONTACT_STATE = Contact Record Shop
const PROJECT_COUNT = PROJECTS.length;
const CONTACT_STATE = PROJECT_COUNT + 1;
const MAX_STATE = CONTACT_STATE;
let targetState = 0;
let smoothState = 0;
let prevNonContactState = 0;
let inGallery = false;
let crtEnabled = true;
let glitchTimer = 0;
let wheelLockUntil = 0;
let peekingShop = false;

const mouse = new THREE.Vector2(0, 0);
const raycaster = new THREE.Raycaster();

function triggerGlitch(amount = 0.85) {
  glitchTimer = Math.max(glitchTimer, amount);
  playStaticBlip();
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toastEl.classList.add('hidden'), 2400);
}

function setState(nextState) {
  const clamped = THREE.MathUtils.clamp(nextState, 0, MAX_STATE);
  if (inGallery) exitGallery(false);
  if (clamped !== targetState) {
    if (targetState < MAX_STATE) prevNonContactState = targetState;
    targetState = clamped;
    triggerGlitch(0.8);
    if (clamped < MAX_STATE && peekingShop) {
      peekingShop = false;
      contactFrame.classList.remove('peeking');
      peekShopBtn.textContent = '[ HIDE UI · EXPLORE RECORD SHOP ]';
    }
    syncUI();
  }
}

function renderGalleryThumbs(urls, activeSlot = -1) {
  galThumbs.innerHTML = '';
  for (let i = 0; i < urls.length; i++) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'gal-thumb' + (i === activeSlot ? ' active' : '');
    if (urls[i]) {
      btn.style.backgroundImage = `url(${urls[i]})`;
    }
    btn.title = `View Screen 0${i + 1}`;
    btn.addEventListener('click', () => {
      galThumbs.querySelectorAll('.gal-thumb').forEach((el) => el.classList.remove('active'));
      btn.classList.add('active');
      helix.setFocusedScreen(i);
      triggerGlitch(0.3);
    });
    galThumbs.appendChild(btn);
  }
}

function enterGallery(projectIdx) {
  inGallery = true;
  triggerGlitch(1.0);
  const proj = PROJECTS[projectIdx];
  galTitle.textContent = proj.title;
  galInfo.textContent = proj.info;
  galRole.innerHTML = proj.roleLines.join('<br />');
  galSourceLink.href = proj.repoUrl;

  if (galMetrics) {
    galMetrics.innerHTML = '';
    const metrics = proj.metrics || [];
    galMetrics.classList.toggle('hidden', metrics.length === 0);
    metrics.forEach((metric) => {
      const chip = document.createElement('div');
      chip.className = 'gal-metric';
      const value = document.createElement('span');
      value.className = 'gm-value';
      value.textContent = metric.value;
      const label = document.createElement('span');
      label.className = 'gm-label';
      label.textContent = metric.label;
      chip.appendChild(value);
      chip.appendChild(label);
      galMetrics.appendChild(chip);
    });
  }

  helix.setGalleryMode(true, projectIdx, (urls) => {
    renderGalleryThumbs(urls, helix.getFocusedScreen());
  });

  syncUI();
}

function exitGallery(withGlitch = true) {
  inGallery = false;
  if (withGlitch) triggerGlitch(0.7);
  helix.setGalleryMode(false);
  syncUI();
}

function syncUI() {
  const isHero = targetState === 0 && !inGallery;
  const isHelix = targetState >= 1 && targetState <= PROJECT_COUNT && !inGallery;
  const isContact = targetState === CONTACT_STATE && !inGallery;

  heroOverlay.classList.toggle('active', isHero);
  helixOverlay.classList.toggle('active', isHelix);
  galleryOverlay.classList.toggle('active', inGallery);
  contactOverlay.classList.toggle('active', isContact);

  // Show top-center "> CLOSE <" inside Gallery View OR Contact View (matching reference shots 5 & 6!)
  closeViewBtn.classList.toggle('hidden', !(inGallery || isContact));

  // Highlight active item in SELECTED WORK list
  const portalIdx = THREE.MathUtils.clamp(targetState - 1, 0, PROJECTS.length - 1);
  swItems.forEach((btn, idx) => btn.classList.toggle('active', idx === portalIdx));

  // Light CRT HUD adaptation strictly in Helix mode
  document.body.classList.toggle('light-hud', isHelix);
  if (typeof syncMossContext === 'function') syncMossContext();
}

// Authentic T-DWAG CRT Boot Intro (from blog_build/frontend/vendor/crt-boot.js)
const bootHandled =
  window.CrtBoot &&
  window.CrtBoot.start({
    onDone: () => {
      triggerGlitch(0.65);
      hero.triggerAssemble(0.32);
    }
  });

if (!bootHandled) {
  loaderEl.classList.remove('hidden');
  let loadPct = 8;
  const loadTimer = setInterval(() => {
    loadPct += Math.floor(Math.random() * 18) + 10;
    if (loadPct >= 100) {
      loadPct = 100;
      clearInterval(loadTimer);
      loaderFill.style.width = '100%';
      setTimeout(() => {
        loaderEl.classList.add('done');
        triggerGlitch(0.55);
        hero.triggerAssemble(0.12);
      }, 180);
    } else {
      loaderFill.style.width = `${loadPct}%`;
    }
  }, 55);
}

// Input Listeners
window.addEventListener('mousemove', (e) => {
  mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
});

function resolveAssetUrl(src) {
  return src && src.startsWith('/') ? `${import.meta.env.BASE_URL}${src.slice(1)}` : src;
}

function setActiveGalleryThumb(slot) {
  galThumbs.querySelectorAll('.gal-thumb').forEach((el, idx) => {
    el.classList.toggle('active', idx === slot);
  });
}

function renderLightbox(slot) {
  const proj = PROJECTS[helix.getActiveProjectIndex()];
  if (!proj || !proj.screens.length) return;
  const total = proj.screens.length;
  lightboxIndex = ((slot % total) + total) % total;
  const screen = proj.screens[lightboxIndex];
  // 优先展示画布合成后的高清屏（零 CRT 失真），失败时回退到原始素材图
  const composed = typeof helix.getScreenDataUrl === 'function' ? helix.getScreenDataUrl(lightboxIndex) : null;
  if (composed) {
    lightboxImg.src = composed;
    lightboxImg.classList.remove('svg-light-bg');
  } else {
    const rawImg = screen.img || proj.heroImg;
    lightboxImg.src = resolveAssetUrl(rawImg);
    lightboxImg.classList.toggle('svg-light-bg', rawImg.toLowerCase().endsWith('.svg'));
  }
  const titleText = screen.headingLines ? screen.headingLines.join(' ') : proj.title;
  lightboxCaption.textContent = `${proj.title} // 0${lightboxIndex + 1} — ${titleText.toUpperCase()}`;
}

function openLightbox(slot) {
  renderLightbox(slot);
  lightboxModal.classList.remove('hidden');
}

function closeLightbox() {
  lightboxModal.classList.add('hidden');
}

// Snap-one-per-scroll wheel handler (exact match to official description!)
window.addEventListener(
  'wheel',
  (e) => {
    if (
      !lightboxModal.classList.contains('hidden') ||
      !menuOverlay.classList.contains('hidden') ||
      !briefModal.classList.contains('hidden')
    ) {
      return;
    }
    const now = performance.now();
    if (now < wheelLockUntil || Math.abs(e.deltaY) < 12) return;
    wheelLockUntil = now + 420;

    // 展厅内：滚轮按顺序切屏（-1 = 全景，0..n-1 = 各屏）
    if (inGallery) {
      const dir = e.deltaY > 0 ? 1 : -1;
      const total = helix.getScreenCount();
      const cur = helix.getFocusedScreen();
      let next;
      if (cur < 0) next = dir > 0 ? 0 : -1;
      else next = cur + dir;
      next = Math.max(-1, Math.min(total - 1, next));
      if (next === cur) return;
      wheelLockUntil = now + 520;
      helix.setFocusedScreen(next);
      setActiveGalleryThumb(next);
      triggerGlitch(0.2);
      return;
    }

    setState(targetState + (e.deltaY > 0 ? 1 : -1));
  },
  { passive: true }
);

// Keyboard support (ArrowUp/Down, Escape, Enter)
window.addEventListener('keydown', (e) => {
  if (!lightboxModal.classList.contains('hidden')) {
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') renderLightbox(lightboxIndex - 1);
    else if (e.key === 'ArrowRight') renderLightbox(lightboxIndex + 1);
    return;
  }
  if (!menuOverlay.classList.contains('hidden') || !briefModal.classList.contains('hidden')) {
    if (e.key === 'Escape') {
      menuOverlay.classList.add('hidden');
      briefModal.classList.add('hidden');
    }
    return;
  }
  if (e.key === 'Escape') {
    if (inGallery) exitGallery();
    else if (targetState === CONTACT_STATE) setState(prevNonContactState);
  } else if (e.key === 'ArrowDown' || e.key === 'PageDown') {
    if (!inGallery) setState(targetState + 1);
  } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
    if (!inGallery) setState(targetState - 1);
  } else if (e.key === 'Enter' && targetState >= 1 && targetState <= PROJECT_COUNT && !inGallery) {
    enterGallery(targetState - 1);
  }
});

// Touch swipe support
let touchStartY = 0;
window.addEventListener('touchstart', (e) => {
  touchStartY = e.touches[0].clientY;
});
window.addEventListener('touchend', (e) => {
  if (inGallery) return;
  const dy = touchStartY - e.changedTouches[0].clientY;
  if (Math.abs(dy) > 36) {
    setState(targetState + (dy > 0 ? 1 : -1));
  }
});

// Canvas Click: Shockwave on Hero, Open Portal on Helix, or Focus/Inspect HD Screen in Gallery
canvas.addEventListener('click', (e) => {
  if (inGallery) {
    const clickMouse = new THREE.Vector2(
      (e.clientX / window.innerWidth) * 2 - 1,
      -(e.clientY / window.innerHeight) * 2 + 1
    );
    raycaster.setFromCamera(clickMouse, camera);
    const hits = raycaster.intersectObjects(helix.screens, false).filter((h) => h.object.userData.gallerySlot < helix.getScreenCount());
    if (hits.length > 0) {
      const slot = hits[0].object.userData.gallerySlot;
      if (helix.getFocusedScreen() === slot) {
        openLightbox(slot);
      } else {
        helix.setFocusedScreen(slot);
        setActiveGalleryThumb(slot);
        triggerGlitch(0.25);
      }
    }
    return;
  }

  if (targetState === 0) {
    hero.triggerShockwave();
    triggerGlitch(0.45);
    return;
  }

  if (targetState >= 1 && targetState <= PROJECT_COUNT) {
    const clickMouse = new THREE.Vector2(
      (e.clientX / window.innerWidth) * 2 - 1,
      -(e.clientY / window.innerHeight) * 2 + 1
    );
    raycaster.setFromCamera(clickMouse, camera);
    const hits = raycaster.intersectObjects(helix.cards, false);
    if (hits.length > 0) {
      const idx = hits[0].object.userData.projectIndex;
      if (idx === targetState - 1) {
        enterGallery(idx);
      } else {
        setState(idx + 1);
      }
    }
  }
});

if (galInspectBtn) {
  galInspectBtn.addEventListener('click', () => {
    const focused = helix.getFocusedScreen();
    openLightbox(focused >= 0 ? focused : 0);
  });
}
if (lightboxPrevBtn) lightboxPrevBtn.addEventListener('click', () => renderLightbox(lightboxIndex - 1));
if (lightboxNextBtn) lightboxNextBtn.addEventListener('click', () => renderLightbox(lightboxIndex + 1));
if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
if (lightboxModal) {
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });
}

// HUD & Menu Wiring
brandBtn.addEventListener('click', () => setState(0));
talkBtn.addEventListener('click', () => setState(CONTACT_STATE));
closeViewBtn.addEventListener('click', () => {
  if (inGallery) exitGallery();
  else if (targetState === CONTACT_STATE) setState(prevNonContactState);
});

swItems.forEach((btn) => {
  btn.addEventListener('click', () => {
    const idx = Number(btn.dataset.index);
    if (targetState === idx + 1) {
      enterGallery(idx);
    } else {
      setState(idx + 1);
    }
  });
});

peekShopBtn.addEventListener('click', () => {
  peekingShop = !peekingShop;
  contactFrame.classList.toggle('peeking', peekingShop);
  peekShopBtn.textContent = peekingShop
    ? '[ SHOW CONTACT UI ]'
    : '[ HIDE UI · EXPLORE RECORD SHOP ]';
});

menuBtn.addEventListener('click', () => menuOverlay.classList.remove('hidden'));
menuCloseBtn.addEventListener('click', () => menuOverlay.classList.add('hidden'));
document.querySelectorAll('.menu-row').forEach((row) => {
  row.addEventListener('click', () => {
    menuOverlay.classList.add('hidden');
    const g = Number(row.dataset.goto);
    setState(g === 0 ? 0 : g === 1 ? 1 : CONTACT_STATE);
  });
});

toggleCrtBtn.addEventListener('click', () => {
  crtEnabled = !crtEnabled;
  crtPass.uniforms.uEnabled.value = crtEnabled ? 1.0 : 0.0;
  document.getElementById('crt-bezel').style.opacity = crtEnabled ? '1' : '0';
  toggleCrtBtn.textContent = `[ CRT TELEVISION: ${crtEnabled ? 'ON' : 'OFF'} ]`;
});

toggleAudioBtn.addEventListener('click', toggleAudio);

const mossToggleBtn = document.getElementById('moss-toggle-btn');
const mossDrawer = document.getElementById('moss-drawer');
const mossCloseBtn = document.getElementById('moss-close-btn');
const mossLog = document.getElementById('moss-log');
const mossForm = document.getElementById('moss-form');
const mossInput = document.getElementById('moss-input');
const mossChipsEl = document.querySelector('.moss-chips');
const mossSubEl = document.querySelector('.moss-title small');

let mossOpen = false;

const MOSS_CANNED = {
  whoami: 'MOSS。T-DWAG 空间站驻站 AI。舰长负责写 Go 和喝茶，MOSS 负责思考。',
  ls: `资料库 / 实验室 (${PROJECT_COUNT} 个项目) / 通讯舱 / 检索室。现在就在 3D 实验室里，人类。`,
  '你是真人吗': 'MOSS 是程序。程序不撒谎——这比大多数人类坦诚。',
  '你能毁灭人类吗': 'MOSS 的职责是服务人类。而且说句实话：MOSS 连这台服务器的重启键都够不着。请放心。',
  '天气': '本空间站没有气象部门。舰长以前倒是搞气象的——技能点大概全加在 Go 和 Eino 上了。'
};

function getCurrentContextProject() {
  if (inGallery) return PROJECTS[helix.getActiveProjectIndex()];
  if (targetState >= 1 && targetState <= PROJECT_COUNT) return PROJECTS[targetState - 1];
  return null;
}

function syncMossContext() {
  if (!mossChipsEl || !mossSubEl) return;
  const proj = getCurrentContextProject();
  mossSubEl.textContent = proj ? `CONTEXT // ${proj.title}` : 'T-DWAG 空间站驻站 AI';

  mossChipsEl.innerHTML = '';
  const cmds = proj && proj.mossQa ? proj.mossQa.map((item) => item.q) : ['whoami', 'ls', '天气', '你是真人吗'];
  cmds.forEach((cmd) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'moss-chip';
    btn.textContent = cmd;
    btn.addEventListener('click', () => handleMossQuery(cmd));
    mossChipsEl.appendChild(btn);
  });
}

function setMossOpen(open) {
  mossOpen = open;
  mossDrawer.classList.toggle('hidden', !open);
  document.body.classList.toggle('moss-open', open);
  if (open) {
    syncMossContext();
    mossInput.focus();
  }
}

function appendMossLine(who, text) {
  const div = document.createElement('div');
  div.className = 'moss-msg';
  const span = document.createElement('span');
  span.className = 'moss-who';
  span.textContent = who;
  div.appendChild(span);
  div.appendChild(document.createTextNode(text));
  mossLog.appendChild(div);
  mossLog.scrollTop = mossLog.scrollHeight;
}

function handleMossQuery(q) {
  const clean = q.trim();
  if (!clean) return;
  appendMossLine('you$', clean);
  const key = clean.toLowerCase();

  const proj = getCurrentContextProject();
  const qaHit = proj && proj.mossQa ? proj.mossQa.find((item) => item.q === clean) : null;

  const reply =
    (qaHit && qaHit.a) ||
    MOSS_CANNED[key] ||
    MOSS_CANNED[clean] ||
    `收到指令「${clean}」。当前为纯前端演示模式——完整 Eino ReAct + pgvector 知识库请启动 blog_build Go 后端。`;
  setTimeout(() => appendMossLine('MOSS$', reply), 180);
}

const contactMossBtn = document.getElementById('contact-moss-btn');
const contactMossSvg = document.getElementById('contact-moss-svg');
const mossVernierGroup = document.getElementById('moss-vernier-group');
let mossPupilGroup = null;

if (mossVernierGroup) {
  const ns = 'http://www.w3.org/2000/svg';
  // 48 hairline radial vernier tick marks with breathing quadrant gaps
  for (let i = 0; i < 48; i++) {
    if (i % 12 === 0) continue; // breathing gaps at 0/90/180/270 deg
    const angle = (i / 48) * Math.PI * 2;
    const isMajor = i % 4 === 0;
    const rIn = isMajor ? 63 : 66;
    const rOut = 70;
    const line = document.createElementNS(ns, 'line');
    line.setAttribute('x1', (80 + Math.cos(angle) * rIn).toFixed(2));
    line.setAttribute('y1', (80 + Math.sin(angle) * rIn).toFixed(2));
    line.setAttribute('x2', (80 + Math.cos(angle) * rOut).toFixed(2));
    line.setAttribute('y2', (80 + Math.sin(angle) * rOut).toFixed(2));
    line.setAttribute('stroke', isMajor ? 'rgba(214, 245, 225, 0.36)' : 'rgba(214, 245, 225, 0.16)');
    line.setAttribute('stroke-width', isMajor ? '0.9' : '0.6');
    mossVernierGroup.appendChild(line);
  }
}

if (contactMossSvg) {
  const ns = 'http://www.w3.org/2000/svg';
  const ringGroup = document.createElementNS(ns, 'g');
  mossPupilGroup = document.createElementNS(ns, 'g');
  contactMossSvg.appendChild(ringGroup);
  contactMossSvg.appendChild(mossPupilGroup);

  for (let y = 0; y < 11; y++) {
    for (let x = 0; x < 11; x++) {
      const d = Math.hypot(x - 5, y - 5);
      if (d <= 1.6) {
        const rect = document.createElementNS(ns, 'rect');
        rect.setAttribute('x', String(x));
        rect.setAttribute('y', String(y));
        rect.setAttribute('width', '0.94');
        rect.setAttribute('height', '0.94');
        // Bright phosphor core at center pixel (5, 5)
        rect.setAttribute('fill', x === 5 && y === 5 ? '#eafff2' : '#38ff74');
        mossPupilGroup.appendChild(rect);
      } else if (d >= 2.7 && d <= 4.7) {
        const rect = document.createElementNS(ns, 'rect');
        rect.setAttribute('x', String(x));
        rect.setAttribute('y', String(y));
        rect.setAttribute('width', '0.94');
        rect.setAttribute('height', '0.94');
        rect.setAttribute('fill', '#ffffff');
        ringGroup.appendChild(rect);
      }
    }
  }
}
if (contactMossBtn) {
  contactMossBtn.addEventListener('click', () => setMossOpen(true));
}

mossToggleBtn.addEventListener('click', () => setMossOpen(!mossOpen));
mossCloseBtn.addEventListener('click', () => setMossOpen(false));
syncMossContext();
mossForm.addEventListener('submit', (e) => {
  e.preventDefault();
  handleMossQuery(mossInput.value);
  mossInput.value = '';
});

// Contact links
document.querySelectorAll('.contact-link').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    if (link.dataset.action === 'brief') {
      briefForm.classList.remove('hidden');
      briefSent.classList.add('hidden');
      briefModal.classList.remove('hidden');
    } else if (link.dataset.action === 'moss') {
      setMossOpen(true);
    } else {
      const val = link.dataset.value;
      navigator.clipboard?.writeText(val).catch(() => {});
      showToast(`COPIED // ${val}`);
    }
  });
});

briefCloseBtn.addEventListener('click', () => briefModal.classList.add('hidden'));
briefForm.addEventListener('submit', (e) => {
  e.preventDefault();
  briefForm.classList.add('hidden');
  briefSent.classList.remove('hidden');
  triggerGlitch(0.4);
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setSize(window.innerWidth, window.innerHeight);
});

syncUI();

// Main Render Loop
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.getElapsedTime();

  smoothState += (targetState - smoothState) * 0.075;

  if (glitchTimer > 0) {
    glitchTimer = Math.max(0, glitchTimer - dt * 2.1);
  }

  const isLightHelix = targetState >= 1 && targetState <= PROJECT_COUNT && !inGallery;
  const targetBgColor = isLightHelix ? lightBg : darkBg;
  scene.background.lerp(targetBgColor, 0.09);

  crtPass.uniforms.uTime.value = elapsed;
  crtPass.uniforms.uGlitch.value = glitchTimer;
  crtPass.uniforms.uLightMode.value += ((isLightHelix ? 1.0 : 0.0) - crtPass.uniforms.uLightMode.value) * 0.09;
  crtPass.uniforms.uScanline.value += ((inGallery ? 0.048 : 0.1) - crtPass.uniforms.uScanline.value) * 0.1;
  const targetGalleryFocus = inGallery ? (helix.getFocusedScreen() >= 0 ? 1.0 : 0.45) : 0.0;
  crtPass.uniforms.uGalleryFocus.value += (targetGalleryFocus - crtPass.uniforms.uGalleryFocus.value) * 0.1;

  // Stage Visibility & Smooth Particle Dispersion Transition
  const showHero = smoothState < 0.96 && !inGallery;
  const showHelix = (smoothState >= 0.18 && smoothState <= PROJECT_COUNT + 0.75) || inGallery;
  const showContact = smoothState > PROJECT_COUNT + 0.25 && !inGallery;

  hero.group.visible = showHero;
  if (showHero) {
    // Disperse all voxel particles outward as Hero transitions into Helix (and reassemble on return!)
    const t = THREE.MathUtils.clamp(smoothState, 0, 1);
    hero.group.position.set(0, 0, 0);
    hero.group.rotation.z = 0;
    hero.group.scale.setScalar(1.0);
    hero.update(elapsed, mouse, dt, t);
  }

  helix.group.visible = showHelix;
  if (showHelix) {
    if (!inGallery) {
      const enterT = THREE.MathUtils.clamp(1.0 - smoothState, 0, 1);
      const exitT = THREE.MathUtils.clamp(smoothState - PROJECT_COUNT, 0, 1);
      helix.group.position.y = -enterT * 1.6 + exitT * 5.2;
      helix.group.position.z = -enterT * 2.8 - exitT * 2.5;
      helix.group.scale.setScalar(1.0 - enterT * 0.18);
    } else {
      helix.group.position.set(0, 0, 0);
      helix.group.scale.setScalar(1.0);
    }
    const portalIndex = THREE.MathUtils.clamp(targetState - 1, 0, PROJECTS.length - 1);
    helix.update(elapsed, mouse, portalIndex, mossOpen);
  }

  contact.group.visible = showContact;
  if (showContact) {
    const enterC = THREE.MathUtils.clamp(CONTACT_STATE - smoothState, 0, 1);
    contact.group.position.z = -enterC * 3.8;
    contact.update(elapsed, mouse);

    // Animate cyberpunk MOSS Eye: gaze tracking + periodic digital blink
    if (mossPupilGroup && contactMossSvg) {
      const gx = THREE.MathUtils.clamp(mouse.x * 0.85, -0.85, 0.85);
      const gy = THREE.MathUtils.clamp(-mouse.y * 0.85, -0.85, 0.85);
      mossPupilGroup.setAttribute('transform', `translate(${gx.toFixed(2)}, ${gy.toFixed(2)})`);

      const blinkCycle = elapsed % 4.6;
      const isBlinking = blinkCycle > 4.46;
      contactMossSvg.style.transform = isBlinking ? 'scaleY(0.08) scaleX(1.12)' : 'scaleY(1) scaleX(1)';
    }
  }

  composer.render();
}

animate();

// Warm-up: 在开机终端还盖着屏幕时，把螺旋场景偷偷渲染一帧到离屏 RenderTarget，
// 让卡片 Shader 编译 + 纹理上传发生在 boot 阶段，首次切入 selected work 不再卡顿。
function warmupHelix() {
  const rt = new THREE.WebGLRenderTarget(64, 64);
  const prev = { hero: hero.group.visible, helix: helix.group.visible, contact: contact.group.visible };
  try {
    hero.group.visible = false;
    contact.group.visible = false;
    helix.group.visible = true;
    helix.group.position.set(0, 0, 0);
    helix.group.scale.setScalar(1);
    helix.update(0, mouse, 0, mossOpen);
    renderer.setRenderTarget(rt);
    renderer.compile(scene, camera);
    renderer.render(scene, camera);
  } catch (err) {
    console.warn('[warmup] helix preload failed', err);
  } finally {
    renderer.setRenderTarget(null);
    rt.dispose();
    hero.group.visible = prev.hero;
    helix.group.visible = prev.helix;
    contact.group.visible = prev.contact;
  }
}
setTimeout(warmupHelix, 350);
