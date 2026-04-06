const PRODUCTS = [
  {
    image:   'https://www.figma.com/api/mcp/asset/b6f26fa4-349c-4f4a-ad1a-5d71f6e5e166',
    name:    'Velocity X1',
    price:   '$180',
    rating:  5,
    reviews: 120,
  },
  {
    image:   'https://www.figma.com/api/mcp/asset/b00d108f-3d89-4594-b32e-3a9db99b28f8',
    name:    'CloudRunner Pro',
    price:   '$210',
    rating:  5,
    reviews: 85,
  },
  {
    image:   'https://www.figma.com/api/mcp/asset/9b32f4f9-85b3-4dfa-889f-de2237b6d8ee',
    name:    'Apex Stealth',
    price:   '$195',
    rating:  4.5,
    reviews: 200,
  },
];

/* ── Icon helpers ──────────────────────────────────────────── */
const ICON = {
  prev: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    <path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  next: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    <path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  heart: `<svg width="17" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
          stroke="#475569" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  starFull:  `<svg width="12" height="12" viewBox="0 0 24 24" fill="#f59e0b" aria-hidden="true" focusable="false"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`,
  starHalf:  `<svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><defs><linearGradient id="h"><stop offset="50%" stop-color="#f59e0b"/><stop offset="50%" stop-color="#e2e8f0"/></linearGradient></defs><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="url(#h)"/></svg>`,
  starEmpty: `<svg width="12" height="12" viewBox="0 0 24 24" fill="#e2e8f0" aria-hidden="true" focusable="false"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`,
  cart: `<svg width="14" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    <path d="M16 10a4 4 0 0 1-8 0" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
};

function renderStars(rating) {
  let html = '<span class="sr-only">' + rating + ' out of 5 stars</span>';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating))       html += ICON.starFull;
    else if (i - 0.5 === rating)       html += ICON.starHalf;
    else                               html += ICON.starEmpty;
  }
  return html;
}

function buildSkeletonCards(count) {
  return Array.from({ length: count }, () => `
    <div class="arrivals__card arrivals__card--skeleton" aria-hidden="true">
      <div class="sk-img skeleton"></div>
      <div class="sk-info">
        <div class="sk-title">
          <div class="sk-line sk-line--md skeleton"></div>
          <div class="sk-line sk-line--xs skeleton"></div>
        </div>
        <div class="sk-line sk-line--sm skeleton"></div>
        <div class="sk-btn skeleton"></div>
      </div>
    </div>
  `).join('');
}

function buildCards() {
  return PRODUCTS.map((p) => `
    <article class="arrivals__card" aria-label="${p.name}, ${p.price}">
      <div class="arrivals__img-wrap">
        <img
          src="${p.image}"
          alt="${p.name} shoe"
          class="arrivals__img"
          width="354"
          height="330"
          loading="lazy"
        />
        <button
          class="arrivals__wish"
          aria-label="Add ${p.name} to wishlist"
          aria-pressed="false"
        >${ICON.heart}</button>
      </div>
      <div class="arrivals__info">
        <div class="arrivals__name-row">
          <h3 class="arrivals__name">${p.name}</h3>
          <span class="arrivals__price">${p.price}</span>
        </div>
        <div class="arrivals__rating" role="img" aria-label="${p.rating} out of 5 stars, ${p.reviews} reviews">
          <span class="arrivals__stars" aria-hidden="true">${renderStars(p.rating)}</span>
          <span class="arrivals__reviews">(${p.reviews} Reviews)</span>
        </div>
        <button class="arrivals__atc" aria-label="Add ${p.name} to cart">
          ${ICON.cart}
          Add to Cart
        </button>
      </div>
    </article>
  `).join('');
}

