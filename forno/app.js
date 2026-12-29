/* ==========================================================================
   FORNO — Interactive Spinning Pizza Showcase, Scroll Scrub & Confetti
   ========================================================================== */

const PIZZAS = [
  {
    id: 'margherita',
    name: 'Margherita DOP',
    cat: 'klasik',
    badge: 'Klasik İmza',
    price: 360,
    img: 'assets/margherita.jpg',
    desc: 'San Marzano domates sosu, taze manda sütü mozzarella, sızma zeytinyağı ve fırından çıktıktan sonra eklenen taze fesleğen.',
    tags: ['🌿 Taze Fesleğen', '🍅 San Marzano DOP', '🧀 Bufala Mozzarella'],
    crisp: 92, heat: 15, cream: 78
  },
  {
    id: 'diavola',
    name: 'Diavola Fuoco',
    cat: 'acili',
    badge: 'Acı Sevenlere',
    price: 440,
    img: 'assets/diavola.jpg',
    desc: 'Çıtır kıvrılan baharatlı pepperoni dilimleri, fior di latte mozzarella, acılı bal gezdirmesi ve taze kekik.',
    tags: ['🌶️ Acılı Bal', '🍕 Çıtır Pepperoni', '🧀 Fior di Latte'],
    crisp: 96, heat: 88, cream: 64
  },
  {
    id: 'tartufo',
    name: 'Tartufo Nero',
    cat: 'gurme',
    badge: 'Şefin Favorisi',
    price: 495,
    img: 'assets/tartufo.jpg',
    desc: 'Fırınlanmış yabani orman mantarları, kremamsı ricotta, rendelenmiş siyah trüf mantarı ve taze kekik.',
    tags: ['🍄 Orman Mantarı', '🖤 Siyah Trüf', '🧀 Kremamsı Ricotta'],
    crisp: 86, heat: 10, cream: 95
  },
  {
    id: 'burrata',
    name: 'Burrata Verde',
    cat: 'gurme',
    badge: 'Taze & Ferah',
    price: 470,
    img: 'assets/burrata.jpg',
    desc: 'Taze fesleğen pesto tabanı, ortasında bütün kremsi burrata peyniri, fırınlanmış çeri domates ve çam fıstığı.',
    tags: ['🌿 Fesleğen Pesto', '🍅 Çeri Domates', '🧀 Bütün Burrata'],
    crisp: 90, heat: 12, cream: 98
  }
];

let currentWheelIdx = 0;
let cart = [];
let toastTimer = null;

const tl = (n) => '₺' + n.toLocaleString('tr-TR');

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
}

// --------------------------------------------------------------------------
// Confetti Burst (Celebration on checkout!)
// --------------------------------------------------------------------------
function fireConfetti() {
  const canvas = document.getElementById('confettiCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#d9381e', '#f4b942', '#26593a', '#faf5ec', '#f0482b'];
  const pieces = Array.from({ length: 120 }, () => ({
    x: canvas.width / 2,
    y: canvas.height / 2 + 40,
    vx: (Math.random() - 0.5) * 18,
    vy: Math.random() * -16 - 5,
    size: Math.random() * 9 + 5,
    color: colors[Math.floor(Math.random() * colors.length)],
    rot: Math.random() * 360,
    vr: (Math.random() - 0.5) * 14,
    life: 1
  }));

  function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    for (const p of pieces) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.42;
      p.rot += p.vr;
      p.life -= 0.012;
      if (p.life > 0) {
        alive = true;
        ctx.save();
        ctx.globalAlpha = p.life;
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      }
    }
    if (alive) requestAnimationFrame(frame);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  frame();
}

// --------------------------------------------------------------------------
// Preloader Oven Warm-Up
// --------------------------------------------------------------------------
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const tempEl = document.getElementById('ovenTemp');
  let temp = 24;

  const timer = setInterval(() => {
    temp += Math.floor(Math.random() * 68) + 42;
    if (temp >= 485) {
      temp = 485;
      clearInterval(timer);
      if (tempEl) tempEl.textContent = '485°C';
      setTimeout(() => {
        preloader?.classList.add('done');
        document.body.classList.add('ready');
      }, 260);
    } else if (tempEl) {
      tempEl.textContent = `${temp}°C`;
    }
  }, 95);
}

