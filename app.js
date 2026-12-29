/* ==========================================================================
   OCAK — Interactive Motion, Ember Canvas, Menu & Reservation Logic
   ========================================================================== */

const MENU_ITEMS = [
  {
    id: 'kuzu-sirti',
    name: 'Közde Kuzu Sırtı',
    category: 'ates',
    catLabel: 'Odun Ateşi',
    badge: 'Şefin İmzası',
    price: 890,
    img: 'assets/hero-dish.jpg',
    origin: 'Balıkesir Kıvırcık',
    fire: 'Meşe Kömürü • 340°C',
    desc: 'Ağır ateşte mühürlenmiş kuzu sırtı, isli manda yoğurdu, nar ekşisi glaze ve çıtır dağ kekiği ile.'
  },
  {
    id: 'eksi-lavas',
    name: 'Kabarmış Ekşi Maya Lavaş',
    category: 'firin',
    catLabel: 'Fırından',
    badge: '72 Saat Maya',
    price: 260,
    img: 'assets/flatbread.jpg',
    origin: 'Konya Ata Buğdayı',
    fire: 'Taş Fırın • 380°C',
    desc: 'Taş fırında kızarmış sıcak ekşi maya lavaş, çırpılmış Afyon kaymağı ve köz sarımsaklı zeytinyağı.'
  },
  {
    id: 'koz-patlican',
    name: 'Nar Glazeli Köz Patlıcan',
    category: 'baslangic',
    catLabel: 'Başlangıçlar',
    badge: 'Vejetaryen',
    price: 340,
    img: 'assets/eggplant.jpg',
    origin: 'Aydın & Antakya',
    fire: 'Direkt Kül Altı',
    desc: 'Kül içinde tütsülenmiş bütün patlıcan, soğuk sıkım nar ekşisi, kavrulmuş çam fıstığı ve taze ot yağı.'
  },
  {
    id: 'baklava-tart',
    name: 'Karamelize Fıstıklı Tart',
    category: 'tatli',
    catLabel: 'Tatlılar',
    badge: 'Sıcak Sunum',
    price: 390,
    img: 'assets/dessert.jpg',
    origin: 'Gaziantep Boz Fıstık',
    fire: 'Taş Fırın Son Isısı',
    desc: 'Çıtır yufka katmanları arasında karamelize Antep fıstığı ve üzerinde yanık yayla balı dondurması.'
  },
  {
    id: 'isli-mantar',
    name: 'İsli Kestane Mantarı',
    category: 'baslangic',
    catLabel: 'Başlangıçlar',
    badge: 'Mevsimlik',
    price: 380,
    img: 'assets/eggplant.jpg',
    origin: 'Kastamonu Ormanları',
    fire: 'Döküm Tava & Köz',
    desc: 'Tereyağında kızarmış kestane mantarları, Kars gravyeri köpüğü, fındık kırıntısı ve taze kekik.'
  },
  {
    id: 'kemik-iligi-pide',
    name: 'Köz İlikli Odun Pidesi',
    category: 'firin',
    catLabel: 'Fırından',
    badge: 'Sınırlı Sayıda',
    price: 540,
    img: 'assets/flatbread.jpg',
    origin: 'Trakya Besi & Siyez',
    fire: 'Taş Fırın • 390°C',
    desc: 'İncecik siyez hamuru üzerinde fırınlanmış kemik iliği, karamelize arpacık soğan ve sumak turşusu.'
  }
];

