export function renderAssociation(t) {
  const a = t.association;
  const list = items => items.map(item => `<li class="expand-list__item">${item}</li>`).join('');
  const rows = a.info.map(([label, value]) => `<tr><th scope="row">${label}</th><td>${value}</td></tr>`).join('');
  return `
    <section class="hero hero--page">
      <div class="hero__bg" style="background-image: url('${import.meta.env.BASE_URL}image/Beadsgraphy/beadsgraphy-02.jpeg');"></div>
      <div class="hero__overlay"></div>
      <div class="hero__content"><h1 class="hero__title heading-jp">${a.heroTitle}</h1><div class="hero__divider"></div><p class="hero__lead">${a.heroLead}</p></div>
    </section>
    <section class="section"><div class="container container--narrow">
      <div class="section__header fade-in"><h2 class="heading-2 heading-jp">${a.aboutTitle}</h2><hr class="divider divider--center" /></div>
      <div class="prose fade-in"><p class="prose__paragraph">${a.about}</p></div>
    </div></section>
    <section class="section section--alt"><div class="container container--narrow">
      <div class="section__header fade-in"><h2 class="heading-2 heading-jp">${a.scenesTitle}</h2><hr class="divider divider--center" /></div>
      <ul class="expand-list fade-in">${list(a.scenes)}</ul>
    </div></section>
    <section class="section"><div class="container">
      <div class="section__header fade-in"><h2 class="heading-2 heading-jp">${a.coursesTitle}</h2><hr class="divider divider--center" /></div>
      <div class="feature-grid">
        <article class="feature-card association-course fade-in"><h3 class="feature-card__title">${a.designerTitle}</h3><hr class="divider" />
          <p class="text-body">${a.designerTime}<br>${a.designerPrice}</p><ul class="expand-list">${list(a.designerParts)}</ul>
          <p class="text-body">${a.designerIncluded}</p><p class="text-body">${a.designerOnline}</p><p class="text-body">${a.designerAfter}</p>
        </article>
        <article class="feature-card association-course fade-in"><h3 class="feature-card__title">${a.creatorTitle}</h3><hr class="divider" />
          <p class="text-body">${a.creatorTime}<br>${a.creatorPrice}</p><ul class="expand-list">${list(a.creatorParts)}</ul>
          <p class="text-body">${a.creatorIncluded}</p><p class="text-body">${a.creatorSupport}</p><p class="text-body">${a.creatorAfter}</p><p class="text-body">${a.creatorDiscount}</p>
        </article>
      </div>
      <div class="association-benefits text-center fade-in"><h3 class="feature-card__title">${a.memberTitle}</h3><ul class="expand-list">${list(a.memberBenefits)}</ul></div>
      <p class="association-note text-body">${a.courseNote}</p>
    </div></section>
    <section class="section section--alt"><div class="container container--narrow text-center fade-in">
      <h2 class="heading-2 heading-jp">${a.workshopTitle}</h2><hr class="divider divider--center" />
      <p class="text-body">${a.workshopAudience}</p><p class="text-body">${a.workshopDetails}</p><p class="text-body">${a.workshopArea}</p>
    </div></section>
    <section class="section"><div class="container container--narrow">
      <div class="section__header fade-in"><h2 class="heading-2 heading-jp">${a.infoTitle}</h2><hr class="divider divider--center" /></div>
      <table class="association-info fade-in"><tbody>${rows}</tbody></table>
    </div></section>
    <section class="section section--dark"><div class="container container--narrow text-center fade-in"><a href="#/contact" class="cta-btn">${a.cta}</a></div></section>
  `;
}
