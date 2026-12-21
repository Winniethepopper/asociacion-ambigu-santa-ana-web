/* Capa visual: profundidad, parallax y navegación. La carta funciona sin este archivo. */
(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let motionChoice = false;
  try { motionChoice = localStorage.getItem('santa-ana-motion') === 'on'; } catch { /* sin almacenamiento */ }
  const reduced = prefersReduced && !motionChoice;
  if (!reduced) document.documentElement.classList.add('motion-on');
  else {
    // El dispositivo pide menos movimiento: se respeta, pero se puede activar a mano
    const enable = document.createElement('button');
    enable.type = 'button';
    enable.className = 'motion-toggle';
    enable.textContent = '▶ Activar animaciones';
    enable.addEventListener('click', () => {
      try { localStorage.setItem('santa-ana-motion', 'on'); } catch { return; }
      window.location.reload();
    });
    document.body.append(enable);
  }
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
    if (reduced) return;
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

  const reviewsSection = document.getElementById('opiniones');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry], observer) => {
      if (!entry.isIntersecting) return;
      reviewsSection.classList.add('is-seen');
      observer.disconnect();
    }, { threshold: .15 }).observe(reviewsSection);
  } else reviewsSection.classList.add('is-seen');

  document.querySelectorAll('[data-review-step]').forEach(button => button.addEventListener('click', () => {
    const list = document.getElementById('reviewsList');
    const card = list.firstElementChild;
    if (card) list.scrollBy({ left: Number(button.dataset.reviewStep) * (card.offsetWidth + 22), behavior: reduced ? 'auto' : 'smooth' });
  }));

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
    right.querySelector('.hero-photo').style.cssText = photo.style.cssText;
    opening.querySelectorAll('.cover-blur').forEach(blur => { blur.style.backgroundImage = photo.style.backgroundImage; });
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
    if (reduced) return;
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

  if (reduced) { syncCover(); new MutationObserver(syncCover).observe(photo, { attributes: true }); return; }

  sticky.append(right);
  opening.classList.add('is-live');
  document.documentElement.classList.add('live3d');
  syncCover();
  new MutationObserver(syncCover).observe(photo, { attributes: true });

  // Todo lo demás entra en 3D según avanza el scroll
  const targets = '.section h2, .featured-heading h3, .menu-card, .specialty-grid .featured-card, .terrace-photo, .reviews-summary, .location-map, .location-details';
  function update3d() {
    const viewport = window.innerHeight;
    document.querySelectorAll(targets).forEach((element, index) => {
      const box = element.getBoundingClientRect();
      if (box.top > viewport * 1.3 || box.bottom < -viewport * .3) return;
      element.classList.add('d3');
      const delay = element.classList.contains('menu-card') ? (box.left / window.innerWidth) * 90 : 0;
      element.style.setProperty('--in', clamp((viewport - box.top - delay) / (viewport * .38)).toFixed(3));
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
  new MutationObserver(queueFrame).observe(document.getElementById('menuGrid'), { childList: true });
  window.addEventListener('load', measureOpening);
  document.fonts?.ready.then(measureOpening);
  measureOpening();
  update3d();

  // Carrusel de reseñas: avanza solo mientras nadie lo está leyendo
  const reviewList = document.getElementById('reviewsList');
  setInterval(() => {
    const box = reviewList.getBoundingClientRect();
    if (document.hidden || !box.height || box.top < 0 || box.bottom > window.innerHeight ||
        reviewList.matches(':hover') || reviewList.parentElement.contains(document.activeElement)) return;
    const atEnd = reviewList.scrollLeft + reviewList.clientWidth >= reviewList.scrollWidth - 8;
    reviewList.scrollTo({ left: atEnd ? 0 : reviewList.scrollLeft + reviewList.firstElementChild.offsetWidth + 22, behavior: 'smooth' });
  }, 7000);

  if (finePointer) {
    // Inclinación e iluminación de tarjetas (delegado: sirve también para tarjetas nuevas)
    let tilted = null;
    const release = () => {
      tilted?.style.removeProperty('--rx');
      tilted?.style.removeProperty('--ry');
      tilted = null;
    };
    document.addEventListener('pointermove', event => {
      const card = event.target.closest?.('.menu-card, .specialty-grid .featured-card, .review-item');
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
