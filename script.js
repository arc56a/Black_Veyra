/* =========================================================
   BLACK VEYRA — قائمة الألعاب
   لإضافة لعبة: انسخ كائن وعدّل القيم، وضع صورة الغلاف في assets/
   status: "live" = متاحة  |  "dev" = تحت التطوير
   ========================================================= */
const GAMES = [
  // {
  //   title: 'اسم اللعبة',
  //   genre: 'رعب · مغامرة',
  //   description: 'وصف قصير للعبة.',
  //   cover: 'assets/game-1.jpg',
  //   status: 'live',
  //   platforms: ['Android', 'PC'],
  //   link: 'https://...'
  // },
];

const PLACEHOLDER_COUNT = 3; // عدد بطاقات "قريبًا" عند عدم وجود ألعاب

const grid = document.getElementById('gamesGrid');

function gameCard(game) {
  const tag = game.link ? 'a' : 'div';
  const attrs = game.link ? ` href="${game.link}" target="_blank" rel="noopener"` : '';
  const isLive = game.status === 'live';

  return `
    <${tag} class="game-card reveal"${attrs}>
      <div class="game-cover">
        <span class="game-status ${isLive ? 'game-status--live' : ''}">${isLive ? 'متاحة الآن' : 'تحت التطوير'}</span>
        <img src="${game.cover}" alt="${game.title}" loading="lazy">
      </div>
      <div class="game-body">
        <h3>${game.title}</h3>
        ${game.genre ? `<p class="game-genre">${game.genre}</p>` : ''}
        ${game.description ? `<p class="game-desc">${game.description}</p>` : ''}
        ${game.platforms?.length ? `<div class="game-platforms">${game.platforms.map(p => `<span>${p}</span>`).join('')}</div>` : ''}
      </div>
    </${tag}>`;
}

function soonCard(index) {
  return `
    <div class="game-card game-card--soon reveal">
      <div class="game-cover">
        <span class="game-status">قريبًا</span>
        <img src="assets/black-veyra-profile.jpeg" alt="" loading="lazy">
      </div>
      <div class="game-body">
        <h3>مشروع ${String(index + 1).padStart(2, '0')}</h3>
        <div class="skeleton"></div>
        <div class="skeleton skeleton--short"></div>
      </div>
    </div>`;
}

grid.innerHTML = GAMES.length
  ? GAMES.map(gameCard).join('')
  : Array.from({ length: PLACEHOLDER_COUNT }, (_, i) => soonCard(i)).join('');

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

/* ---------- جزيئات حمراء في الخلفية ---------- */
const embers = document.querySelector('.embers');
for (let i = 0; i < 18; i++) {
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
