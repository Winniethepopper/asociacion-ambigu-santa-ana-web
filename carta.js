/* Carta: marca en las pestañas la categoría que se está leyendo. La carta funciona sin este archivo:
   las pestañas son enlaces normales a cada categoría. */
(() => {
  const nav = document.getElementById('categoryNav');
  const grid = document.getElementById('menuGrid');
  const cartaLink = document.querySelector('.desktop-nav a[href="#carta"]');
  let sections = [], links = [], current = -1, picked = -1, queued = false;

  function update() {
    queued = false;
    const line = window.innerHeight * .4;
    let index = 0;
    sections.forEach((section, i) => { if (section.getBoundingClientRect().top <= line) index = i; });
    const box = grid.getBoundingClientRect();
    const inside = box.top < line && box.bottom > line;
    if (!inside) index = box.top >= line ? 0 : sections.length - 1;
    // El enlace «Carta» del menú muestra, discretamente, la categoría que se está viendo
    if (inside && sections[index]) cartaLink.dataset.ctx = sections[index].dataset.category;
    else delete cartaLink.dataset.ctx;
    // Dos categorías en la misma fila: manda la que se ha pulsado y, si no, la primera
    const top = i => Math.round(sections[i].getBoundingClientRect().top);
    if (sections[index]) {
      if (sections[picked] && top(picked) === top(index)) index = picked;
      else while (index > 0 && top(index - 1) === top(index)) index -= 1;
    }
    if (index === current) return;
    current = index;
    links.forEach((link, i) => {
      if (i === index) {
        link.setAttribute('aria-current', 'true');
        nav.scrollTo({ left: link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2, behavior: 'smooth' });
      } else link.removeAttribute('aria-current');
    });
  }
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };

  function collect() {
    sections = [...grid.querySelectorAll('.slate-cat')];
    links = [...nav.querySelectorAll('a')];
    current = picked = -1;
    update();
  }
  nav.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (link) { picked = links.indexOf(link); queue(); }
  });
  document.addEventListener('carta:render', collect);
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  collect();
})();