// --------------------------------------------------------------------------
// Morphing Cursor Badge
// --------------------------------------------------------------------------
function initCursor() {
  if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;
  const badge = document.getElementById('cursorBadge');
  if (!badge) return;

  let mx = 0, my = 0, bx = 0, by = 0, shown = false, idleTimer = null;
  document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    if (!shown) { shown = true; badge.style.opacity = '1'; }
    else { badge.style.opacity = '1'; }
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => { badge.style.opacity = '0'; }, 1400);
  });

  function loop() {
    bx += (mx - bx) * 0.18;
    by += (my - by) * 0.18;
    badge.style.left = `${bx}px`;
    badge.style.top = `${by}px`;
    requestAnimationFrame(loop);
  }
  loop();

  document.addEventListener('mouseover', (e) => {
    const labeled = e.target.closest('[data-cursor]');
    if (labeled) {
      badge.textContent = labeled.dataset.cursor;
      badge.classList.add('is-label');
    } else {
      badge.textContent = '';
      badge.classList.remove('is-label');
    }
  });

  document.querySelectorAll('[data-magnetic]').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.18}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });
}

// --------------------------------------------------------------------------
// Hero 3D Tilt & Floating Ingredient Parallax
// --------------------------------------------------------------------------
function initHeroStage() {
  const stage = document.getElementById('heroStage');
  const tilt = document.getElementById('heroPizzaTilt');
  const pizzaImg = document.getElementById('heroPizzaImg');
  if (!stage || !tilt) return;

  stage.addEventListener('mousemove', (e) => {
    const r = stage.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    tilt.style.transform = `perspective(900px) rotateX(${-py * 18}deg) rotateY(${px * 20}deg) scale(1.03)`;
  });

  stage.addEventListener('mouseleave', () => {
    tilt.style.transform = '';
  });

  const updateHeroBadges = (pizza) => {
    const b1 = document.getElementById('heroBadge1');
    const b2 = document.getElementById('heroBadge2');
    const b3 = document.getElementById('heroBadge3');
    [b1, b2, b3].forEach((b, i) => {
      if (!b || !pizza.tags?.[i]) return;
      b.style.opacity = '0';
      b.style.transform = 'scale(0.86)';
      setTimeout(() => {
        b.textContent = pizza.tags[i];
        b.style.opacity = '1';
        b.style.transform = '';
      }, 170);
    });
  };

  // Click Hero Pizza to swap flavor & real ingredient badges!
  tilt.addEventListener('click', () => {
    const next = (currentWheelIdx + 1) % PIZZAS.length;
    currentWheelIdx = next;
    pizzaImg.style.opacity = '0.35';
    updateHeroBadges(PIZZAS[next]);
    setTimeout(() => {
      pizzaImg.src = PIZZAS[next].img;
      pizzaImg.alt = PIZZAS[next].name;
      pizzaImg.style.opacity = '1';
    }, 180);
    selectWheelPizza(next);
    showToast(`${PIZZAS[next].name} fırından geldi!`);
  });
}

// --------------------------------------------------------------------------
// Lenis-Style Inertial Smooth Scroll + Pinned ScrollTrigger Story Engine
// --------------------------------------------------------------------------
const PIN_CHAPTERS = [
  {
    num: '01 / 03',
    word: 'HAMUR',
    title: '48 saatlik <em>sabır</em>.',
    desc: 'İnce öğütülmüş Tipo 00 un, doğal ekşi maya ve buz gibi soğuk fermantasyon. Her hamur topu fırına girmeden önce iki gün dinlenir.',
    temp: '4°C',
    tempLbl: 'Soğuk Dinlenme'
  },
  {
    num: '02 / 03',
    word: '485°C',
    title: '90 saniyede <em>leopar izi</em>.',
    desc: 'Kubbeli taş fırının yoğun ateşinde hamur saniyeler içinde kabarır; kenarlar çıtır, merkez ipeksi ve sulu kalır.',
    temp: '485°C',
    tempLbl: 'Canlı Taş Fırın'
  },
  {
    num: '03 / 03',
    word: 'ŞÖLEN',
    title: 'Taze fesleğen &amp; <em>burrata</em>.',
    desc: 'Fırından çıktığı anda eklenen kremamsı burrata, soğuk sıkım zeytinyağı ve taze fesleğen ile her dilimde Napoli rüyası.',
    temp: '90 sn',
    tempLbl: 'Fırından Masaya'
  }
];