export function renderNewArrivals(targetSelector) {
  const target = document.querySelector(targetSelector);
  if (!target) return;

  const count = PRODUCTS.length;

  target.innerHTML = `
    <section class="arrivals" aria-labelledby="arrivals-heading">
      <div class="arrivals__inner">

        <div class="arrivals__header">
          <div class="arrivals__title-group">
            <p class="arrivals__label" aria-hidden="true">The Collection</p>
            <h2 class="arrivals__heading" id="arrivals-heading">New Arrivals</h2>
          </div>
          <div class="arrivals__nav" role="group" aria-label="Scroll products">
            <button class="arrivals__nav-btn arrivals__nav-btn--prev" aria-label="Previous products">
              ${ICON.prev}
            </button>
            <button class="arrivals__nav-btn arrivals__nav-btn--next" aria-label="Next products">
              ${ICON.next}
            </button>
          </div>
        </div>

        <div class="arrivals__viewport-wrap is-loading" id="arrivals-viewport-wrap">
          <!-- Skeleton cards (shown while loading) -->
          <div class="arrivals__skeletons" aria-hidden="true">
            ${buildSkeletonCards(count)}
          </div>

          <!-- Real cards -->
          <div class="arrivals__viewport">
            <div class="arrivals__track" role="list">
              ${buildCards()}
            </div>
          </div>
        </div>

      </div>
    </section>
  `;

  /* ── Simulate load ─────────────────────────────────────── */
  const wrap = target.querySelector('#arrivals-viewport-wrap');
  setTimeout(() => wrap.classList.remove('is-loading'), 1400);

  /* ── Carousel logic ────────────────────────────────────── */
  const track   = target.querySelector('.arrivals__track');
  const viewport= target.querySelector('.arrivals__viewport');
  const prevBtn = target.querySelector('.arrivals__nav-btn--prev');
  const nextBtn = target.querySelector('.arrivals__nav-btn--next');
  const GAP     = 24;
  let current   = 0;

  function cardWidth() {
    const card = track.querySelector('.arrivals__card:not(.arrivals__card--skeleton)');
    return card ? card.offsetWidth + GAP : 0;
  }

  function visibleCount() {
    const cw = cardWidth();
    return cw > 0 ? Math.max(1, Math.round(viewport.offsetWidth / cw)) : 1;
  }

  function maxIndex() {
    return Math.max(0, count - visibleCount());
  }

  function goTo(idx) {
    current = Math.max(0, Math.min(idx, maxIndex()));
    track.style.transform = `translateX(-${current * cardWidth()}px)`;
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current >= maxIndex();
    prevBtn.setAttribute('aria-disabled', String(current === 0));
    nextBtn.setAttribute('aria-disabled', String(current >= maxIndex()));
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  /* Touch swipe */
  let touchX = 0;
  viewport.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  viewport.addEventListener('touchend',   (e) => {
    const dx = touchX - e.changedTouches[0].clientX;
    if (Math.abs(dx) > 40) dx > 0 ? goTo(current + 1) : goTo(current - 1);
  }, { passive: true });

  /* Wishlist toggle */
  target.querySelectorAll('.arrivals__wish').forEach((btn) => {
    btn.addEventListener('click', function () {
      const pressed = this.getAttribute('aria-pressed') === 'true';
      this.setAttribute('aria-pressed', String(!pressed));
      this.classList.toggle('arrivals__wish--active', !pressed);
      this.setAttribute('aria-label',
        !pressed
          ? this.getAttribute('aria-label').replace('Add', 'Remove')
          : this.getAttribute('aria-label').replace('Remove', 'Add')
      );
    });
  });

  /* Add to cart feedback */
  target.querySelectorAll('.arrivals__atc').forEach((btn) => {
    btn.addEventListener('click', function () {
      const original = this.innerHTML;
      this.textContent = 'Added!';
      this.classList.add('arrivals__atc--added');
      this.setAttribute('aria-label', this.getAttribute('aria-label').replace('Add', 'Added to'));
      setTimeout(() => {
        this.innerHTML = original;
        this.classList.remove('arrivals__atc--added');
      }, 1500);
    });
  });

  window.addEventListener('resize', () => goTo(current));
  goTo(0);
}
