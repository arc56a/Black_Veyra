/* =========================================================
   BLACK VEYRA — نظام اللغات (عربي / English)
   ========================================================= */
const I18N = {
  ar: {
    dir: 'rtl',
    title: 'BLACK VEYRA — استديو ألعاب مستقل',
    metaDesc: 'BLACK VEYRA — استديو ألعاب مستقل.',
    switchBtn: 'EN',
    switchAria: 'Switch to English',
    gateAria: 'اضغط للدخول',
    gateHintTouch: 'المس الشعار للدخول',
    gateHintMouse: 'اضغط على الشعار للدخول',
    gateSub: '🎧 التجربة أجمل مع الصوت',
    musicAria: 'إيقاف/تشغيل الموسيقى',
    studioBio: 'استديو ألعاب مستقل يصنع عوالم مظلمة وقصصًا لا تُنسى.',
    exploreGames: 'استكشف ألعابنا',
    contactUs: 'تواصل معنا',
    gamesTitle: 'ألعاب الاستديو',
    gamesSub: 'أعمالنا المنشورة وتحت التطوير',
    followTitle: 'تابعنا',
    whatsappLabel: 'قناة واتساب',
    rights: 'جميع الحقوق محفوظة',
    closeAria: 'إغلاق',
    enterGame: 'دخول إلى ملف اللعبة ←',
    backToStudio: 'العودة للاستديو',
    downloadTitle: 'منصات التحميل',
    screenshotsTitle: 'صور عن اللعبة',
    screenshotsCount: (n) => (n ? `${n} صور` : 'قريبًا'),
    screenshotSoon: (i) => `لقطة #${i} · قريبًا`,
    aboutTitle: 'عن اللعبة',
    infoTitle: 'حول اللعبة ومعلومات المطوّر',
    soon: 'قريبًا',
    labels: {
      studio: 'الاستديو',
      status: 'الحالة',
      developer: 'المطوّر',
      teamSize: 'عدد المطوّرين',
      nationality: 'جنسية المطوّر',
      platforms: 'المنصّات',
      expectedRelease: 'الإصدار المتوقع',
    },
  },
  en: {
    dir: 'ltr',
    title: 'BLACK VEYRA — Independent Game Studio',
    metaDesc: 'BLACK VEYRA — Independent Game Studio.',
    switchBtn: 'عربي',
    switchAria: 'التبديل إلى العربية',
    gateAria: 'Click to enter',
    gateHintTouch: 'Tap the logo to enter',
    gateHintMouse: 'Click the logo to enter',
    gateSub: '🎧 Best experienced with sound',
    musicAria: 'Toggle music',
    studioBio: 'An independent game studio crafting dark worlds and unforgettable stories.',
    exploreGames: 'Explore Our Games',
    contactUs: 'Contact Us',
    gamesTitle: 'Studio Games',
    gamesSub: 'Our released and upcoming titles',
    followTitle: 'Follow Us',
    whatsappLabel: 'WhatsApp Channel',
    rights: 'All rights reserved',
    closeAria: 'Close',
    enterGame: 'View Game Profile →',
    backToStudio: 'Back to Studio',
    downloadTitle: 'Available On',
    screenshotsTitle: 'Screenshots',
    screenshotsCount: (n) => (n ? `${n} images` : 'Coming soon'),
    screenshotSoon: (i) => `Shot #${i} · Coming soon`,
    aboutTitle: 'About This Game',
    infoTitle: 'Game & Developer Info',
    soon: 'Coming Soon',
    labels: {
      studio: 'Studio',
      status: 'Status',
      developer: 'Developer',
      teamSize: 'Team Size',
      nationality: 'Nationality',
      platforms: 'Platforms',
      expectedRelease: 'Expected Release',
    },
  },
};

/* =========================================================
   BLACK VEYRA — قائمة الألعاب وملفاتها الشخصية
   لإضافة لعبة جديدة: أضف كائنًا جديدًا داخل المصفوفة GAMES
   ========================================================= */
