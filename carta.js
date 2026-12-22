/* Carta digital: en escritorio el scroll vertical recorre las categorías en horizontal y, al llegar
   a la última, la página sigue hacia abajo. En móvil y pantallas bajas es un deslizamiento lateral
   nativo (swipe) y el scroll vertical continúa libre. Un solo listener de scroll, sin lecturas por frame
   salvo la posición del contenedor. */
(() => {
  const stage = document.getElementById('cartaStage');
  const track = document.getElementById('menuGrid');
  const tabs = document.getElementById('categoryNav');
  const sticky = stage.firstElementChild;
  const line = stage.querySelector('.carta-line b');
  const counter = document.getElementById('cartaIndex');
  const hint = document.getElementById('cartaHint');
  const cartaLink = document.querySelector('.desktop-nav a[href="#carta"]');
  const lowHeight = window.matchMedia('(max-width: 900px), (max-height: 520px)');
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  let panels = [], n = 0, pinned = false, len = 600, p = -1, current = -1, queued = false, moved = false;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = t => t * t * (3 - 2 * t);

  function measure() {
    panels = [...track.querySelectorAll('.carta-panel')];
    n = panels.length;
    stage.hidden = n === 0;
    stage.classList.toggle('carta-calm', calm.matches);
    pinned = n > 1 && !lowHeight.matches;
    stage.classList.toggle('is-pinned', pinned);
    track.style.transform = '';
    panels.forEach(panel => panel.classList.remove('tight'));
    if (pinned) {
      len = Math.max(480, window.innerHeight * .8);
      stage.style.height = `${window.innerHeight + (n - 1) * len + len * .3}px`;
      const room = sticky.clientHeight - tabs.parentElement.offsetHeight - 70;
      panels.forEach(panel => panel.classList.toggle('tight', panel.querySelector('.panel-items').scrollHeight + panel.querySelector('.panel-head').offsetHeight + 70 > room));
    } else stage.style.height = '';
    hint.textContent = pinned ? 'sigue bajando →' : '← desliza →';
    current = -1; p = -1;
    update();
  }

  function position() {
    if (!pinned) return track.clientWidth ? track.scrollLeft / track.clientWidth : 0;
    // Cada categoría se queda un instante quieta para poder leerla; después se desliza a la siguiente
    const t = clamp(-stage.getBoundingClientRect().top / len, 0, n - 1);
    const i = Math.min(n - 2, Math.floor(t));
    return i + smooth(clamp((t - i - .18) / .64));
  }

  function update() {
    queued = false;
    if (!n) return;
    const next = position();
    if (Math.abs(next - p) > .0004) {
      p = next;
      if (pinned) track.style.transform = `translate3d(${(-p * track.clientWidth).toFixed(1)}px,0,0)`;
      panels.forEach((panel, i) => {
        const d = i - p, v = Math.max(0, 1 - Math.abs(d));
        panel.style.setProperty('--d', d.toFixed(3));
        panel.style.setProperty('--v', v.toFixed(3));
        if (pinned) panel.inert = v < .5; else panel.inert = false;
      });
      line.style.setProperty('--fill', ((p + 1) / n).toFixed(3));
      if (p > .05 && !moved) { moved = true; hint.classList.add('gone'); }
    }
    const index = clamp(Math.round(p), 0, n - 1);
    if (index !== current) {
      current = index;
      counter.textContent = `${index + 1} / ${n}`;
      tabs.querySelectorAll('.category-btn').forEach((button, i) => {
        if (i === index) {
          button.setAttribute('aria-current', 'true');
          tabs.scrollTo({ left: button.offsetLeft - (tabs.clientWidth - button.offsetWidth) / 2, behavior: 'smooth' });
        } else button.removeAttribute('aria-current');
      });
    }
    const box = stage.getBoundingClientRect();
    const inside = box.top < window.innerHeight * .3 && box.bottom > window.innerHeight * .3;
    // El enlace «Carta» del menú muestra, discretamente, la categoría que se está viendo
    if (inside && panels[current]) cartaLink.dataset.ctx = panels[current].dataset.category;
    else delete cartaLink.dataset.ctx;
  }

  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };

  function go(index, smoothly = true) {
    index = clamp(index, 0, n - 1);
    if (pinned) {
      const top = stage.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + (index + .05) * len, behavior: smoothly ? 'smooth' : 'auto' });
    } else track.scrollTo({ left: index * track.clientWidth, behavior: smoothly ? 'smooth' : 'auto' });
  }

  tabs.addEventListener('click', event => {
    const button = event.target.closest('.category-btn');
    if (button) go(Number(button.dataset.index));
  });
  // Flechas del teclado sobre las pestañas
  tabs.addEventListener('keydown', event => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const next = clamp(current + (event.key === 'ArrowRight' ? 1 : -1), 0, n - 1);
    go(next);
    tabs.querySelectorAll('.category-btn')[next]?.focus({ preventScroll: true });
  });
  sticky.addEventListener('scroll', () => { sticky.scrollLeft = 0; sticky.scrollTop = 0; }, { passive: true });
  window.addEventListener('scroll', queue, { passive: true });
  track.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', measure);
  lowHeight.addEventListener('change', measure);
  calm.addEventListener('change', measure);
  document.addEventListener('carta:render', measure);
  window.addEventListener('load', measure);
  document.fonts?.ready.then(measure);

  // Desde «Ver en carta» o el listado: lleva a la categoría del producto
  window.cartaReveal = element => {
    const panel = element.closest('.carta-panel');
    if (!panel) return;
    go(panels.indexOf(panel), false);
    requestAnimationFrame(() => {
      if (!pinned) {
        window.scrollTo({ top: stage.getBoundingClientRect().top + window.scrollY - 120, behavior: 'smooth' });
        element.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    });
  };
  measure();
})();