function initInertialScroll() {
  // Desktop wheel smooth inertial scrolling (Lenis-inspired lerp engine)
  if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;

  let targetY = window.scrollY;
  let currentY = window.scrollY;
  let isTicking = false;
  let isWheelActive = false;

  const isOverlayOpen = () =>
    document.getElementById('cartOverlay')?.classList.contains('open') ||
    document.getElementById('bookingOverlay')?.classList.contains('open');

  window.addEventListener('wheel', (e) => {
    if (isOverlayOpen()) return;
    e.preventDefault();
    isWheelActive = true;
    const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    targetY = Math.min(Math.max(targetY + e.deltaY * 1.05, 0), maxY);
    if (!isTicking) {
      isTicking = true;
      requestAnimationFrame(step);
    }
  }, { passive: false });

  window.addEventListener('scroll', () => {
    if (!isWheelActive) {
      targetY = window.scrollY;
      currentY = window.scrollY;
    }
  }, { passive: true });

  function step() {
    const diff = targetY - currentY;
    currentY += diff * 0.088;
    window.scrollTo(0, currentY);

    if (Math.abs(diff) > 0.45) {
      requestAnimationFrame(step);
    } else {
      window.scrollTo(0, targetY);
      isTicking = false;
      isWheelActive = false;
    }
  }
}

function initScrollFX() {
  const header = document.getElementById('siteHeader');
  const topProgress = document.getElementById('topProgress');
  const rotateEls = document.querySelectorAll('[data-scroll-rotate]');
  const craftSection = document.getElementById('hamur');
  const heroPizza = document.getElementById('heroPizzaImg');

  // Pinned Story Stage elements
  const pinTrack = document.getElementById('pinStoryTrack');
  const pinStage = document.getElementById('pinStoryStage');
  const pinBgWord = document.getElementById('pinBgWord');
  const pinBarFill = document.getElementById('pinBarFill');
  const pinPlate = document.querySelector('.pin-plate-frame');
  const pinImgs = document.querySelectorAll('.pin-img');
  const pinDots = document.querySelectorAll('.pin-dot');
  let activePinIdx = -1;
  let lastY = window.scrollY;

  window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    const velocity = sy - lastY;
    lastY = sy;

    header?.classList.toggle('scrolled', sy > 40);

    // Color-adaptive frosted header sampled cleanly at midpoint y = 38px
    const headerMid = 38;
    const onDarkCraft = craftSection
      ? craftSection.getBoundingClientRect().top <= headerMid && craftSection.getBoundingClientRect().bottom >= headerMid
      : false;
    const pinRect = pinTrack ? pinTrack.getBoundingClientRect() : null;
    const inPin = pinRect ? pinRect.top <= headerMid && pinRect.bottom >= headerMid : false;
    const onDarkPin = inPin && (pinStage?.classList.contains('phase-1') || pinStage?.classList.contains('phase-2'));
    header?.classList.toggle('on-dark', onDarkCraft || onDarkPin);

    // Top linear scroll progress bar
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (topProgress) {
      topProgress.style.width = `${Math.min(Math.max(sy / maxScroll, 0), 1) * 100}%`;
    }

    rotateEls.forEach((el) => {
      const f = parseFloat(el.dataset.scrollRotate || '0.3');
      el.style.transform = `rotate(${sy * f}deg)`;
    });

    // Slight velocity-based boost rotation on hero pizza
    if (heroPizza && sy < 1000) {
      heroPizza.style.animationDuration = `${Math.max(10, 28 - Math.min(Math.abs(velocity), 18))}s`;
    }

    // Pinned ScrollTrigger-Style Storytelling Phase Controller
    if (pinTrack && pinStage) {
      const r = pinTrack.getBoundingClientRect();
      const total = Math.max(1, pinTrack.offsetHeight - window.innerHeight);
      const prog = Math.min(Math.max(-r.top / total, 0), 1);

      if (pinBarFill) pinBarFill.style.width = `${prog * 100}%`;
      if (pinBgWord) pinBgWord.style.transform = `translate(${-50 + (prog - 0.5) * -28}%, -50%)`;
      if (pinPlate) pinPlate.style.transform = `rotate(${prog * 95}deg) scale(${0.92 + Math.sin(prog * Math.PI) * 0.1})`;

      const idx = prog < 0.34 ? 0 : prog < 0.68 ? 1 : 2;
      if (idx !== activePinIdx) {
        activePinIdx = idx;
        const data = PIN_CHAPTERS[idx];
        pinStage.classList.remove('phase-1', 'phase-2');
        if (idx === 1) pinStage.classList.add('phase-1');
        if (idx === 2) pinStage.classList.add('phase-2');
        pinImgs.forEach((im, i) => im.classList.toggle('active', i === idx));
        pinDots.forEach((d, i) => d.classList.toggle('active', i === idx));
        if (pinBgWord) pinBgWord.textContent = data.word;
        document.getElementById('pinStepNum').textContent = data.num;
        document.getElementById('pinTitle').innerHTML = data.title;
        document.getElementById('pinDesc').textContent = data.desc;
        document.getElementById('pinTempVal').textContent = data.temp;
        document.getElementById('pinTempLbl').textContent = data.tempLbl;
      }
    }

    // Continuous auto-scrolling gallery runs purely via CSS keyframes for silky 60fps
  }, { passive: true });

  // Reliable IntersectionObserver + immediate reveal for elements already near/above viewport
  const revealEls = document.querySelectorAll('.reveal-up');
  const checkImmediateReveals = () => {
    revealEls.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight + 60) {
        el.classList.add('in-view');
      }
    });
  };
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in-view');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.04, rootMargin: '0px 0px 60px 0px' });
  revealEls.forEach((el) => obs.observe(el));
  window.addEventListener('scroll', checkImmediateReveals, { passive: true });
  checkImmediateReveals();
}

