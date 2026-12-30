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
    gameStore: 'متجر اللعبة',
    storeAccount: 'الحساب', storeSignedIn: 'حسابي', storeCart: 'السلة',
    gameOverview: 'عن اللعبة',
    gameStoreSub: 'الموارد والعروض والإكسسوارات',
    previousImage: 'الصورة السابقة', nextImage: 'الصورة التالية',
    loadingImage: 'جاري تحميل دقة 4K…', imageError: 'تعذّر تحميل الدقة الكاملة',
    gamesTitle: 'ألعاب الاستديو',
    gamesSub: 'أعمالنا المنشورة وتحت التطوير',
    followTitle: 'تابعنا',
    whatsappLabel: 'قناة واتساب',
    rights: 'جميع الحقوق محفوظة',
    closeAria: 'إغلاق',
    enterGame: 'دخول إلى ملف اللعبة ←',
    backToStudio: 'العودة للاستديو',
    downloadTitle: 'المنصات والمتجر',
    gameStoreShort: 'المتجر', gameStoreAction: 'تصفح المتجر',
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
    gameStore: 'Game Store',
    storeAccount: 'Account', storeSignedIn: 'My account', storeCart: 'Cart',
    gameOverview: 'Game overview',
    gameStoreSub: 'Resources, offers & accessories',
    previousImage: 'Previous image', nextImage: 'Next image',
    loadingImage: 'Loading 4K…', imageError: 'Full resolution could not load',
    gamesTitle: 'Studio Games',
    gamesSub: 'Our released and upcoming titles',
    followTitle: 'Follow Us',
    whatsappLabel: 'WhatsApp Channel',
    rights: 'All rights reserved',
    closeAria: 'Close',
    enterGame: 'View Game Profile →',
    backToStudio: 'Back to Studio',
    downloadTitle: 'Platforms & Store',
    gameStoreShort: 'Game Store', gameStoreAction: 'Browse store',
    screenshotsTitle: 'Game Gallery',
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
    storeUrl: 'store.html',
    screenshots: [
          {
                "src": "assets/al-futuhat-gallery/01-round-city.webp",
                "thumb": "assets/al-futuhat-gallery/01-round-city-thumb.webp",
                "alt": {
                      "ar": "المدينة المدورة",
                      "en": "Round City"
                }
          },
          {
                "src": "assets/al-futuhat-gallery/02-army-formation.webp",
                "thumb": "assets/al-futuhat-gallery/02-army-formation-thumb.webp",
                "alt": {
                      "ar": "تشكيلات الجيش",
                      "en": "Army Formation"
                }
          },
          {
                "src": "assets/al-futuhat-gallery/03-market-caravan.webp",
                "thumb": "assets/al-futuhat-gallery/03-market-caravan-thumb.webp",
                "alt": {
                      "ar": "السوق والقافلة",
                      "en": "Market Caravan"
                }
          },
          {
                "src": "assets/al-futuhat-gallery/04-riverside-town.webp",
                "thumb": "assets/al-futuhat-gallery/04-riverside-town-thumb.webp",
                "alt": {
                      "ar": "مدينة على ضفة النهر",
                      "en": "Riverside Town"
                }
          },
          {
                "src": "assets/al-futuhat-gallery/05-shield-wall.webp",
                "thumb": "assets/al-futuhat-gallery/05-shield-wall-thumb.webp",
                "alt": {
                      "ar": "صفوف الدروع",
                      "en": "Shield Wall"
                }
          },
          {
                "src": "assets/al-futuhat-gallery/06-dawn-across-the-river.webp",
                "thumb": "assets/al-futuhat-gallery/06-dawn-across-the-river-thumb.webp",
                "alt": {
                      "ar": "الفجر عبر النهر",
                      "en": "Dawn Across the River"
                }
          },
          {
                "src": "assets/al-futuhat-gallery/07-moonlit-cavalry.webp",
                "thumb": "assets/al-futuhat-gallery/07-moonlit-cavalry-thumb.webp",
                "alt": {
                      "ar": "الفرسان تحت ضوء القمر",
                      "en": "Moonlit Cavalry"
                }
          },
          {
                "src": "assets/al-futuhat-gallery/08-grand-mosque.webp",
                "thumb": "assets/al-futuhat-gallery/08-grand-mosque-thumb.webp",
                "alt": {
                      "ar": "المسجد الكبير",
                      "en": "Grand Mosque"
                }
          },
          {
                "src": "assets/al-futuhat-gallery/09-palace-at-dusk.webp",
                "thumb": "assets/al-futuhat-gallery/09-palace-at-dusk-thumb.webp",
                "alt": {
                      "ar": "القصر وقت الغروب",
                      "en": "Palace at Dusk"
                }
          },
          {
                "src": "assets/al-futuhat-gallery/10-night-watch.webp",
                "thumb": "assets/al-futuhat-gallery/10-night-watch-thumb.webp",
                "alt": {
                      "ar": "الحراسة الليلية",
                      "en": "Night Watch"
                }
          }
    ],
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
let activeGameView = "overview";
let gameOverviewScroll = 0;

