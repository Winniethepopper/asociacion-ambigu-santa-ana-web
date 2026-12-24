/* Capa visual: profundidad, parallax y navegación. La carta funciona sin este archivo. */
(() => {
  document.documentElement.classList.add('motion-on');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const topbar = document.querySelector('.topbar');
  const navLinks = [...document.querySelectorAll('.desktop-nav a, .mobile-nav a, .mobile-bottom-nav a[href^="#"]')];
  const sections = ['inicio', 'carta', 'especialidades', 'espacio', 'opiniones', 'ubicacion', 'contacto']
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
    if (['comedor', 'terraza'].includes(current)) current = 'espacio';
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
      const format = value => value.toLocaleString('es-ES', { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: 'always' });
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
    distance = window.innerHeight * .9;
    const extra = Math.max(0, inner.scrollHeight - sticky.clientHeight + 84);
    opening.style.height = `${sticky.clientHeight + distance + extra}px`;
    updateOpening();
  }

  document.querySelector('[data-open-doors]').addEventListener('click', event => {
    event.preventDefault();
    window.scrollTo({ top: distance + 2, behavior: 'smooth' });
  });

  // Carta completa: cada producto abre su ficha (lo gestiona script.js)
  const ribbon = document.getElementById('ribbonTrack');
  const fillRibbon = () => {
    const names = [...document.querySelectorAll('.board-name')].map(element => element.textContent);
    ribbon.textContent = names.concat(names).join('  ✦  ');
  };
  fillRibbon();
  new MutationObserver(() => { fillRibbon(); measureOpening(); }).observe(document.getElementById('boardList'), { childList: true });

  sticky.append(right);
  opening.classList.add('is-live');
  document.documentElement.classList.add('live3d');
  syncCover();
  watchCover();

  // Todo lo demás entra en 3D según avanza el scroll
  const targets = '.section h2, .featured-heading h3, .specialty-grid .featured-card, .terrace-photo, .reviews-summary, .location-map, .location-details';
  function update3d() {
    const viewport = window.innerHeight;
    document.querySelectorAll(targets).forEach((element, index) => {
      const box = element.getBoundingClientRect();
      if (box.top > viewport * 1.3 || box.bottom < -viewport * .3) return;
      element.classList.add('d3');
      element.style.setProperty('--in', clamp((viewport - box.top) / (viewport * .38)).toFixed(3));
      element.style.setProperty('--dir', index % 2 ? 1 : -1);
    });
    const band = ribbon.parentElement.getBoundingClientRect();
    if (band.top < viewport && band.bottom > 0) ribbon.style.setProperty('--slide', ((viewport - band.top) * .7).toFixed(0));
  }
  let frameQueued = false;
  const queueFrame = () => {
    if (frameQueued) return;
    frameQueued = true;
    requestAnimationFrame(() => { frameQueued = false; updateOpening(); update3d(); });
  };
  window.addEventListener('scroll', queueFrame, { passive: true });
  window.addEventListener('resize', () => { measureOpening(); queueFrame(); });
  window.addEventListener('load', measureOpening);
  document.fonts?.ready.then(measureOpening);
  measureOpening();
  update3d();

  if (finePointer) {
    // Inclinación e iluminación de tarjetas (delegado: sirve también para tarjetas nuevas)
    let tilted = null;
    const release = () => {
      tilted?.style.removeProperty('--rx');
      tilted?.style.removeProperty('--ry');
      tilted = null;
    };
    document.addEventListener('pointermove', event => {
      const card = event.target.closest?.('.specialty-grid .featured-card, .review-item');
      if (card !== tilted) release();
      if (!card) return;
      tilted = card;
      const box = card.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width;
      const y = (event.clientY - box.top) / box.height;
      card.style.setProperty('--mx', `${x * 100}%`);
      card.style.setProperty('--my', `${y * 100}%`);
      card.style.setProperty('--rx', `${(.5 - y) * 6}deg`);
      card.style.setProperty('--ry', `${(x - .5) * 7}deg`);
    }, { passive: true });
  }
})();
