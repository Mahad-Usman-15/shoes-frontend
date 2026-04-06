const TESTIMONIALS = [
  {
    avatar: 'https://www.figma.com/api/mcp/asset/5a49e8f0-fcf9-41e6-9216-d990b0bd9c44',
    name:   'Marcus Chen',
    role:   'Marathon Runner',
    quote:  '\u201cThe CloudRunner Pro is a literal game changer. I\u2019ve shaved 2 minutes off my PB since switching. The energy return is unlike anything I\u2019ve felt.\u201d',
  },
  {
    avatar: 'https://www.figma.com/api/mcp/asset/2fc7cb4f-971f-480d-b0da-cf4577d2c206',
    name:   'Sarah Jenkins',
    role:   'Fitness Coach',
    quote:  '\u201cStyle meets substance. I wear my Apex Stealths for training sessions and then straight to coffee. They look incredible and perform better.\u201d',
  },
  {
    avatar: 'https://www.figma.com/api/mcp/asset/250e1252-e729-4f20-87c1-54659c79714d',
    name:   'David Miller',
    role:   'Trail Enthusiast',
    quote:  '\u201cThe durability is astounding. I\u2019ve put 500 miles on my Velocity X1s and the cushioning still feels as responsive as day one.\u201d',
  },
];

const ICON = {
  prev: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    <path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  next: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    <path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  pause: `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    <rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>
  </svg>`,
  play: `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M5 3l14 9-14 9V3z"/>
  </svg>`,
};

function buildSkeletonCards(count) {
  return Array.from({ length: count }, () => `
    <div class="testimonials__card testimonials__card--skeleton" aria-hidden="true">
      <div class="sk-author">
        <div class="sk-avatar skeleton"></div>
        <div class="sk-author-info">
          <div class="sk-line sk-line--md skeleton"></div>
          <div class="sk-line sk-line--sm skeleton"></div>
        </div>
      </div>
      <div class="sk-text-group">
        <div class="sk-line sk-line--full skeleton"></div>
        <div class="sk-line sk-line--lg skeleton"></div>
        <div class="sk-line sk-line--md skeleton"></div>
        <div class="sk-line sk-line--sm skeleton"></div>
      </div>
    </div>
  `).join('');
}

function buildCards() {
  return TESTIMONIALS.map((t, i) => `
    <article
      class="testimonials__card"
      role="group"
      aria-label="Testimonial ${i + 1} of ${TESTIMONIALS.length}"
      aria-roledescription="slide"
    >
      <span class="testimonials__quote-mark" aria-hidden="true">\u201d</span>
      <div class="testimonials__author">
        <div class="testimonials__avatar-wrap">
          <img
            src="${t.avatar}"
            alt="${t.name}"
            class="testimonials__avatar"
            width="56"
            height="56"
            loading="lazy"
          />
        </div>
        <div class="testimonials__author-info">
          <p class="testimonials__name">${t.name}</p>
          <p class="testimonials__role">${t.role}</p>
        </div>
      </div>
      <blockquote class="testimonials__text">${t.quote}</blockquote>
    </article>
  `).join('');
}

function buildDots(count) {
  return Array.from({ length: count }, (_, i) => `
    <button
      class="testimonials__dot${i === 0 ? ' testimonials__dot--active' : ''}"
      aria-label="Go to testimonial ${i + 1}"
      aria-current="${i === 0 ? 'true' : 'false'}"
      data-index="${i}"
    ></button>
  `).join('');
}