// --------------------------------------------------------------------------
// Interactive Flavor Wheel
// --------------------------------------------------------------------------
function selectWheelPizza(idx) {
  currentWheelIdx = idx;
  const p = PIZZAS[idx];
  const spinWrap = document.getElementById('platterSpinWrap');
  const copy = document.getElementById('wheelCopy');
  const tabs = document.querySelectorAll('.wheel-tab');

  tabs.forEach((t, i) => t.classList.toggle('active', i === idx));

  spinWrap?.classList.add('spinning');
  copy?.classList.add('fade');

  setTimeout(() => {
    document.getElementById('wheelPizzaImg').src = p.img;
    const heroImg = document.getElementById('heroPizzaImg');
    if (heroImg) { heroImg.src = p.img; heroImg.alt = p.name; }
    if (p.tags) {
      ['heroBadge1', 'heroBadge2', 'heroBadge3'].forEach((id, i) => {
        const el = document.getElementById(id);
        if (el && p.tags[i]) el.textContent = p.tags[i];
      });
    }
    document.getElementById('wheelTag').textContent = `0${idx + 1} / 0${PIZZAS.length}`;
    document.getElementById('wheelBadge').textContent = p.badge;
    document.getElementById('wheelTitle').textContent = p.name;
    document.getElementById('wheelDesc').textContent = p.desc;
    document.getElementById('wheelPrice').textContent = tl(p.price);
    document.getElementById('meterCrisp').style.width = `${p.crisp}%`;
    document.getElementById('meterHeat').style.width = `${p.heat}%`;
    document.getElementById('meterCream').style.width = `${p.cream}%`;
    spinWrap?.classList.remove('spinning');
    copy?.classList.remove('fade');
  }, 260);
}

function initFlavorWheel() {
  document.querySelectorAll('.wheel-tab').forEach((tab) => {
    tab.addEventListener('click', () => selectWheelPizza(parseInt(tab.dataset.pizza, 10)));
  });
  document.getElementById('platterSpinWrap')?.addEventListener('click', () => {
    selectWheelPizza((currentWheelIdx + 1) % PIZZAS.length);
  });
  document.getElementById('wheelAddBtn')?.addEventListener('click', (e) => {
    addToCart(PIZZAS[currentWheelIdx].id, e.currentTarget);
  });
}