const GAMES = [
  {
    id: 'al-futuhat',
    titleAr: 'الفتوحات',
    titleEn: 'AL-FUTUHAT',
    tagline: {
      ar: 'ابنِ مملكتك، قد جيشك، واكتب تاريخك.',
      en: 'Build your kingdom, lead your army, and write your history.',
    },
    genre: {
      ar: 'استراتيجية · بناء ممالك · معارك',
      en: 'Strategy · Kingdom Building · Battles',
    },
    status: 'dev',
    statusLabel: {
      ar: 'قريبًا · قيد التطوير',
      en: 'Coming Soon · In Development',
    },
    icon: 'assets/al-futuhat-icon.png',
    banner: 'assets/al-futuhat-banner.png',
    description: {
      ar: [
        '⚔️ الفتوحات | AL-FUTUHAT',
        'المجتمع الرسمي للعبة الفتوحات، عالم استراتيجي يجمع بين بناء الممالك، قيادة الجيوش وخوض المعارك الملحمية.',
        'تابع أخبار التطوير، التحديثات والمحتوى الحصري، وكن جزءًا من صناعة التاريخ.',
        '🏰 ابنِ مملكتك، قد جيشك، واكتب تاريخك.',
        '© BLACKVEYRA Studio',
      ],
      en: [
        '⚔️ AL-FUTUHAT | الفتوحات',
        'The official community for Al-Futuhat, a strategic world combining kingdom building, commanding armies, and waging epic battles.',
        'Follow development news, updates, and exclusive content, and become part of making history.',
        '🏰 Build your kingdom, lead your army, and write your history.',
        '© BLACKVEYRA Studio',
      ],
    },
    // أزرار التحميل — ضع الروابط في url لاحقًا
    stores: [
      {
        id: 'play',
        name: 'Google Play',
        status: { ar: 'قريبًا', en: 'Coming Soon' },
        url: '',
      },
      {
        id: 'steam',
        name: 'Steam',
        status: { ar: 'لم يصدر بعد', en: 'Not Released Yet' },
        url: '',
      },
    ],
    // صور من داخل اللعبة (تُعرض بطريقة سوق بلاي) — أضف مسارات الصور هنا لاحقًا
    screenshots: [],
    // معلومات حول اللعبة والمطوّر
    info: {
      studio: 'BLACK VEYRA Studio',
      developer: { ar: 'عمار', en: 'Ammar' },
      teamSize: '1',
      nationality: { ar: 'العراق', en: 'Iraq' },
      platforms: { ar: 'موبايل و PC (قريبًا)', en: 'Mobile & PC (Coming Soon)' },
      expectedRelease: '2027',
    },
  },
];

const STORE_ICONS = {
  play: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/></svg>`,
  steam: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.605 0 11.979 0zM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.454 1.012H7.54zm11.415-9.303c0-1.662-1.353-3.015-3.015-3.015-1.665 0-3.015 1.353-3.015 3.015 0 1.665 1.35 3.015 3.015 3.015 1.663 0 3.015-1.35 3.015-3.015zm-5.273-.005c0-1.252 1.013-2.266 2.265-2.266 1.249 0 2.266 1.014 2.266 2.266 0 1.251-1.017 2.265-2.266 2.265-1.253 0-2.265-1.014-2.265-2.265z"/></svg>`,
};

let currentLang = localStorage.getItem('bv-lang') === 'en' ? 'en' : 'ar';
let activeGameId = null;

const pick = (val) => (val && typeof val === 'object' ? val[currentLang] || val.ar || '' : val || '');
const t = () => I18N[currentLang];

const grid = document.getElementById('gamesGrid');
const profileEl = document.getElementById('gameProfile');
const lightboxEl = document.getElementById('lightbox');
const lightboxImg = lightboxEl.querySelector('img');
const langToggle = document.getElementById('langToggle');
const metaDescEl = document.querySelector('meta[name="description"]');

function gameCard(game, visible = false) {
  const isLive = game.status === 'live';
  const mainTitle = currentLang === 'ar' ? game.titleAr : game.titleEn;
  const subTitle = currentLang === 'ar' ? game.titleEn : game.titleAr;
  return `
    <button type="button" class="game-card reveal${visible ? ' is-visible' : ''}" data-game-id="${game.id}">
      <div class="game-cover">
        <span class="game-status ${isLive ? 'game-status--live' : ''}">${pick(game.statusLabel)}</span>
        <img src="${game.banner}" alt="${mainTitle}" loading="lazy">
      </div>
      <div class="game-body">
        <div class="game-card-head">
          <img class="game-card-icon" src="${game.icon}" alt="${mainTitle}" loading="lazy">
          <div>
            <h3>${mainTitle}</h3>
            <p class="game-en">${subTitle}</p>
            <p class="game-genre">${pick(game.genre)}</p>
          </div>
        </div>
        <p class="game-desc">${pick(game.tagline)}</p>
        <span class="game-cta">${t().enterGame}</span>
      </div>
    </button>`;
}

