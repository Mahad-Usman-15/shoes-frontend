const SOCIAL = [
  {
    label: 'Visit our website',
    icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="10" stroke="#94a3b8" stroke-width="2"/>
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"
            stroke="#94a3b8" stroke-width="2"/>
    </svg>`,
  },
  {
    label: 'Follow us on Twitter / X',
    icon: `<svg width="15" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M4 4l16 16M4 20L20 4" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
  },
  {
    label: 'Follow us on Instagram',
    icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="20" height="20" rx="5" stroke="#94a3b8" stroke-width="2"/>
      <circle cx="12" cy="12" r="5" stroke="#94a3b8" stroke-width="2"/>
      <circle cx="17.5" cy="6.5" r="1.5" fill="#94a3b8"/>
    </svg>`,
  },
];

export function renderFooter(targetSelector) {
  const target = document.querySelector(targetSelector);
  if (!target) return;

  const socialLinks = SOCIAL.map(s => `
    <a href="#" class="footer__social-link" aria-label="${s.label}">${s.icon}</a>
  `).join('');

  target.innerHTML = `
    <footer class="footer" aria-label="Site footer">
      <div class="footer__main">

        <!-- Brand column -->
        <div class="footer__col footer__col--brand">
          <a href="/" class="footer__logo" aria-label="FootwearPro home">
            <img src="assets/logo-icon.svg" alt="" class="footer__logo-icon" width="28" height="32" />
            <span class="footer__logo-text">FootwearPro</span>
          </a>
          <p class="footer__tagline">
            Redefining human movement through innovative design and sustainable
            engineering. Born in the city, built for the world.
          </p>
          <div class="footer__social" aria-label="Social media links">
            ${socialLinks}
          </div>
        </div>

        <!-- Quick Links -->
        <div class="footer__col">
          <h3 class="footer__col-heading" id="footer-links-heading">Quick Links</h3>
          <ul class="footer__list" aria-labelledby="footer-links-heading">
            <li><a href="#arrivals-root" class="footer__list-link">Shop All</a></li>
            <li><a href="#arrivals-root" class="footer__list-link">New Releases</a></li>
            <li><a href="#arrivals-root" class="footer__list-link">Best Sellers</a></li>
            <li><a href="#"             class="footer__list-link">Sale</a></li>
          </ul>
        </div>

        <!-- Support -->
        <div class="footer__col">
          <h3 class="footer__col-heading" id="footer-support-heading">Support</h3>
          <ul class="footer__list" aria-labelledby="footer-support-heading">
            <li><a href="#" class="footer__list-link">Size Guide</a></li>
            <li><a href="#" class="footer__list-link">Shipping Policy</a></li>
            <li><a href="#" class="footer__list-link">Returns &amp; Exchanges</a></li>
            <li><a href="#" class="footer__list-link">Contact Us</a></li>
          </ul>
        </div>

        <!-- Newsletter -->
        <div class="footer__col">
          <h3 class="footer__col-heading" id="footer-newsletter-heading">Newsletter</h3>
          <p class="footer__newsletter-desc" id="newsletter-desc">
            Join the inner circle and get 15% off your first order.
          </p>
          <form
            class="footer__form"
            aria-labelledby="footer-newsletter-heading"
            onsubmit="return false;"
            novalidate
          >
            <label for="footer-email" class="sr-only">Email address</label>
            <input
              id="footer-email"
              class="footer__input"
              type="email"
              placeholder="Your email address"
              aria-describedby="newsletter-desc"
              autocomplete="email"
              required
            />
            <button class="footer__subscribe" type="submit">Subscribe</button>
          </form>
        </div>

      </div>

      <!-- Bottom bar -->
      <div class="footer__bottom-inner">
        <small class="footer__copyright">
          &copy; 2024 FootwearPro International. All Rights Reserved.
        </small>
        <nav class="footer__legal" aria-label="Legal links">
          <a href="#" class="footer__legal-link">Privacy Policy</a>
          <a href="#" class="footer__legal-link">Terms of Service</a>
        </nav>
      </div>
    </footer>
  `;
}