// --------------------------------------------------------------------------
// Quick Order Grid & Cart Drawer
// --------------------------------------------------------------------------
function renderGrid(cat = 'all') {
  const grid = document.getElementById('pizzaGrid');
  if (!grid) return;
  const list = cat === 'all' ? PIZZAS : PIZZAS.filter((p) => p.cat === cat);
  grid.innerHTML = list.map((p, i) => `
    <article class="p-card" style="animation-delay:${i * 0.06}s">
      <div class="p-img-wrap">
        <img src="${p.img}" alt="${p.name}" loading="lazy" />
      </div>
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <div class="p-foot">
        <strong>${tl(p.price)}</strong>
        <button class="p-add" data-add="${p.id}">+ Ekle</button>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('[data-add]').forEach((b) => {
    b.addEventListener('click', (e) => addToCart(b.dataset.add, e.currentTarget));
  });

  // 3D Tilt & glossy light sheen on menu cards
  grid.querySelectorAll('.p-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.style.setProperty('--gx', `${e.clientX - r.left}px`);
      card.style.setProperty('--gy', `${e.clientY - r.top}px`);
      card.style.transform = `perspective(800px) rotateX(${(0.5 - py) * 10}deg) rotateY(${(px - 0.5) * 12}deg) translateY(-8px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

function flyPizzaToCart(imgSrc, originEl) {
  const cartBtn = document.getElementById('openCartBtn');
  if (!originEl || !cartBtn) return;

  const start = originEl.getBoundingClientRect();
  const end = cartBtn.getBoundingClientRect();

  const flyer = document.createElement('img');
  flyer.src = imgSrc;
  flyer.className = 'flying-pizza';
  flyer.style.left = `${start.left + start.width / 2 - 29}px`;
  flyer.style.top = `${start.top + start.height / 2 - 29}px`;
  document.body.appendChild(flyer);

  const dx = end.left + end.width / 2 - (start.left + start.width / 2);
  const dy = end.top + end.height / 2 - (start.top + start.height / 2);

  requestAnimationFrame(() => {
    flyer.style.transform = `translate(${dx}px, ${dy}px) rotate(360deg) scale(0.28)`;
    flyer.style.opacity = '0.2';
  });

  setTimeout(() => flyer.remove(), 750);
}

function addToCart(id, originEl = null) {
  const p = PIZZAS.find((x) => x.id === id);
  if (!p) return;
  if (originEl) flyPizzaToCart(p.img, originEl);
  const ex = cart.find((c) => c.id === id);
  if (ex) ex.qty += 1;
  else cart.push({ ...p, qty: 1 });
  updateCartUI();
  const pill = document.getElementById('cartCount');
  pill?.classList.remove('bump');
  void pill?.offsetWidth;
  pill?.classList.add('bump');
  showToast(`${p.name} sepete eklendi!`);
}

function updateCartUI() {
  const count = cart.reduce((s, c) => s + c.qty, 0);
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  document.getElementById('cartCount').textContent = count;
  document.getElementById('cartTotal').textContent = tl(total);

  const body = document.getElementById('cartBody');
  if (!cart.length) {
    body.innerHTML = '<div class="cart-empty">Sepetiniz şu an boş.<br/>Sıcak bir pizza seçmeye ne dersiniz?</div>';
    return;
  }

  body.innerHTML = cart.map((c) => `
    <div class="cart-item">
      <img src="${c.img}" alt="${c.name}" />
      <div>
        <strong>${c.name}</strong>
        <span>${tl(c.price * c.qty)}</span>
      </div>
      <div class="qty-box">
        <button type="button" data-q="${c.id}" data-d="-1">−</button>
        <b>${c.qty}</b>
        <button type="button" data-q="${c.id}" data-d="1">+</button>
      </div>
    </div>
  `).join('');

  body.querySelectorAll('[data-q]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.q;
      const d = parseInt(btn.dataset.d, 10);
      const item = cart.find((c) => c.id === id);
      if (!item) return;
      item.qty += d;
      if (item.qty <= 0) cart = cart.filter((c) => c.id !== id);
      updateCartUI();
    });
  });
}