function renderGamesGrid(visible = false) {
  grid.classList.toggle('games-grid--single', GAMES.length === 1);
  grid.innerHTML = GAMES.map((g) => gameCard(g, visible)).join('');
}

renderGamesGrid(false);

/* ---------- ملف اللعبة الشخصي (نمط سوق بلاي) ---------- */
function infoItem(label, value) {
  const val = pick(value);
  const empty = !val;
  return `
    <div class="gp-info-item">
      <span class="gp-info-label">${label}</span>
      <span class="gp-info-val ${empty ? 'gp-info-val--empty' : ''}">${empty ? t().soon : val}</span>
    </div>`;
}

function renderStores(stores = []) {
  if (!stores.length) return '';
  return `
    <section class="gp-section">
      <div class="gp-section-title">
        <h2>${t().downloadTitle}</h2>
      </div>
      <div class="gp-stores">
        ${stores.map((s) => {
          const icon = STORE_ICONS[s.id] || '';
          const status = pick(s.status);
          const tag = s.url ? 'a' : 'div';
          const attrs = s.url
            ? `href="${s.url}" target="_blank" rel="noopener"`
            : `aria-disabled="true"`;
          return `
            <${tag} class="gp-store gp-store--${s.id}${s.url ? '' : ' gp-store--disabled'}" ${attrs}>
              <span class="gp-store-icon">${icon}</span>
              <span class="gp-store-meta">
                <span class="gp-store-name">${s.name}</span>
                <span class="gp-store-status">${status}</span>
              </span>
            </${tag}>`;
        }).join('')}
      </div>
    </section>`;
}

function renderGallery(shots, title) {
  if (shots.length) {
    return shots.map((src, i) => `
      <button type="button" class="gp-shot" data-shot="${src}" aria-label="${title} ${i + 1}">
        <img src="${src}" alt="${title} — ${i + 1}" loading="lazy">
      </button>`).join('');
  }
  const placeholderSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.5"/><path d="M21 16l-5-4.5-4 3.5-2.5-2L3 18"/></svg>`;
  return Array.from({ length: 3 }, (_, i) => `
    <div class="gp-shot gp-shot--empty">
      ${placeholderSvg}
      <span>${t().screenshotSoon(i + 1)}</span>
    </div>`).join('');
}

function openGameProfile(id, pushHash = true, preserveScroll = false) {
  const game = GAMES.find((g) => g.id === id);
  if (!game) return;

  activeGameId = game.id;
  const prevScroll = preserveScroll ? profileEl.scrollTop : 0;
  const info = game.info || {};
  const labels = t().labels;
  const mainTitle = currentLang === 'ar' ? game.titleAr : game.titleEn;
  const subTitle = currentLang === 'ar' ? game.titleEn : game.titleAr;
  const desc = pick(game.description);

  profileEl.innerHTML = `
    <button type="button" class="gp-back" id="gpBack" aria-label="${t().backToStudio}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>
    </button>

    <div class="gp-banner">
      <img src="${game.banner}" alt="${mainTitle}">
    </div>

    <div class="gp-inner">
      <div class="gp-head">
        <img class="gp-icon" src="${game.icon}" alt="${mainTitle}">
        <div class="gp-titles">
          <h1>${mainTitle}</h1>
          <p class="gp-en">${subTitle}</p>
          <p class="gp-studio">${info.studio || 'BLACK VEYRA Studio'}</p>
        </div>
      </div>

      <div class="gp-badges">
        <span class="gp-badge gp-badge--status"><span class="dot"></span>${pick(game.statusLabel)}</span>
        <span class="gp-badge">${pick(game.genre)}</span>
      </div>

      ${renderStores(game.stores)}

      <section class="gp-section">
        <div class="gp-section-title">
          <h2>${t().screenshotsTitle}</h2>
          <span>${t().screenshotsCount(game.screenshots.length)}</span>
        </div>
        <div class="gp-gallery">
          ${renderGallery(game.screenshots, mainTitle)}
        </div>
      </section>

      <section class="gp-section">
        <div class="gp-section-title">
          <h2>${t().aboutTitle}</h2>
        </div>
        <div class="gp-about">
          ${desc.map((p) => `<p>${p}</p>`).join('')}
        </div>
      </section>

      <section class="gp-section">
        <div class="gp-section-title">
          <h2>${t().infoTitle}</h2>
        </div>
        <div class="gp-info-grid">
          ${infoItem(labels.studio, info.studio)}
          ${infoItem(labels.status, game.statusLabel)}
          ${infoItem(labels.developer, info.developer)}
          ${infoItem(labels.teamSize, info.teamSize)}
          ${infoItem(labels.nationality, info.nationality)}
          ${infoItem(labels.platforms, info.platforms)}
          ${infoItem(labels.expectedRelease, info.expectedRelease)}
        </div>
      </section>
    </div>
  `;

  profileEl.scrollTop = prevScroll;
  profileEl.classList.add('is-open');
  profileEl.setAttribute('aria-hidden', 'false');
  document.body.classList.add('profile-open');

  document.getElementById('gpBack').addEventListener('click', closeGameProfile);
  profileEl.querySelectorAll('[data-shot]').forEach((btn) => {
    btn.addEventListener('click', () => {
      lightboxImg.src = btn.dataset.shot;
      lightboxEl.classList.add('is-open');
      lightboxEl.setAttribute('aria-hidden', 'false');
    });
  });

  if (pushHash && location.hash !== `#game/${game.id}`) {
    history.pushState({ gameId: game.id }, '', `#game/${game.id}`);
  }
}

