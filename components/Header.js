export function renderHeader(targetSelector) {
  const target = document.querySelector(targetSelector);
  if (!target) return;

  target.innerHTML = `
    <!-- Overlay for mobile drawer -->
    <div class="header__overlay" id="nav-overlay" aria-hidden="true"></div>

    <!-- Mobile navigation drawer (slides from left) -->
    <nav
      class="header__drawer"
      id="nav-drawer"
      aria-label="Mobile navigation"
      aria-modal="true"
      role="dialog"
      hidden
    >
      <div class="header__drawer-top">
        <a href="/" class="header__logo" aria-label="FootwearPro home">
          <img src="assets/logo-icon.svg" alt="" class="header__logo-icon" width="28" height="32" />
          <span class="header__logo-text">FootwearPro</span>
        </a>
        <button
          class="header__drawer-close"
          id="drawer-close"
          aria-label="Close navigation menu"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2"
                  stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>

      <ul class="header__drawer-nav" role="list">
        <li><a href="#arrivals-root" class="header__drawer-link" aria-current="page">Shop</a></li>
        <li><a href="#arrivals-root" class="header__drawer-link">New Arrivals</a></li>
        <li><a href="#"              class="header__drawer-link">About</a></li>
      </ul>

      <div class="header__drawer-footer">
        <a href="#" class="header__drawer-login">Log In</a>
      </div>
    </nav>

    <!-- Main header bar -->
    <header class="header" id="site-header">
      <div class="header__inner">

        <!-- Logo -->
        <a href="/" class="header__logo" aria-label="FootwearPro home">
          <img src="assets/logo-icon.svg" alt="" class="header__logo-icon" width="28" height="32" />
          <span class="header__logo-text">FootwearPro</span>
        </a>

        <!-- Desktop nav -->
        <nav class="header__nav" aria-label="Main navigation">
          <a href="#arrivals-root" class="header__nav-link" aria-current="page">Shop</a>
          <a href="#arrivals-root" class="header__nav-link">New Arrivals</a>
          <a href="#"              class="header__nav-link">About</a>
        </nav>

        <!-- Actions -->
        <div class="header__actions">
          <button class="header__cart" aria-label="Cart, 3 items">
            <img src="assets/cart-icon.svg" alt="" class="header__cart-icon" width="20" height="20" />
            <span class="header__cart-badge" aria-hidden="true">3</span>
          </button>
          <a href="#" class="header__login">Log In</a>

          <!-- Hamburger (mobile/tablet only) -->
          <button
            class="header__hamburger"
            id="nav-toggle"
            aria-expanded="false"
            aria-controls="nav-drawer"
            aria-label="Open navigation menu"
          >
            <span class="header__bar"></span>
            <span class="header__bar"></span>
            <span class="header__bar"></span>
          </button>
        </div>

      </div>
    </header>
  `;

  /* ── Scroll: add .is-scrolled ──────────────────────────── */
  const headerEl = target.querySelector('.header');
  const scrollThreshold = 8;

  function onScroll() {
    headerEl.classList.toggle('is-scrolled', window.scrollY > scrollThreshold);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── Drawer ────────────────────────────────────────────── */
  const toggle   = target.querySelector('#nav-toggle');
  const drawer   = target.querySelector('#nav-drawer');
  const overlay  = target.querySelector('#nav-overlay');
  const closeBtn = target.querySelector('#drawer-close');

  function openDrawer() {
    drawer.removeAttribute('hidden');
    // rAF so `hidden` removal renders before transition
    requestAnimationFrame(() => {
      drawer.classList.add('is-open');
      overlay.classList.add('is-visible');
      overlay.removeAttribute('aria-hidden');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    });
  }

  function closeDrawer() {
    drawer.classList.remove('is-open');
    overlay.classList.remove('is-visible');
    overlay.setAttribute('aria-hidden', 'true');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';

    // Re-hide after transition ends
    drawer.addEventListener('transitionend', () => {
      if (!drawer.classList.contains('is-open')) {
        drawer.setAttribute('hidden', '');
      }
    }, { once: true });

    toggle.focus();
  }

  toggle.addEventListener('click', openDrawer);
  closeBtn.addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);

  /* Escape key closes drawer */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      closeDrawer();
    }
  });

  /* ── Focus trap inside open drawer ────────────────────── */
  drawer.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab' || !drawer.classList.contains('is-open')) return;

    const focusable = Array.from(
      drawer.querySelectorAll(
        'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])'
      )
    ).filter(el => !el.closest('[hidden]'));

    const first = focusable[0];
    const last  = focusable[focusable.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === first) { e.preventDefault(); last.focus(); }
    } else {
      if (document.activeElement === last)  { e.preventDefault(); first.focus(); }
    }
  });

  /* Close drawer when a drawer link is clicked */
  drawer.querySelectorAll('.header__drawer-link').forEach(link => {
    link.addEventListener('click', closeDrawer);
  });
}