const TASTING_COURSES = [
  {
    badge: '1. Perde',
    subtitle: 'Isıtma & Karşılama',
    title: 'Közlenmiş Sarımsaklı Lavaş & Çırpılmış Kaymak',
    desc: 'Taş fırından henüz çıkmış kabarmış ekşi mayalı lavaş, dağ kekiği ile demlenmiş zeytinyağı ve manda kaymağıyla servis edilir.',
    pairing: 'Fermente Koruk & Adaçayı İnfüzyonu',
    img: 'assets/flatbread.jpg'
  },
  {
    badge: '2. Perde',
    subtitle: 'Fırının Kalbi',
    title: 'Köz İlikli Siyez Pidesi & Karamelize Soğan',
    desc: 'Siyez unuyla açılmış çıtır hamur, odun ateşinde eriyen kemik iliği, sumaklı kırmızı soğan ve taze rezene yaprakları.',
    pairing: 'Kapadokya Emir (Soğuk Sıkım)',
    img: 'assets/flatbread.jpg'
  },
  {
    badge: '3. Perde',
    subtitle: 'Toprak & İs',
    title: 'Nar Glazeli Köz Patlıcan & Çam Fıstığı',
    desc: 'Direkt kül altında pişip kabuğu soyulan patlıcan, Antakya nar ekşisi ve kavrulmuş fıstıkla dengeli bir umami sunar.',
    pairing: 'İsli Vişne & Karanfil Kompostosu',
    img: 'assets/eggplant.jpg'
  },
  {
    badge: '4. Perde',
    subtitle: 'Ana Alev',
    title: 'Odun Ateşinde Kuzu Sırtı & İsli Yoğurt',
    desc: 'Meşe közünde pembe bırakılan Balıkesir kuzu sırtı, süzme manda yoğurdu, nar jus ve közlenmiş arpacık soğanlarla.',
    pairing: 'Elazığ Öküzgözü Rezerv',
    img: 'assets/hero-dish.jpg'
  },
  {
    badge: '5. Perde',
    subtitle: 'Final',
    title: 'Karamelize Fıstıklı Tart & Yanık Bal Dondurması',
    desc: 'Taş fırının son sıcaklığında karamelize olan Antep fıstıklı çıtır tart ve soğuk yanık bal dondurması kontrastı.',
    pairing: 'Kakuleli Türk Kahvesi veya Menengiç',
    img: 'assets/dessert.jpg'
  }
];

const STORY_META = [
  { num: '01', title: 'Meşe Kömürünün Dili' },
  { num: '02', title: '14 Yerel Üretici' },
  { num: '03', title: '72 Saatlik Sabır' }
];

// State
let activeFilter = 'all';
let tray = [];
let toastTimer = null;

// --------------------------------------------------------------------------
// Helpers
// --------------------------------------------------------------------------
const formatPrice = (num) => '₺' + num.toLocaleString('tr-TR');

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

// --------------------------------------------------------------------------
// Preloader Sequence
// --------------------------------------------------------------------------
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const fill = document.getElementById('preloaderFill');
  let progress = 0;

  const tick = setInterval(() => {
    progress += Math.random() * 24 + 14;
    if (progress >= 100) {
      progress = 100;
      clearInterval(tick);
      if (fill) fill.style.width = '100%';
      setTimeout(() => {
        preloader?.classList.add('is-done');
        document.body.classList.add('is-ready');
      }, 220);
    } else if (fill) {
      fill.style.width = `${progress}%`;
    }
  }, 110);
}