function closeGameProfile() {
  if (!profileEl.classList.contains('is-open')) return;
  activeGameId = null;
  profileEl.classList.remove('is-open');
  profileEl.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('profile-open');
  if (location.hash.startsWith('#game/')) {
    history.pushState(null, '', '#games');
  }
}

grid.addEventListener('click', (e) => {
  const card = e.target.closest('[data-game-id]');
  if (card) openGameProfile(card.dataset.gameId);
});

lightboxEl.addEventListener('click', () => {
  lightboxEl.classList.remove('is-open');
  lightboxEl.setAttribute('aria-hidden', 'true');
});

window.addEventListener('popstate', () => {
  if (location.hash.startsWith('#game/')) {
    openGameProfile(location.hash.slice(6), false);
  } else {
    activeGameId = null;
    profileEl.classList.remove('is-open');
    profileEl.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('profile-open');
  }
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (lightboxEl.classList.contains('is-open')) {
      lightboxEl.classList.remove('is-open');
      lightboxEl.setAttribute('aria-hidden', 'true');
    } else if (profileEl.classList.contains('is-open')) {
      closeGameProfile();
    }
  }
});

/* ---------- ظهور العناصر عند التمرير ---------- */
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

// يبدأ الظهور بعد الدخول من شاشة البوابة
function startReveal() {
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

/* ---------- التعرف التلقائي على الجهاز وحجم الشاشة ---------- */
const root = document.documentElement;
let isTouchDevice = false;

function updateGateHint() {
  const hintText = document.querySelector('.gate-hint-text');
  if (hintText) {
    hintText.textContent = isTouchDevice ? t().gateHintTouch : t().gateHintMouse;
  }
}

function detectDevice() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  isTouchDevice = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
  const device = w >= 1024 ? 'desktop' : w >= 640 ? 'tablet' : 'mobile';
  const orientation = w > h ? 'landscape' : 'portrait';

  root.dataset.device = device;
  root.dataset.orientation = orientation;
  root.dataset.input = isTouchDevice ? 'touch' : 'mouse';

  updateGateHint();
  return device;
}

/* ---------- تطبيق اللغة ---------- */
function applyLanguage(lang, rerenderCards = true) {
  currentLang = lang === 'en' ? 'en' : 'ar';
  localStorage.setItem('bv-lang', currentLang);
  const dict = t();

  root.lang = currentLang;
  root.dir = dict.dir;
  document.title = dict.title;
  if (metaDescEl) metaDescEl.setAttribute('content', dict.metaDesc);

  langToggle.textContent = dict.switchBtn;
  langToggle.setAttribute('aria-label', dict.switchAria);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (typeof dict[key] === 'string') el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.dataset.i18nAria;
    if (typeof dict[key] === 'string') el.setAttribute('aria-label', dict[key]);
  });

  updateGateHint();

  if (rerenderCards) {
    const isUnlocked = !document.body.classList.contains('locked');
    renderGamesGrid(isUnlocked);
    if (!isUnlocked) {
      grid.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    }
  }
  if (activeGameId && profileEl.classList.contains('is-open')) {
    openGameProfile(activeGameId, false, true);
  }
}

langToggle.addEventListener('click', (e) => {
  e.stopPropagation();
  applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
});