const pick = (val) => (val && typeof val === 'object' ? val[currentLang] || val.ar || '' : val || '');
const t = () => I18N[currentLang];

const grid = document.getElementById('gamesGrid');
const profileEl = document.getElementById('gameProfile');
const lightboxEl = document.getElementById('lightbox');
const lightboxImg = lightboxEl.querySelector('#lightboxPhoto');
const lbCount=document.getElementById('lightboxCount'), lbCaption=document.getElementById('lightboxCaption'), lbLoad=document.getElementById('lightboxLoad'), lbThumbs=document.getElementById('lightboxThumbs');
const lbPrev=lightboxEl.querySelector('.lightbox-prev'),lbNext=lightboxEl.querySelector('.lightbox-next'),lbClose=lightboxEl.querySelector('.lightbox-close');
let lbShots=[],lbIndex=0,lbVersion=0,lbReturn=null,lbTouch=null;
function shotItem(shot,i){return typeof shot==='string'?{src:shot,thumb:shot,alt:{ar:'صورة '+(i+1),en:'Image '+(i+1)}}:shot}
function updateLightboxControls(){
  const rtl=currentLang==='ar';
  lbPrev.textContent=rtl?'›':'‹';lbNext.textContent=rtl?'‹':'›';
  lbPrev.setAttribute('aria-label',t().previousImage);lbNext.setAttribute('aria-label',t().nextImage);
  lightboxEl.setAttribute('aria-label',t().screenshotsTitle);
}
function showShot(index){
  if(!lbShots.length)return;
  lbIndex=(index+lbShots.length)%lbShots.length;
  const item=shotItem(lbShots[lbIndex],lbIndex),caption=item.alt?pick(item.alt):'';
  const v=++lbVersion;
  lbCount.textContent=(lbIndex+1)+' / '+lbShots.length;
  lbCaption.textContent=caption;lbLoad.textContent=t().loadingImage;
  lightboxImg.alt=caption||'';lightboxImg.src=item.thumb||item.src;
  lbThumbs.querySelectorAll('button').forEach((b,i)=>{b.classList.toggle('active',i===lbIndex);b.setAttribute('aria-current',i===lbIndex?'true':'false')});
  const active=lbThumbs.children[lbIndex];if(active){const r=active.getBoundingClientRect(),p=lbThumbs.getBoundingClientRect();if(r.left<p.left||r.right>p.right)active.scrollIntoView({block:'nearest',inline:'nearest',behavior:'smooth'})}
  const full=new Image();
  full.onload=()=>{if(v!==lbVersion)return;lightboxImg.src=item.src;lbLoad.textContent='';};
  full.onerror=()=>{if(v===lbVersion)lbLoad.textContent=t().imageError;};
  full.src=item.src;
  // Warm only neighbouring full images; thumbnails stay lightweight.
  for(const offset of [-1,1]){const adjacent=shotItem(lbShots[(lbIndex+offset+lbShots.length)%lbShots.length],lbIndex);const warm=new Image();warm.src=adjacent.src;}
}
function openLightbox(shots,index,trigger){
  lbShots=shots;lbReturn=trigger;updateLightboxControls();
  lbThumbs.replaceChildren(...shots.map((shot,i)=>{const item=shotItem(shot,i),b=document.createElement('button'),img=document.createElement('img');b.type='button';b.setAttribute('aria-label',item.alt?pick(item.alt):String(i+1));img.src=item.thumb||item.src;img.alt='';img.loading='lazy';b.append(img);b.addEventListener('click',()=>showShot(i));return b;}));
  lightboxEl.inert=false;lightboxEl.classList.add('is-open');lightboxEl.setAttribute('aria-hidden','false');showShot(index);lbClose.focus({preventScroll:true});
}
function closeLightbox(){
  if(!lightboxEl.classList.contains('is-open'))return;
  ++lbVersion;lightboxEl.inert=true;lightboxEl.classList.remove('is-open');lightboxEl.setAttribute('aria-hidden','true');
  if(lbReturn?.isConnected)lbReturn.focus({preventScroll:true});
}
lbPrev.addEventListener('click',()=>showShot(lbIndex-1));lbNext.addEventListener('click',()=>showShot(lbIndex+1));lbClose.addEventListener('click',closeLightbox);
lightboxEl.addEventListener('click',e=>{if(e.target===lightboxEl)closeLightbox()});
const stage=document.getElementById('lightboxStage');
stage.addEventListener('touchstart',e=>{const p=e.changedTouches[0];lbTouch={x:p.clientX,y:p.clientY}}, {passive:true});
stage.addEventListener('touchend',e=>{if(!lbTouch)return;const p=e.changedTouches[0],dx=p.clientX-lbTouch.x,dy=p.clientY-lbTouch.y;lbTouch=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.2)showShot(lbIndex+(currentLang==='ar'?(dx>0?1:-1):(dx<0?1:-1)))},{passive:true});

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

