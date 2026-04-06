const SHOE_IMAGE = 'https://www.figma.com/api/mcp/asset/3d09bb2e-7042-4ba3-9bb4-2b3669b8a1f8';

const SPARK_ICON = `
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="#256af4"/>
  </svg>`;

const BADGE_ICON = `
  <svg width="38" height="37" viewBox="0 0 38 37" fill="none" aria-hidden="true" focusable="false">
    <rect width="38" height="37" rx="8" fill="rgba(37,106,244,0.12)"/>
    <path d="M14 19l3 3 7-7" stroke="#256af4" stroke-width="2.2"
          stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;

export function renderHero(targetSelector) {
  const target = document.querySelector(targetSelector);
  if (!target) return;

  target.innerHTML = `
    <section class="hero" aria-labelledby="hero-heading">
      <div class="hero__inner">

        <!-- Left: copy -->
        <div class="hero__copy">
          <div class="hero__badge" role="note">
            ${SPARK_ICON}
            <span class="hero__badge-text">Limited Edition Available</span>
          </div>

          <h1 class="hero__heading" id="hero-heading">
            Step Into the
            <span class="hero__heading-blue">Future</span>
          </h1>

          <p class="hero__sub">
            Experience the pinnacle of performance and style with our latest
            high-end collection. Engineered for comfort, designed for the streets.
          </p>

          <div class="hero__ctas">
            <a href="#arrivals-root" class="hero__btn hero__btn--primary">
              Shop Now
            </a>
            <a href="#" class="hero__btn hero__btn--outline">
              View Lookbook
            </a>
          </div>
        </div>

        <!-- Right: product visual -->
        <div class="hero__visual" aria-hidden="true">
          <div class="hero__glow"></div>

          <div class="hero__shoe-card">
            <img
              src="${SHOE_IMAGE}"
              alt="FootwearPro high-end sneaker — featured product"
              class="hero__shoe-img"
              width="448"
              height="448"
              loading="eager"
              fetchpriority="high"
            />
          </div>

          <div class="hero__trust" role="note" aria-hidden="false">
            ${BADGE_ICON}
            <div class="hero__trust-text">
              <span class="hero__trust-label">Trusted by</span>
              <span class="hero__trust-value">50k+ Runners</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  `;
}