const currentDevice = detectDevice();
applyLanguage(currentLang, true);
window.addEventListener('resize', detectDevice, { passive: true });
window.addEventListener('orientationchange', detectDevice, { passive: true });

/* ---------- ثلج خفيف في شاشة الدخول (كريسماس ورأس السنة) ---------- */
const gateSnow = document.querySelector('.gate-snow');
if (gateSnow) {
  const snowCount = currentDevice === 'desktop' ? 42 : 26;
  for (let i = 0; i < snowCount; i++) {
    const flake = document.createElement('span');
    const size = 2.5 + Math.random() * 4.5;
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.width = `${size}px`;
    flake.style.height = `${size}px`;
    flake.style.setProperty('--drift', `${(Math.random() - 0.5) * 90}px`);
    flake.style.setProperty('--o', (0.3 + Math.random() * 0.55).toFixed(2));
    flake.style.animationDuration = `${7 + Math.random() * 9}s`;
    flake.style.animationDelay = `${-Math.random() * 15}s`;
    gateSnow.appendChild(flake);
  }
}

/* ---------- جزيئات حمراء في الخلفية ---------- */
const embers = document.querySelector('.embers');
const emberCount = currentDevice === 'desktop' ? 28 : currentDevice === 'tablet' ? 20 : 14;
for (let i = 0; i < emberCount; i++) {
  const s = document.createElement('span');
  s.style.left = `${Math.random() * 100}%`;
  s.style.setProperty('--dx', `${(Math.random() - 0.5) * 120}px`);
  s.style.animationDuration = `${9 + Math.random() * 10}s`;
  s.style.animationDelay = `${-Math.random() * 18}s`;
  s.style.transform = `scale(${0.5 + Math.random()})`;
  embers.appendChild(s);
}

document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- شاشة الدخول + الموسيقى ---------- */
const gate = document.getElementById('gate');
const bgm = document.getElementById('bgm');
const toggle = document.getElementById('musicToggle');
const MUSIC_VOLUME = 0.6;

// رفع الصوت تدريجيًا بدل ما يبدأ فجأة
function fadeTo(target, ms = 1500) {
  const start = bgm.volume;
  const t0 = performance.now();
  return new Promise((resolve) => {
    (function step(now) {
      const k = Math.min((now - t0) / ms, 1);
      bgm.volume = start + (target - start) * k;
      k < 1 ? requestAnimationFrame(step) : resolve();
    })(t0);
  });
}

function enterSite() {
  if (gate.classList.contains('is-opening')) return;

  // التشغيل لازم يصير داخل حدث الضغط حتى المتصفح يسمح بالصوت
  bgm.volume = 0;
  bgm.play().then(() => fadeTo(MUSIC_VOLUME)).catch(() => toggle.classList.add('is-muted'));
  if (navigator.vibrate) navigator.vibrate(30);

  gate.classList.add('is-opening');
  setTimeout(() => {
    gate.classList.add('is-gone');
    document.body.classList.remove('locked');
    toggle.classList.add('is-shown');
    startReveal();
  }, 550);
  setTimeout(() => gate.remove(), 1500);
}

gate.addEventListener('click', enterSite);
gate.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); enterSite(); }
});

toggle.addEventListener('click', async () => {
  if (bgm.paused) {
    bgm.volume = 0;
    await bgm.play().catch(() => {});
    toggle.classList.remove('is-muted');
    fadeTo(MUSIC_VOLUME, 800);
  } else {
    toggle.classList.add('is-muted');
    await fadeTo(0, 400);
    bgm.pause();
  }
});

// إيقاف الموسيقى لما المستخدم يطلع من التبويب، ورجوعها لما يرجع
document.addEventListener('visibilitychange', () => {
  if (toggle.classList.contains('is-muted') || !toggle.classList.contains('is-shown')) return;
  document.hidden ? bgm.pause() : bgm.play().catch(() => {});
});

/* ---------- منع حفظ وسحب الصور والأيقونات (عدا صور من داخل اللعبة) ---------- */
const isAllowedImage = (el) => el && el.closest && el.closest('.gp-shot, .lightbox');

document.addEventListener('contextmenu', (e) => {
  const target = e.target;
  if (target.closest('img, svg') && !isAllowedImage(target)) {
    e.preventDefault();
  }
});

document.addEventListener('dragstart', (e) => {
  const target = e.target;
  if (target.closest('img, svg') && !isAllowedImage(target)) {
    e.preventDefault();
  }
});