function renderStores(stores = [], hasGameStore = false) {
  if (!stores.length && !hasGameStore) return '';
  return `
    <section class="gp-section gp-destinations">
      <div class="gp-section-title"><h2>${t().downloadTitle}</h2></div>
      <div class="gp-stores">
        ${stores.map(s => {
          const icon=STORE_ICONS[s.id] || '', status=pick(s.status);
          const tag=s.url?'a':'div', attrs=s.url?`href="${s.url}" target="_blank" rel="noopener"`:'aria-disabled="true"';
          return `<${tag} class="gp-store gp-store--${s.id}${s.url?'':' gp-store--disabled'}" ${attrs}>
            <span class="gp-store-icon">${icon}</span><span class="gp-store-meta"><span class="gp-store-name">${s.name}</span><span class="gp-store-status">${status}</span></span>
          </${tag}>`;
        }).join('')}
        ${hasGameStore ? `<button class="gp-store gp-store--catalog" type="button" id="gpOpenStore"><span class="gp-store-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 9h18l-2 12H5L3 9Z"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></span><span class="gp-store-meta"><span class="gp-store-name">${t().gameStoreShort}</span><span class="gp-store-status">${t().gameStoreAction}</span></span></button>` : ''}
      </div>
    </section>`;
}

function renderGallery(shots, title) {
  if (shots.length) {
    return shots.map((shot, i) => {
      const item = typeof shot === "string" ? { src: shot, thumb: shot } : shot;
      const caption = item.alt ? pick(item.alt) : title + " — " + (i + 1);
      return `<button type="button" class="gp-shot" data-shot="${item.src}" data-shot-alt="${caption}" aria-label="${caption}">
        <img src="${item.thumb || item.src}" alt="${caption}" loading="lazy" decoding="async" width="720" height="405">
      </button>`;
    }).join("");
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

  const reopenShop = preserveScroll && activeGameId === game.id && activeGameView === "store";
  activeGameId = game.id;
  activeGameView = "overview";
  profileEl.classList.remove("shop-open");
  const prevScroll = preserveScroll ? profileEl.scrollTop : 0;
  const info = game.info || {};
  const labels = t().labels;
  const mainTitle = currentLang === 'ar' ? game.titleAr : game.titleEn;
  const subTitle = currentLang === 'ar' ? game.titleEn : game.titleAr;
  const desc = pick(game.description);

  profileEl.innerHTML = `
    <div class="gp-overview" id="gpOverview">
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

      ${renderStores(game.stores, Boolean(game.storeUrl))}

      <section class="gp-section">
        <div class="gp-section-title">
          <h2>${t().screenshotsTitle}</h2>
          <div class="gp-gallery-tools"><span>${t().screenshotsCount(game.screenshots.length)}</span><button type="button" class="gp-gallery-prev" aria-label="${t().previousImage}">${currentLang === "ar" ? "›" : "‹"}</button><button type="button" class="gp-gallery-next" aria-label="${t().nextImage}">${currentLang === "ar" ? "‹" : "›"}</button></div>
        </div>
        <div class="gp-gallery" tabindex="0" aria-label="${t().screenshotsTitle}">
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
    </div>
    ${game.storeUrl ? `<section class="gp-shop" id="gpShop" hidden aria-label="${t().gameStore}">
      <header class="gp-shop-header">
        <div class="shop-heading"><button type="button" id="gpShopBack" class="gp-shop-back" aria-label="${t().gameOverview}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M19 12H5M12 19l-7-7 7-7"/></svg></button>
          <img src="${game.icon}" alt=""><div class="shop-title"><strong>${mainTitle}</strong><span>${t().gameStore}</span></div></div>
        <div class="shop-toolbar">
          <button type="button" id="gpShopAccount" class="shop-tool" aria-label="${t().storeAccount}" title="${t().storeAccount}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="7.5" r="3.5"/><path d="M5 21v-3a7 7 0 0 1 14 0v3"/></svg><span id="gpShopAccountLabel">${t().storeAccount}</span></button>
          <button type="button" id="gpShopCart" class="shop-tool shop-cart" aria-label="${t().storeCart}" title="${t().storeCart}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M3 4h2l2 13h12l2-9H7"/><circle cx="9" cy="21" r="1.2"/><circle cx="18" cy="21" r="1.2"/></svg><span class="shop-cart-text">${t().storeCart}</span><b id="gpShopCartCount" aria-live="polite" hidden>0</b></button>
          <button type="button" id="gpShopLanguage" class="shop-tool shop-lang" aria-label="${t().switchAria}">${t().switchBtn}</button>
        </div>
      </header>
      <iframe id="gpStoreFrame" title="${t().gameStore}" loading="lazy"></iframe>
    </section>` : ''}
  `;
  profileEl.scrollTop = prevScroll;
  profileEl.inert=false;
  profileEl.classList.add('is-open');
  profileEl.setAttribute('aria-hidden', 'false');
  document.body.classList.add('profile-open');

  document.getElementById('gpBack').addEventListener('click', closeGameProfile);
  profileEl.querySelector('#gpOpenStore')?.addEventListener('click',()=>openGameShop(true));
  profileEl.querySelector('#gpShopBack')?.addEventListener('click',()=>closeGameShop(true));
  const shopSend=action=>document.getElementById('gpStoreFrame')?.contentWindow?.postMessage({type:'bv-store-command',action},'*');
  profileEl.querySelector('#gpShopAccount')?.addEventListener('click',()=>shopSend('account'));
  profileEl.querySelector('#gpShopCart')?.addEventListener('click',()=>shopSend('cart'));
  profileEl.querySelector('#gpShopLanguage')?.addEventListener('click',()=>applyLanguage(currentLang==='ar'?'en':'ar'));
  profileEl.querySelector('#gpStoreFrame')?.addEventListener('load',()=>shopSend('state'));
  const gallery=profileEl.querySelector('.gp-gallery');
  let drag=null,dragged=false;
  gallery?.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0){drag={x:e.clientX,left:gallery.scrollLeft,id:e.pointerId};dragged=false;}});
  gallery?.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x;if(Math.abs(dx)>9){dragged=true;gallery.classList.add('is-dragging');gallery.setPointerCapture(e.pointerId);gallery.scrollLeft=drag.left-dx;}});
  const finishDrag=()=>{drag=null;gallery?.classList.remove('is-dragging');setTimeout(()=>dragged=false,100);};
  gallery?.addEventListener('pointerup',finishDrag);gallery?.addEventListener('pointercancel',finishDrag);gallery?.addEventListener('pointerleave',()=>{if(drag&&!dragged)finishDrag();});
  gallery?.addEventListener('dragstart',e=>e.preventDefault());
  gallery?.querySelectorAll('[data-shot]').forEach((btn,i)=>btn.addEventListener('click',()=>{if(!dragged)openLightbox(game.screenshots,i,btn);}));
  const slideGallery=step=>gallery?.scrollBy({left:step*(currentLang==='ar'?-1:1)*Math.max(160,gallery.clientWidth*.75),behavior:'smooth'});
  profileEl.querySelector('.gp-gallery-prev')?.addEventListener('click',()=>slideGallery(-1));
  profileEl.querySelector('.gp-gallery-next')?.addEventListener('click',()=>slideGallery(1));
  if(reopenShop)openGameShop(false);

  if (pushHash && location.hash !== `#game/${game.id}`) {
    history.pushState({ gameId: game.id }, '', `#game/${game.id}`);
  }
}

