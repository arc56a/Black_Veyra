/* =========================================================
   BLACK VEYRA — قائمة الألعاب وملفاتها الشخصية
   لإضافة لعبة جديدة: أضف كائنًا جديدًا داخل المصفوفة GAMES
   ========================================================= */
const GAMES = [
  {
    id: 'al-futuhat',
    titleAr: 'الفتوحات',
    titleEn: 'AL-FUTUHAT',
    tagline: 'ابنِ مملكتك، قد جيشك، واكتب تاريخك.',
    genre: 'استراتيجية · بناء ممالك · معارك',
    status: 'dev',
    statusLabel: 'قريبًا · قيد التطوير',
    icon: 'assets/al-futuhat-icon.png',
    banner: 'assets/al-futuhat-banner.png',
    description: [
      '⚔️ الفتوحات | AL-FUTUHAT',
      'المجتمع الرسمي للعبة الفتوحات، عالم استراتيجي يجمع بين بناء الممالك، قيادة الجيوش وخوض المعارك الملحمية.',
      'تابع أخبار التطوير، التحديثات والمحتوى الحصري، وكن جزءًا من صناعة التاريخ.',
      '🏰 ابنِ مملكتك، قد جيشك، واكتب تاريخك.',
      '© BLACKVEYRA Studio',
    ],
    // صور من داخل اللعبة (تُعرض بطريقة سوق بلاي) — أضف مسارات الصور هنا لاحقًا
    screenshots: [],
    // معلومات حول اللعبة والمطوّر
    info: {
      studio: 'BLACK VEYRA Studio',
      developer: 'عمار',
      teamSize: '1',
      nationality: 'العراق',
      platforms: 'موبايل و PC (قريبًا)',
      expectedRelease: '2027',
    },
  },
];

const grid = document.getElementById('gamesGrid');
const profileEl = document.getElementById('gameProfile');
const lightboxEl = document.getElementById('lightbox');
const lightboxImg = lightboxEl.querySelector('img');

function gameCard(game) {
  const isLive = game.status === 'live';
  return `
    <button type="button" class="game-card reveal" data-game-id="${game.id}">
      <div class="game-cover">
        <span class="game-status ${isLive ? 'game-status--live' : ''}">${game.statusLabel}</span>
        <img src="${game.banner}" alt="${game.titleAr}" loading="lazy">
      </div>
      <div class="game-body">
        <div class="game-card-head">
          <img class="game-card-icon" src="${game.icon}" alt="أيقونة ${game.titleAr}" loading="lazy">
          <div>
            <h3>${game.titleAr}</h3>
            <p class="game-en">${game.titleEn}</p>
            <p class="game-genre">${game.genre}</p>
          </div>
        </div>
        <p class="game-desc">${game.tagline}</p>
        <span class="game-cta">دخول إلى ملف اللعبة ←</span>
      </div>
    </button>`;
}

if (GAMES.length === 1) grid.classList.add('games-grid--single');
grid.innerHTML = GAMES.map(gameCard).join('');

/* ---------- ملف اللعبة الشخصي (نمط سوق بلاي) ---------- */
function infoItem(label, value) {
  const empty = !value;
  return `
    <div class="gp-info-item">
      <span class="gp-info-label">${label}</span>
      <span class="gp-info-val ${empty ? 'gp-info-val--empty' : ''}">${empty ? 'قريبًا' : value}</span>
    </div>`;
}

function renderGallery(shots, title) {
  if (shots.length) {
    return shots.map((src, i) => `
      <button type="button" class="gp-shot" data-shot="${src}" aria-label="لقطة ${i + 1} من ${title}">
        <img src="${src}" alt="لقطة ${i + 1} — ${title}" loading="lazy">
      </button>`).join('');
  }
  const placeholderSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.5"/><path d="M21 16l-5-4.5-4 3.5-2.5-2L3 18"/></svg>`;
  return Array.from({ length: 3 }, (_, i) => `
    <div class="gp-shot gp-shot--empty">
      ${placeholderSvg}
      <span>لقطة #${i + 1} · قريبًا</span>
    </div>`).join('');
}

function openGameProfile(id, pushHash = true) {
  const game = GAMES.find((g) => g.id === id);
  if (!game) return;

  const info = game.info || {};
  profileEl.innerHTML = `
    <button type="button" class="gp-back" id="gpBack">→ العودة للاستديو</button>

    <div class="gp-banner">
      <img src="${game.banner}" alt="بانر ${game.titleAr}">
    </div>

    <div class="gp-inner">
      <div class="gp-head">
        <img class="gp-icon" src="${game.icon}" alt="أيقونة ${game.titleAr}">
        <div class="gp-titles">
          <h1>${game.titleAr}</h1>
          <p class="gp-en">${game.titleEn}</p>
          <p class="gp-studio">${info.studio || 'BLACK VEYRA Studio'}</p>
        </div>
      </div>

      <div class="gp-badges">
        <span class="gp-badge gp-badge--status"><span class="dot"></span>${game.statusLabel}</span>
        <span class="gp-badge">${game.genre}</span>
      </div>

      <section class="gp-section">
        <div class="gp-section-title">
          <h2>صور عن اللعبة</h2>
          <span>${game.screenshots.length ? `${game.screenshots.length} صور` : 'قريبًا'}</span>
        </div>
        <div class="gp-gallery">
          ${renderGallery(game.screenshots, game.titleAr)}
        </div>
      </section>

      <section class="gp-section">
        <div class="gp-section-title">
          <h2>عن اللعبة</h2>
        </div>
        <div class="gp-about">
          ${game.description.map((p) => `<p>${p}</p>`).join('')}
        </div>
      </section>

      <section class="gp-section">
        <div class="gp-section-title">
          <h2>حول اللعبة ومعلومات المطوّر</h2>
        </div>
        <div class="gp-info-grid">
          ${infoItem('الاستديو', info.studio)}
          ${infoItem('الحالة', game.statusLabel)}
          ${infoItem('المطوّر', info.developer)}
          ${infoItem('عدد المطوّرين', info.teamSize)}
          ${infoItem('جنسية المطوّر', info.nationality)}
          ${infoItem('المنصّات', info.platforms)}
          ${infoItem('الإصدار المتوقع', info.expectedRelease)}
        </div>
      </section>
    </div>
  `;

  profileEl.scrollTop = 0;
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
const gateHint = document.querySelector('.gate-hint');

function detectDevice() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const isTouch = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
  const device = w >= 1024 ? 'desktop' : w >= 640 ? 'tablet' : 'mobile';
  const orientation = w > h ? 'landscape' : 'portrait';

  root.dataset.device = device;
  root.dataset.orientation = orientation;
  root.dataset.input = isTouch ? 'touch' : 'mouse';

  if (gateHint) {
    gateHint.innerHTML = `<span class="gate-finger" aria-hidden="true"></span>${isTouch ? 'المس الشعار للدخول' : 'اضغط على الشعار للدخول'}`;
  }
  return device;
}

const currentDevice = detectDevice();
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
