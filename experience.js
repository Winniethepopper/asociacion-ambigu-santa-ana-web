/* Capa visual: profundidad, parallax y navegación. La carta funciona sin este archivo. */
(() => {
  document.documentElement.classList.add('motion-on');
  const topbar = document.querySelector('.topbar');
  const navLinks = [...document.querySelectorAll('.desktop-nav a, .mobile-nav a, .mobile-bottom-nav a[href^="#"]')];
  const sections = ['inicio', 'carta', 'espacio', 'opiniones', 'ubicacion', 'contacto']
    .map(id => document.getElementById(id));
  const galleryImages = [...document.querySelectorAll('.terrace-photo .photo-trigger > img')];
  let queued = false;

  function onScroll() {
    queued = false;
    topbar.classList.toggle('is-solid', window.scrollY > 24);
    const line = window.innerHeight * .4;
    // #inicio envuelve toda la página: gana la última sección que ya ha pasado la línea
    let current = 'inicio';
    sections.slice(1).forEach(section => {
      if (!section.hidden && section.getBoundingClientRect().top <= line) current = section.id;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = 'contacto';
    navLinks.forEach(link => {
      if (link.getAttribute('href') === `#${current}`) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    galleryImages.forEach(image => {
      const box = image.parentElement.getBoundingClientRect();
      if (box.bottom < 0 || box.top > window.innerHeight) return;
      const progress = (box.top + box.height / 2 - window.innerHeight / 2) / window.innerHeight;
      const limit = box.height * .065;
      image.style.setProperty('--shift', `${Math.max(-limit, Math.min(limit, progress * -limit * 2))}px`);
    });
  }
  const queueScroll = () => {
    if (!queued) { queued = true; requestAnimationFrame(onScroll); }
  };
  window.addEventListener('scroll', queueScroll, { passive: true });
  window.addEventListener('resize', queueScroll);
  onScroll();

  // Contadores: suben de 0 al valor mostrado la primera vez que se ven
  function countUp() {
    [['reviewsCount', 0, 0], ['viewsCount', 0, 0], ['reviewsAverage', 1, 1]].forEach(([id, min, decimals]) => {
      const element = document.getElementById(id);
      // Con datos en directo de Google, script.js ya anima el número: aquí se pisarían
      if (googleLive && id !== 'viewsCount') return;
      const target = parseFloat(element.textContent.replace(/\./g, '').replace(',', '.'));
      if (!Number.isFinite(target) || target <= 0) return;
      const prefix = id === 'viewsCount' ? '+' : '';
      const format = value => prefix + value.toLocaleString('es-ES', { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: 'always' });
      const start = performance.now();
      const step = now => {
        if (googleLive && id !== 'viewsCount') return;
        const t = Math.min(1, (now - start) / 1400);
        element.textContent = format(target * (1 - Math.pow(1 - t, 3)));
        if (t < 1) requestAnimationFrame(step); else element.textContent = format(target);
      };
      requestAnimationFrame(step);
    });
  }
  const reviewsSection = document.getElementById('opiniones');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry], observer) => {
      if (!entry.isIntersecting) return;
      reviewsSection.classList.add('is-seen');
      countUp();
      observer.disconnect();
    }, { threshold: .15 }).observe(reviewsSection);
  } else reviewsSection.classList.add('is-seen');

  // En móvil, tocar las reseñas las detiene unos segundos para poder leerlas
  const carousel = document.getElementById('reviewsCarousel');
  let resume = 0;
  carousel.addEventListener('pointerdown', () => {
    carousel.classList.add('is-held');
    clearTimeout(resume);
    resume = setTimeout(() => { if (!carousel.querySelector('.review-item.open')) carousel.classList.remove('is-held'); }, 9000);
  }, { passive: true });

  // La portada de la derecha es una copia de la izquierda
  const opening = document.querySelector('.opening');
  const sticky = opening.querySelector('.opening-sticky');
  const inner = opening.querySelector('.board-inner');
  const left = opening.querySelector('.door-left');
  const photo = document.getElementById('heroPhoto');
  const right = left.cloneNode(true);
  right.className = 'door door-right';
  right.setAttribute('aria-hidden', 'true');
  right.inert = true;
  right.querySelectorAll('[id]').forEach(element => element.removeAttribute('id'));
  const syncCover = () => {
    // Textos, logo o foto pueden cambiar al publicar: la copia se rehace
    const face = left.firstElementChild.cloneNode(true);
    face.querySelectorAll('[id]').forEach(element => {
      if (element.classList.contains('hero-photo')) element.style.cssText = photo.style.cssText;
      element.removeAttribute('id');
    });
    right.replaceChildren(face);
    opening.querySelectorAll('.cover-blur').forEach(blur => { blur.style.backgroundImage = photo.style.backgroundImage; });
  };
  const watchCover = () => {
    let waiting = false;
    new MutationObserver(records => {
      if (waiting || records.every(record => record.target === left || record.target.classList?.contains('cover-blur'))) return;
      waiting = true;
      requestAnimationFrame(() => { waiting = false; syncCover(); });
    }).observe(left, { attributes: true, childList: true, characterData: true, subtree: true });
  };
  const clamp = value => Math.min(1, Math.max(0, value));
  let distance = 1;
  function updateOpening() {
    if (!opening.classList.contains('is-live')) return;
    const scrolled = Math.max(0, -opening.getBoundingClientRect().top);
    const open = clamp(scrolled / distance);
    const extra = Math.max(0, inner.scrollHeight - sticky.clientHeight + 84);
    opening.style.setProperty('--o', (open * open * (3 - 2 * open)).toFixed(4));
    opening.style.setProperty('--lift', Math.min(extra, Math.max(0, scrolled - distance)).toFixed(0));
    opening.classList.toggle('is-open', open >= .999);
    left.inert = open > .6;
    opening.querySelector('.board').inert = open < .5;
  }
  function measureOpening() {
    if (!opening.classList.contains('is-live')) return;
    distance = window.innerHeight * .75;
    const extra = Math.max(0, inner.scrollHeight - sticky.clientHeight + 84);
    // Un tramo extra para ver la selección con las puertas ya abiertas
    opening.style.height = `${sticky.clientHeight + distance + extra + window.innerHeight * .25}px`;
    updateOpening();
  }

  new MutationObserver(measureOpening).observe(document.getElementById('boardList'), { childList: true });

  sticky.append(right);
  opening.classList.add('is-live');
  document.documentElement.classList.add('live3d');
  syncCover();
  watchCover();

  let frameQueued = false;
  const queueFrame = () => {
    if (frameQueued) return;
    frameQueued = true;
    requestAnimationFrame(() => { frameQueued = false; updateOpening(); });
  };
  window.addEventListener('scroll', queueFrame, { passive: true });
  window.addEventListener('resize', () => { measureOpening(); queueFrame(); });
  window.addEventListener('load', measureOpening);
  document.fonts?.ready.then(measureOpening);
  measureOpening();

  // Aparición: cada bloque entra una sola vez, con un gesto corto. Si algo falla, todo queda visible.
  if (!('IntersectionObserver' in window)) return;
  const shownCategories = new Set();
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    observer.unobserve(entry.target);
    entry.target.classList.add('in');
    if (entry.target.dataset.category) shownCategories.add(entry.target.dataset.category);
  }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.menu-intro, .space-intro, .terrace-heading, .terrace-photo, .reviews-panel, .location-copy, .location-details, .location-map').forEach(element => {
    element.classList.add('reveal');
    observer.observe(element);
  });
  // Al buscar o publicar se repinta la carta: lo que ya se había visto no vuelve a animarse
  const watchCategories = () => document.querySelectorAll('.slate-cat').forEach(category => {
    if (shownCategories.has(category.dataset.category)) return category.classList.add('seen');
    category.classList.add('chalk');
    observer.observe(category);
  });
  document.addEventListener('carta:render', watchCategories);
  watchCategories();
})();