export function renderTestimonials(targetSelector) {
  const target = document.querySelector(targetSelector);
  if (!target) return;

  const count = TESTIMONIALS.length;

  target.innerHTML = `
    <section class="testimonials" aria-labelledby="testimonials-heading">
      <div class="testimonials__inner">

        <header class="testimonials__header">
          <h2 class="testimonials__heading" id="testimonials-heading">What Our Runners Say</h2>
          <p class="testimonials__subheading">
            Join the community of elite athletes and casual runners who have elevated
            their game with FootwearPro.
          </p>
        </header>

        <!-- Live region announces slide changes to screen readers -->
        <div
          aria-live="polite"
          aria-atomic="true"
          class="sr-only"
          id="testimonial-live"
        ></div>

        <div class="testimonials__carousel-wrap">

          <!-- Loading skeleton -->
          <div class="testimonials__skeletons" aria-hidden="true">
            ${buildSkeletonCards(count)}
          </div>

          <div
            class="testimonials__carousel"
            id="testimonials-carousel"
            aria-roledescription="carousel"
            aria-label="Customer testimonials"
          >
            <button
              class="testimonials__arrow"
              id="testi-prev"
              aria-label="Previous testimonial"
            >${ICON.prev}</button>

            <div class="testimonials__viewport-wrap">
              <div class="testimonials__viewport">
                <div
                  class="testimonials__track"
                  aria-live="off"
                >
                  ${buildCards()}
                </div>
              </div>
            </div>

            <button
              class="testimonials__arrow"
              id="testi-next"
              aria-label="Next testimonial"
            >${ICON.next}</button>
          </div>

          <!-- Controls: dots + pause/play -->
          <div class="testimonials__controls" role="group" aria-label="Carousel controls">
            <div class="testimonials__dots" role="tablist" aria-label="Testimonial navigation">
              ${buildDots(count)}
            </div>
            <button
              class="testimonials__pause"
              id="testi-pause"
              aria-pressed="false"
              aria-label="Pause auto-rotation"
            >
              ${ICON.pause}<span>Pause</span>
              ${ICON.play}<span>Play</span>
            </button>
          </div>

        </div>
      </div>
    </section>
  `;

  /* ── Simulate skeleton load ────────────────────────────── */
  const carouselWrap = target.querySelector('.testimonials__carousel-wrap');
  setTimeout(() => carouselWrap.classList.remove('is-loading'), 1200);

  /* ── State ─────────────────────────────────────────────── */
  const track    = target.querySelector('.testimonials__track');
  const viewport = target.querySelector('.testimonials__viewport');
  const dots     = target.querySelectorAll('.testimonials__dot');
  const prevBtn  = target.querySelector('#testi-prev');
  const nextBtn  = target.querySelector('#testi-next');
  const pauseBtn = target.querySelector('#testi-pause');
  const liveEl   = target.querySelector('#testimonial-live');

  let current   = 0;
  let paused    = false;
  let autoTimer = null;

  function perView() {
    return window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1;
  }

  function maxIndex() {
    return Math.max(0, count - perView());
  }

  function goTo(idx, announce = true) {
    current = Math.max(0, Math.min(
      idx < 0 ? maxIndex() : idx > maxIndex() ? 0 : idx,
      maxIndex()
    ));

    const cw = viewport.offsetWidth / perView();
    track.style.transform = `translateX(-${current * cw}px)`;

    dots.forEach((d, i) => {
      const active = i === current;
      d.classList.toggle('testimonials__dot--active', active);
      d.setAttribute('aria-current', String(active));
    });

    prevBtn.disabled = current === 0 && perView() < count;
    nextBtn.disabled = current >= maxIndex() && perView() < count;

    if (announce) {
      liveEl.textContent =
        `Showing testimonial ${current + 1} of ${count}: ${TESTIMONIALS[current].name}`;
    }
  }

  function next() { goTo(current >= maxIndex() ? 0 : current + 1); }
  function prev() { goTo(current <= 0 ? maxIndex() : current - 1); }

  function startAuto() {
    if (paused) return;
    stopAuto();
    autoTimer = setInterval(next, 4000);
  }

  function stopAuto() {
    clearInterval(autoTimer);
    autoTimer = null;
  }

  /* ── Events ────────────────────────────────────────────── */
  nextBtn.addEventListener('click', () => { next(); startAuto(); });
  prevBtn.addEventListener('click', () => { prev(); startAuto(); });

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      goTo(Number(dot.dataset.index));
      startAuto();
    });
  });

  /* Pause / Play button */
  pauseBtn.addEventListener('click', () => {
    paused = !paused;
    pauseBtn.setAttribute('aria-pressed', String(paused));
    pauseBtn.setAttribute('aria-label', paused ? 'Play auto-rotation' : 'Pause auto-rotation');
    paused ? stopAuto() : startAuto();
  });

  /* Keyboard arrow navigation when carousel is focused */
  target.querySelector('#testimonials-carousel').addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); next(); startAuto(); }
    if (e.key === 'ArrowLeft')  { e.preventDefault(); prev(); startAuto(); }
  });

  /* Pause on hover / focus */
  const carouselEl = target.querySelector('#testimonials-carousel');
  carouselEl.addEventListener('mouseenter', stopAuto);
  carouselEl.addEventListener('mouseleave', () => { if (!paused) startAuto(); });
  carouselEl.addEventListener('focusin',    stopAuto);
  carouselEl.addEventListener('focusout',   () => { if (!paused) startAuto(); });

  /* Touch swipe */
  let touchX = 0;
  viewport.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; stopAuto(); }, { passive: true });
  viewport.addEventListener('touchend',   (e) => {
    const dx = touchX - e.changedTouches[0].clientX;
    if (Math.abs(dx) > 40) dx > 0 ? next() : prev();
    if (!paused) startAuto();
  }, { passive: true });

  window.addEventListener('resize', () => goTo(current, false));

  /* ── Init ──────────────────────────────────────────────── */
  goTo(0, false);
  startAuto();
}
