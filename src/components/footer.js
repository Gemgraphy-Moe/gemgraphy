/**
 * Footer Component
 */
export function renderFooter(t) {
    return `
    <div class="container">
      <div class="footer__inner">
        <div>
          <div class="footer__brand">Gemgraphy</div>
          <p class="footer__desc">${t.footer.desc}</p>
          <div class="footer__social">
            <a href="https://www.instagram.com/moe_kusaba_/" class="footer__social-link" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6">
                <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                <circle cx="12" cy="12" r="4.5" />
                <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>
        </div>
        <div>
          <div class="footer__heading">${t.footer.navHeading}</div>
          <a href="#/" class="footer__link">${t.nav.home}</a>
          <a href="#/soshoku-sho" class="footer__link">${t.nav.soshokuSho}</a>
          <a href="#/gemgraphy" class="footer__link">${t.nav.gemgraphy}</a>
          <a href="#/beadsgraphy" class="footer__link">${t.nav.beadsgraphy}</a>
          <a href="#/association" class="footer__link">${t.nav.association}</a>
          <a href="#/gallery" class="footer__link">${t.nav.gallery}</a>
        </div>
        <div>
          <div class="footer__heading">${t.footer.contactHeading}</div>
          <a href="#/contact" class="footer__link">${t.nav.contact}</a>
          <a href="mailto:${t.footer.email}" class="footer__link">${t.footer.email}</a>
        </div>
      </div>
      <div class="footer__bottom">
        <span class="footer__copyright">${t.footer.copyright}</span>
      </div>
    </div>
  `;
}