// --------------------------------------------------------------------------
// Ember Canvas Particles
// --------------------------------------------------------------------------
function initEmberCanvas() {
  const canvas = document.getElementById('emberCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, particles = [];

  const resize = () => {
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  // Subtle refined particle density (calm fine-dining ember glow)
  const count = window.innerWidth < 720 ? 22 : 42;
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.1 + 0.6,
      vy: Math.random() * 0.55 + 0.2,
      vx: (Math.random() - 0.5) * 0.28,
      alpha: Math.random() * 0.48 + 0.14,
      hue: Math.random() > 0.4 ? '217, 130, 72' : '201, 161, 90',
      wobble: Math.random() * Math.PI * 2,
      spark: Math.random() > 0.88
    });
  }

  function render() {
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      p.wobble += 0.032;
      p.y -= p.vy;
      p.x += p.vx + Math.sin(p.wobble) * 0.55;
      if (p.y < -14) {
        p.y = h + 14;
        p.x = Math.random() * w;
      }
      if (p.spark) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 6, p.y + p.vy * 8);
        ctx.strokeStyle = `rgba(${p.hue}, ${p.alpha})`;
        ctx.lineWidth = p.r * 0.65;
        ctx.lineCap = 'round';
        ctx.shadowBlur = 16;
        ctx.shadowColor = `rgba(${p.hue}, 0.95)`;
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, ${p.alpha})`;
        ctx.shadowBlur = 14;
        ctx.shadowColor = `rgba(${p.hue}, 0.9)`;
        ctx.fill();
      }
    }
    ctx.shadowBlur = 0;
    requestAnimationFrame(render);
  }
  render();
}

// --------------------------------------------------------------------------
// Custom Cursor & Magnetic Buttons
// --------------------------------------------------------------------------
function initCursor() {
  if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  let mx = 0, my = 0, rx = 0, ry = 0;
  let visible = false;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = `${mx}px`;
    dot.style.top = `${my}px`;
    if (!visible) {
      visible = true;
      dot.style.opacity = '1';
      ring.style.opacity = '1';
    }
  });

  function animateRing() {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    ring.style.left = `${rx}px`;
    ring.style.top = `${ry}px`;
    requestAnimationFrame(animateRing);
  }
  animateRing();

  const hoverSel = 'a, button, .chapter-card, .dish-img-wrap, .dish-title';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverSel)) ring.classList.add('is-hover');
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverSel)) ring.classList.remove('is-hover');
  });

  // Subtle magnetic pull
  document.querySelectorAll('[data-magnetic]').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
      el.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = 'translate(0, 0)';
    });
  });
}

// --------------------------------------------------------------------------
// Header Scroll State, Progress Bar & Parallax
// --------------------------------------------------------------------------
function initScrollFX() {
  const header = document.getElementById('siteHeader');
  const progressBar = document.getElementById('scrollProgress');
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  const rotateEls = document.querySelectorAll('[data-scroll-rotate]');
  const cinemaFrame = document.getElementById('cinemaFrame');
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  const scrollTopRing = document.getElementById('scrollTopRing');
  const navLinks = document.querySelectorAll('.main-nav .nav-link');
  const sections = ['felsefe', 'menu', 'tadim', 'iletisim'].map((id) => document.getElementById(id)).filter(Boolean);

  scrollTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    header?.classList.toggle('is-scrolled', sy > 48);

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(Math.max(sy / maxScroll, 0), 1) : 0;

    if (progressBar) {
      progressBar.style.width = `${ratio * 100}%`;
    }

    // Floating scroll-to-top progress ring
    scrollTopBtn?.classList.toggle('show', sy > 420);
    if (scrollTopRing) {
      scrollTopRing.style.strokeDashoffset = `${125.66 * (1 - ratio)}`;
    }

    // Scroll-driven rotation on seals & stamps
    rotateEls.forEach((el) => {
      const factor = parseFloat(el.dataset.scrollRotate || '0.25');
      el.style.transform = `rotate(${sy * factor}deg)`;
    });

    // Scroll-scrubbed expanding Cinema Showcase frame
    if (cinemaFrame) {
      const rect = cinemaFrame.getBoundingClientRect();
      const vh = window.innerHeight;
      const prog = Math.min(Math.max((vh - rect.top) / (vh * 0.85), 0), 1);
      const widthPct = window.innerWidth > 900 ? 74 + prog * 24 : 92 + prog * 6;
      const radiusPx = 42 - prog * 34;
      cinemaFrame.style.width = `${widthPct}%`;
      cinemaFrame.style.borderRadius = `${radiusPx}px`;
    }

    if (window.innerWidth > 900) {
      parallaxEls.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || '0.06');
        el.style.transform = `translate3d(0, ${sy * speed}px, 0)`;
      });
    }

    // Active nav highlight
    let current = '';
    sections.forEach((sec) => {
      if (sy >= sec.offsetTop - 220) current = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${current}`);
    });
  }, { passive: true });
}

