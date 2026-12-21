/* Capa visual: profundidad, parallax y navegación. La carta funciona sin este archivo. */
(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const topbar = document.querySelector('.topbar');
  const hero = document.querySelector('.hero');
  const stage = document.querySelector('.hero-stage');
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

  // Los platos flotantes de la portada llevan a su producto en la carta
  document.querySelectorAll('[data-plate]').forEach(plate => plate.addEventListener('click', event => {
    const card = [...document.querySelectorAll('.menu-card')].find(item => item.dataset.productId === plate.dataset.plate);
    if (!card) return;
    event.preventDefault();
    card.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    card.querySelector('button').focus({ preventScroll: true });
  }));

  if (reduced) return;

  if (finePointer) {
    hero.addEventListener('pointermove', event => {
      const x = event.clientX / window.innerWidth - .5;
      const y = event.clientY / window.innerHeight - .5;
      stage.style.setProperty('--px', x.toFixed(3));
      stage.style.setProperty('--py', y.toFixed(3));
      stage.style.setProperty('--rx', `${(-y * 7).toFixed(2)}deg`);
      stage.style.setProperty('--ry', `${(x * 10).toFixed(2)}deg`);
      hero.style.setProperty('--lx', `${(x + .5) * 100}%`);
      hero.style.setProperty('--ly', `${(y + .5) * 100}%`);
    });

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

  // Ascuas en la portada: canvas ligero, solo mientras se ve
  const canvas = document.getElementById('heroEmbers');
  const context = canvas.getContext('2d');
  if (!context) return;
  const count = window.innerWidth < 700 ? 22 : 55;
  const embers = Array.from({ length: count }, () => ({
    x: Math.random(), y: Math.random(), z: Math.random() * .85 + .15, phase: Math.random() * 6.3
  }));
  let width = 0;
  let height = 0;
  let frame = 0;
  let visible = true;
  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  };
  const draw = time => {
    context.clearRect(0, 0, width, height);
    embers.forEach(ember => {
      ember.y -= .00045 * ember.z;
      if (ember.y < -.02) { ember.y = 1.02; ember.x = Math.random(); }
      const x = ember.x * width + Math.sin(time / 1700 + ember.phase) * 18 * ember.z;
      context.fillStyle = `rgba(240, 170, 90, ${.12 + ember.z * .42})`;
      context.beginPath();
      context.arc(x, ember.y * height, ember.z * 2.3, 0, Math.PI * 2);
      context.fill();
    });
    frame = requestAnimationFrame(draw);
  };
  const update = () => {
    cancelAnimationFrame(frame);
    if (visible && !document.hidden) frame = requestAnimationFrame(draw);
  };
  resize();
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', update);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }).observe(hero);
  }
  update();
})();