function initMenusAndModals() {
  renderGrid('all');
  document.querySelectorAll('#menuFilters .f-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#menuFilters .f-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderGrid(btn.dataset.cat);
    });
  });

  // Cart drawer
  const cartOv = document.getElementById('cartOverlay');
  document.getElementById('openCartBtn')?.addEventListener('click', () => { updateCartUI(); cartOv.classList.add('open'); });
  document.getElementById('closeCartBtn')?.addEventListener('click', () => cartOv.classList.remove('open'));
  cartOv?.addEventListener('click', (e) => { if (e.target === cartOv) cartOv.classList.remove('open'); });

  document.getElementById('checkoutBtn')?.addEventListener('click', () => {
    if (!cart.length) { showToast('Önce sepete en az bir pizza ekleyin.'); return; }
    fireConfetti();
    cart = [];
    updateCartUI();
    cartOv.classList.remove('open');
    showToast('Siparişiniz fırına verildi! Afiyet olsun 🎉');
  });

  // Booking modal
  const bOv = document.getElementById('bookingOverlay');
  const bDate = document.getElementById('bDate');
  if (bDate) {
    const t = new Date();
    t.setDate(t.getDate() + 1);
    bDate.value = t.toISOString().split('T')[0];
  }

  document.querySelectorAll('[data-open-booking]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById('bookingFormState').hidden = false;
      document.getElementById('bookingDoneState').hidden = true;
      bOv.classList.add('open');
    });
  });
  document.getElementById('closeBookingBtn')?.addEventListener('click', () => bOv.classList.remove('open'));
  document.getElementById('bookingDoneClose')?.addEventListener('click', () => bOv.classList.remove('open'));
  bOv?.addEventListener('click', (e) => { if (e.target === bOv) bOv.classList.remove('open'); });

  // Accessibility: Escape key closes active modal or cart drawer
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      cartOv?.classList.remove('open');
      bOv?.classList.remove('open');
    }
  });

  document.getElementById('bookingForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const branch = document.getElementById('bBranch').value;
    const guests = document.getElementById('bGuests').value;
    const date = document.getElementById('bDate').value;
    const time = document.getElementById('bTime').value;
    const name = document.getElementById('bName').value.trim();

    document.getElementById('bookingDoneText').textContent =
      `Sayın ${name}, ${date} ${time} için ${branch} şubemizde ${guests} masanız ayrıldı.`;
    document.getElementById('bookingFormState').hidden = true;
    document.getElementById('bookingDoneState').hidden = false;
    fireConfetti();
  });
}

// --------------------------------------------------------------------------
// Live Spark Cursor Trail & Click Shockwave Ripple FX
// --------------------------------------------------------------------------
function initInteractiveFX() {
  const canvas = document.getElementById('fxCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let sparks = [];

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  const colors = ['#d9381e', '#f4b942', '#e06c38'];

  document.addEventListener('mousemove', (e) => {
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;
    if (Math.random() > 0.78) return;
    sparks.push({
      x: e.clientX,
      y: e.clientY,
      vx: (Math.random() - 0.5) * 0.9,
      vy: Math.random() * -1.4 - 0.3,
      r: Math.random() * 2.2 + 0.9,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 0.75
    });
    if (sparks.length > 48) sparks.shift();
  });

  document.addEventListener('click', (e) => {
    const rip = document.createElement('span');
    rip.className = 'click-ripple';
    rip.style.left = `${e.clientX}px`;
    rip.style.top = `${e.clientY}px`;
    document.body.appendChild(rip);
    setTimeout(() => rip.remove(), 650);

    for (let i = 0; i < 12; i++) {
      const ang = (Math.PI * 2 * i) / 12 + Math.random() * 0.3;
      const spd = Math.random() * 3.5 + 1.6;
      sparks.push({
        x: e.clientX,
        y: e.clientY,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        r: Math.random() * 3.6 + 1.6,
        color: colors[i % colors.length],
        life: 1
      });
    }
  });

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.05;
      s.life -= 0.028;
      if (s.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = s.life;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r * s.life, 0, Math.PI * 2);
      ctx.fillStyle = s.color;
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }
  draw();
}

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initCursor();
  initInteractiveFX();
  initHeroStage();
  initInertialScroll();
  initScrollFX();
  initFlavorWheel();
  initMenusAndModals();
});