// --------------------------------------------------------------------------
// 3D Tilt & Specular Sheen on Hero Dish Showcase
// --------------------------------------------------------------------------
function initHero3DTilt() {
  const card = document.getElementById('heroTiltCard');
  const spec = document.getElementById('heroSpecular');
  if (!card || window.matchMedia('(hover: none), (pointer: coarse)').matches) return;

  card.addEventListener('mousemove', (e) => {
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const rx = (0.5 - py) * 16;
    const ry = (px - 0.5) * 18;
    card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.02)`;
    if (spec) {
      spec.style.background = `radial-gradient(360px circle at ${px * 100}% ${py * 100}%, rgba(255,224,178,0.28), transparent 60%)`;
    }
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
  });
}

// --------------------------------------------------------------------------
// IntersectionObserver Reveals & Animated Counters
// --------------------------------------------------------------------------
function initReveals() {
  const els = document.querySelectorAll('.reveal-up');
  const check = () => {
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight + 60) {
        el.classList.add('is-visible');
        el.querySelectorAll('[data-counter]').forEach(animateCounter);
      }
    });
  };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        entry.target.querySelectorAll('[data-counter]').forEach(animateCounter);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.04, rootMargin: '0px 0px 60px 0px' });

  els.forEach((el) => observer.observe(el));
  window.addEventListener('scroll', check, { passive: true });
  check();
}

function animateCounter(el) {
  if (el.dataset.done) return;
  el.dataset.done = '1';
  const target = parseInt(el.dataset.counter, 10);
  const start = performance.now();
  const duration = 1200;

  function step(now) {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(eased * target);
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// --------------------------------------------------------------------------
// Philosophy Story Chapter Switcher
// --------------------------------------------------------------------------
function initStoryChapters() {
  const cards = document.querySelectorAll('.chapter-card');
  const imgs = document.querySelectorAll('.story-img');
  const numEl = document.getElementById('storyCaptionNum');
  const titleEl = document.getElementById('storyCaptionTitle');

  const activate = (idx) => {
    cards.forEach((c, i) => c.classList.toggle('active', i === idx));
    imgs.forEach((img, i) => img.classList.toggle('active', i === idx));
    if (numEl && titleEl && STORY_META[idx]) {
      numEl.textContent = STORY_META[idx].num;
      titleEl.textContent = STORY_META[idx].title;
    }
  };

  cards.forEach((card) => {
    const idx = parseInt(card.dataset.storyStep, 10);
    card.addEventListener('click', () => activate(idx));
    card.addEventListener('mouseenter', () => activate(idx));
  });
}

// --------------------------------------------------------------------------
// Interactive Menu Rendering & Animated Tab Pill
// --------------------------------------------------------------------------
function updateTabIndicator(activeBtn) {
  const indicator = document.getElementById('tabIndicator');
  if (!indicator || !activeBtn) return;
  indicator.style.width = `${activeBtn.offsetWidth}px`;
  indicator.style.transform = `translateX(${activeBtn.offsetLeft - 6}px)`;
}

function renderMenu(filter = 'all') {
  const grid = document.getElementById('menuGrid');
  if (!grid) return;

  const items = filter === 'all' ? MENU_ITEMS : MENU_ITEMS.filter((i) => i.category === filter);
  grid.innerHTML = items.map((item, idx) => `
    <article class="dish-card" style="animation-delay:${idx * 0.06}s" data-id="${item.id}">
      <div class="dish-img-wrap" data-open-dish="${item.id}">
        <img src="${item.img}" alt="${item.name}" loading="lazy" />
        <span class="dish-badge">${item.badge}</span>
      </div>
      <div class="dish-body">
        <div class="dish-head">
          <h3 class="dish-title" data-open-dish="${item.id}">${item.name}</h3>
          <span class="dish-price">${formatPrice(item.price)}</span>
        </div>
        <p class="dish-desc">${item.desc}</p>
        <div class="dish-actions">
          <button class="dish-detail-link" data-open-dish="${item.id}">Detayları Gör →</button>
          <button class="add-btn" data-add-item="${item.id}">+ Listeye Ekle</button>
        </div>
      </div>
    </article>
  `).join('');

  // Mouse spotlight glow + 3D tilt per card
  grid.querySelectorAll('.dish-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
      const rx = (0.5 - py) * 7;
      const ry = (px - 0.5) * 8;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

function initMenu() {
  const tabs = document.querySelectorAll('.filter-tab');
  renderMenu('all');
  setTimeout(() => updateTabIndicator(document.querySelector('.filter-tab.active')), 80);

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      updateTabIndicator(btn);
      renderMenu(activeFilter);
    });
  });

  window.addEventListener('resize', () => {
    updateTabIndicator(document.querySelector('.filter-tab.active'));
  });

  // Delegated clicks for add & modal
  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add-item]');
    if (addBtn) {
      addToTray(addBtn.dataset.addItem);
      return;
    }
    const detailBtn = e.target.closest('[data-open-dish]');
    if (detailBtn) {
      openDishModal(detailBtn.dataset.openDish);
    }
  });
}

// --------------------------------------------------------------------------
// Dish Detail Modal
// --------------------------------------------------------------------------
function openDishModal(id) {
  const item = MENU_ITEMS.find((i) => i.id === id);
  if (!item) return;
  document.getElementById('dishModalImg').src = item.img;
  document.getElementById('dishModalImg').alt = item.name;
  document.getElementById('dishModalCat').textContent = item.catLabel;
  document.getElementById('dishModalTitle').textContent = item.name;
  document.getElementById('dishModalDesc').textContent = item.desc;
  document.getElementById('dishModalOrigin').textContent = item.origin;
  document.getElementById('dishModalFire').textContent = item.fire;
  document.getElementById('dishModalPrice').textContent = formatPrice(item.price);

  const addBtn = document.getElementById('dishModalAddBtn');
  addBtn.onclick = () => {
    addToTray(item.id);
    closeModal('dishModal');
  };

  openModal('dishModal');
}

// --------------------------------------------------------------------------
// Tasting List Drawer
// --------------------------------------------------------------------------
function addToTray(id) {
  const item = MENU_ITEMS.find((i) => i.id === id);
  if (!item) return;
  const existing = tray.find((t) => t.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    tray.push({ ...item, qty: 1 });
  }
  updateTrayUI();
  const countEl = document.getElementById('trayCount');
  countEl?.classList.remove('bump');
  void countEl?.offsetWidth;
  countEl?.classList.add('bump');
  showToast(`${item.name} tadım listenize eklendi.`);
}

function updateTrayQty(id, delta) {
  const entry = tray.find((t) => t.id === id);
  if (!entry) return;
  entry.qty += delta;
  if (entry.qty <= 0) {
    tray = tray.filter((t) => t.id !== id);
  }
  updateTrayUI();
}

function updateTrayUI() {
  const count = tray.reduce((sum, i) => sum + i.qty, 0);
  const total = tray.reduce((sum, i) => sum + i.price * i.qty, 0);
  document.getElementById('trayCount').textContent = count;
  document.getElementById('trayTotal').textContent = formatPrice(total);

  const body = document.getElementById('trayBody');
  if (!tray.length) {
    body.innerHTML = `<div class="tray-empty">Henüz bir tabak seçmediniz.<br/>Menüden favorilerinizi ekleyebilirsiniz.</div>`;
    return;
  }

  body.innerHTML = tray.map((item) => `
    <div class="tray-item">
      <img src="${item.img}" alt="${item.name}" />
      <div>
        <strong>${item.name}</strong>
        <span>${formatPrice(item.price * item.qty)}</span>
      </div>
      <div class="qty-ctrl">
        <button type="button" data-qty-id="${item.id}" data-qty-delta="-1" aria-label="Azalt">−</button>
        <b>${item.qty}</b>
        <button type="button" data-qty-id="${item.id}" data-qty-delta="1" aria-label="Artır">+</button>
      </div>
    </div>
  `).join('');

  body.querySelectorAll('[data-qty-id]').forEach((b) => {
    b.addEventListener('click', () => updateTrayQty(b.dataset.qtyId, parseInt(b.dataset.qtyDelta, 10)));
  });
}

function initTrayDrawer() {
  const drawer = document.getElementById('trayDrawer');
  document.getElementById('openTrayBtn')?.addEventListener('click', () => {
    updateTrayUI();
    drawer?.classList.add('open');
  });
  document.getElementById('closeTrayBtn')?.addEventListener('click', () => drawer?.classList.remove('open'));
  drawer?.addEventListener('click', (e) => {
    if (e.target === drawer) drawer.classList.remove('open');
  });
  document.getElementById('trayReserveBtn')?.addEventListener('click', () => {
    drawer?.classList.remove('open');
    openReservationModal();
  });
}

// --------------------------------------------------------------------------
// Tasting Journey Course Switcher
// --------------------------------------------------------------------------
function initTastingCourses() {
  const btns = document.querySelectorAll('.course-btn');
  const display = document.getElementById('courseDisplay');
  const bar = document.getElementById('courseProgress');
  if (!btns.length || !display) return;

  let currentIdx = 0;
  let elapsed = 0;
  const duration = 5500;
  const step = 50;

  const switchTo = (idx) => {
    currentIdx = idx;
    elapsed = 0;
    const data = TASTING_COURSES[idx];
    if (!data) return;

    btns.forEach((b, i) => b.classList.toggle('active', i === idx));

    display.classList.add('is-switching');
    setTimeout(() => {
      document.getElementById('courseImg').src = data.img;
      document.getElementById('courseBadge').textContent = data.badge;
      document.getElementById('courseSubtitle').textContent = data.subtitle;
      document.getElementById('courseTitle').textContent = data.title;
      document.getElementById('courseDesc').textContent = data.desc;
      document.getElementById('coursePairing').textContent = data.pairing;
      display.classList.remove('is-switching');
    }, 260);
  };

  btns.forEach((btn) => {
    btn.addEventListener('click', () => switchTo(parseInt(btn.dataset.course, 10)));
  });

  // Smooth auto-play cycle across the 5 courses
  setInterval(() => {
    elapsed += step;
    if (bar) bar.style.width = `${Math.min((elapsed / duration) * 100, 100)}%`;
    if (elapsed >= duration) {
      switchTo((currentIdx + 1) % TASTING_COURSES.length);
    }
  }, step);
}

// --------------------------------------------------------------------------
// Modals & Reservation Flow
// --------------------------------------------------------------------------
function openModal(id) {
  const el = document.getElementById(id);
  el?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  const el = document.getElementById(id);
  el?.classList.remove('open');
  document.body.style.overflow = '';
}

function openReservationModal() {
  const dateInput = document.getElementById('resDate');
  if (dateInput && !dateInput.value) {
    const today = new Date();
    today.setDate(today.getDate() + 1);
    dateInput.value = today.toISOString().split('T')[0];
  }

  const preview = document.getElementById('resNotePreview');
  if (preview) {
    if (tray.length) {
      const names = tray.map((i) => `${i.qty}× ${i.name}`).join(', ');
      preview.textContent = `Rezervasyon notuna eklenecek: ${names}`;
      preview.hidden = false;
    } else {
      preview.hidden = true;
    }
  }

  document.getElementById('resFormWrap').hidden = false;
  document.getElementById('resSuccessWrap').hidden = true;
  openModal('reservationModal');
}

function initModalsAndBooking() {
  document.querySelectorAll('[data-open-reservation]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById('mobileNav')?.classList.remove('open');
      document.getElementById('mobileMenuBtn')?.classList.remove('open');
      openReservationModal();
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  // Pill toggles
  document.querySelectorAll('.pill-group').forEach((group) => {
    group.querySelectorAll('.pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        group.querySelectorAll('.pill').forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');
      });
    });
  });

  // Form submission
  document.getElementById('reservationForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const guests = document.querySelector('#guestPills .pill.active')?.dataset.val || '2';
    const time = document.querySelector('#timePills .pill.active')?.dataset.val || '19:30';
    const date = document.getElementById('resDate').value;
    const area = document.getElementById('resArea').value;
    const name = document.getElementById('resName').value.trim();

    const code = 'OCAK-' + Math.floor(1000 + Math.random() * 9000);
    document.getElementById('resCode').textContent = code;
    document.getElementById('resSuccessText').textContent =
      `Sayın ${name}, ${date} tarihinde saat ${time} için ${guests} kişilik ${area} rezervasyonunuz oluşturuldu.`;

    document.getElementById('resFormWrap').hidden = true;
    document.getElementById('resSuccessWrap').hidden = false;
  });

  // Newsletter
  document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('newsletterMsg').textContent = 'Teşekkürler, ateşten ilk haber sizde olacak.';
    e.target.reset();
  });

  // Keyboard Escape closes modals & tasting drawer
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal('dishModal');
      closeModal('reservationModal');
      document.getElementById('trayDrawer')?.classList.remove('open');
    }
  });

  // Mobile Menu
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  mobileBtn?.addEventListener('click', () => {
    mobileBtn.classList.toggle('open');
    mobileNav.classList.toggle('open');
  });
  document.querySelectorAll('.mobile-nav-link').forEach((l) => {
    l.addEventListener('click', () => {
      mobileBtn?.classList.remove('open');
      mobileNav?.classList.remove('open');
    });
  });
}

// --------------------------------------------------------------------------
// Boot
// --------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initEmberCanvas();
  initHero3DTilt();
  initCursor();
  initScrollFX();
  initReveals();
  initStoryChapters();
  initMenu();
  initTrayDrawer();
  initTastingCourses();
  initModalsAndBooking();
});