function openGameShop(push=true){
  const game=GAMES.find(g=>g.id===activeGameId),shop=document.getElementById('gpShop'),overview=document.getElementById('gpOverview'),frame=document.getElementById('gpStoreFrame');
  if(!game||!shop||!frame)return;
  if(activeGameView!=='store')gameOverviewScroll=profileEl.scrollTop;
  activeGameView='store';overview.hidden=true;shop.hidden=false;profileEl.classList.add('shop-open');profileEl.scrollTop=0;
  const src=game.storeUrl+'?embed=1&lang='+currentLang+'#'+game.id;
  if(frame.getAttribute('src')!==src)frame.src=src;
  if(push&&location.hash!=='#game/'+game.id+'/store')history.pushState({gameId:game.id,view:'store'},'','#game/'+game.id+'/store');
}
function closeGameShop(update=true){
  const shop=document.getElementById('gpShop'),overview=document.getElementById('gpOverview');
  if(activeGameView!=='store'||!shop||!overview)return;
  activeGameView='overview';shop.hidden=true;overview.hidden=false;profileEl.classList.remove('shop-open');profileEl.scrollTop=gameOverviewScroll;
  if(update&&activeGameId)history.replaceState({gameId:activeGameId},'','#game/'+activeGameId);
  document.getElementById('gpOpenStore')?.focus({preventScroll:true});
}
function closeGameProfile() {
  if (!profileEl.classList.contains('is-open')) return;
  closeLightbox();activeGameId = null;activeGameView='overview';profileEl.classList.remove('is-open','shop-open');profileEl.inert=true;profileEl.setAttribute('aria-hidden','true');document.body.classList.remove('profile-open');
  if(location.hash.startsWith('#game/'))history.pushState(null,'','#games');
}
grid.addEventListener('click',e=>{const card=e.target.closest('[data-game-id]');if(card)openGameProfile(card.dataset.gameId);});
function syncGameRoute(){
  const parts=location.hash.split('/');
  if(parts[0]==='#game'&&parts[1]){openGameProfile(parts[1],false);if(parts[2]==='store')openGameShop(false);}
  else{closeLightbox();activeGameId=null;activeGameView='overview';profileEl.classList.remove('is-open','shop-open');profileEl.inert=true;profileEl.setAttribute('aria-hidden','true');document.body.classList.remove('profile-open');}
}
window.addEventListener('popstate',syncGameRoute);
window.addEventListener('keydown',e=>{
  if(lightboxEl.classList.contains('is-open')){
    if(e.key==='Escape'){e.preventDefault();closeLightbox();}
    else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();const next=e.key===(currentLang==='ar'?'ArrowLeft':'ArrowRight');showShot(lbIndex+(next?1:-1));}
  }else if(e.key==='Escape'&&profileEl.classList.contains('is-open')){
    if(activeGameView==='store')closeGameShop(true);else closeGameProfile();
  }
});
window.addEventListener('message',e=>{const frame=document.getElementById('gpStoreFrame');if(!frame||e.source!==frame.contentWindow)return;if(e.data?.type==='bv-store-back')closeGameShop(true);if(e.data?.type==='bv-store-state'){const count=document.getElementById('gpShopCartCount'),label=document.getElementById('gpShopAccountLabel');if(count){const n=Math.max(0,Number(e.data.count)||0);count.textContent=n>99?'99+':String(n);count.hidden=n===0;}if(label)label.textContent=e.data.signedIn?t().storeSignedIn:t().storeAccount;}});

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
  updateLightboxControls();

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
let entered = false, musicWanted = true, playbackAttempt = 0, fadeVersion = 0;
function setMusicState(on) {
  toggle.classList.toggle('is-muted', !on);
  toggle.setAttribute('aria-pressed', String(on));
}
function fadeTo(target, ms = 900) {
  const version = ++fadeVersion;
  const start = bgm.volume, t0 = performance.now();
  return new Promise(resolve => {
    function step(now) {
      if (version !== fadeVersion) { resolve(false); return; }
      const k = Math.min((now - t0) / ms, 1);
      bgm.volume = Math.max(0, Math.min(1, start + (target - start) * k));
      if (k < 1) requestAnimationFrame(step);
      else resolve(true);
    }
    requestAnimationFrame(step);
  });
}
async function startMusic(fade = true) {
  const attempt = ++playbackAttempt;
  ++fadeVersion;
  if (fade) bgm.volume = 0;
  else bgm.volume = MUSIC_VOLUME;
  try {
    await bgm.play();
    if (attempt !== playbackAttempt) return;
    if (!musicWanted || document.hidden) { bgm.pause(); return; }
    setMusicState(true);
    if (fade) fadeTo(MUSIC_VOLUME, 900);
  } catch (err) {
    if (attempt === playbackAttempt) { musicWanted = false; setMusicState(false); }
  }
}
function buildGateCut(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!CSS.supports('clip-path','polygon(0 0,100% 0,100% 100%)'))return false;
  const emblem=gate.querySelector('.gate-seal img'),seal=gate.querySelector('.gate-seal');
  if(!emblem||!seal)return false;
  const r=emblem.getBoundingClientRect(),box=gate.getBoundingClientRect(),w=box.width,h=box.height;
  if(!w||!h||!r.width)return false;
  // The crest's actual diagonal runs at -32 degrees and intersects its image near 50% x / 45% y.
  const angle=-32*Math.PI/180,m=Math.tan(angle),x=r.left-box.left+r.width*.5,y=r.top-box.top+r.height*.45;
  const leftY=y-m*x,rightY=y+m*(w-x),distance=Math.hypot(w,h)*.86,L=Math.hypot(w,h)*2.2;
  const sealTransform=getComputedStyle(seal).transform;
  const glow=gate.querySelector('.gate-glow');const glowTransform=glow?getComputedStyle(glow).transform:'none';const glowOpacity=glow?getComputedStyle(glow).opacity:'.35';
  const pieces=[];
  for(const top of [true,false]){
    const piece=gate.cloneNode(true);piece.removeAttribute('id');piece.removeAttribute('role');piece.removeAttribute('tabindex');piece.removeAttribute('data-i18n-aria');piece.setAttribute('aria-hidden','true');piece.inert=true;
    piece.className='gate gate-cut-piece';
    piece.style.clipPath=top?('polygon(0px -2000px,'+w+'px -2000px,'+w+'px '+rightY+'px,0px '+leftY+'px)'):('polygon(0px '+leftY+'px,'+w+'px '+rightY+'px,'+w+'px '+(h+2000)+'px,0px '+(h+2000)+'px)');
    const dir=top?-1:1;
    piece.style.setProperty('--cut-x',(dir*Math.abs(Math.sin(angle))*distance)+'px');piece.style.setProperty('--cut-y',(dir*Math.cos(angle)*distance)+'px');
    piece.style.setProperty('--seam-x',x+'px');piece.style.setProperty('--seam-y',y+'px');piece.style.setProperty('--seam-length',L+'px');
    piece.querySelector('.gate-seal').style.transform=sealTransform;
    const pg=piece.querySelector('.gate-glow');if(pg){pg.style.transform=glowTransform;pg.style.opacity=glowOpacity;}
    const edge=piece.querySelector('.gate-slash');edge.className='gate-cut-edge';
    pieces.push(piece);
  }
  gate.append(...pieces);gate.classList.add('is-cut');return true;
}
function enterSite() {
  if (entered) return;
  entered = true; musicWanted = true; startMusic(true);
  if (navigator.vibrate) navigator.vibrate(18);
  const cinematic=buildGateCut();
  gate.classList.add('is-opening');
  document.body.classList.add('gate-revealing');
  const reveal=()=>{document.body.classList.remove('locked');toggle.classList.add('is-shown');startReveal();if(location.hash.startsWith('#game/'))syncGameRoute();};
  if(cinematic){
    setTimeout(reveal,190);
    setTimeout(()=>{gate.remove();document.body.classList.remove('gate-revealing');},1000);
  }else{
    gate.classList.add('is-gone');reveal();
    setTimeout(()=>{gate.remove();document.body.classList.remove('gate-revealing');},260);
  }
}
gate.addEventListener('click', enterSite);
gate.addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); enterSite(); }
});
toggle.addEventListener('click', async () => {
  musicWanted = !musicWanted;
  if (musicWanted) await startMusic(true);
  else {
    const attempt = ++playbackAttempt;
    setMusicState(false);
    if (await fadeTo(0, 300) && attempt === playbackAttempt && !musicWanted) bgm.pause();
  }
});
bgm.addEventListener('error', () => { musicWanted = false; setMusicState(false); });
document.addEventListener('visibilitychange', () => {
  if (!entered) return;
  if (document.hidden) { ++playbackAttempt; ++fadeVersion; bgm.pause(); }
  else if (musicWanted) startMusic(false);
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

// Social accounts remain future-ready, but visitors stay on the studio page.
let socialToastTimer;const socialToast=document.getElementById("socialToast");
document.querySelectorAll("[data-social-soon]").forEach(button=>button.addEventListener("click",()=>{socialToast.textContent=t().soon;socialToast.classList.add("show");clearTimeout(socialToastTimer);socialToastTimer=setTimeout(()=>socialToast.classList.remove("show"),2000)}));
