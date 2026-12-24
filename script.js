const menuItems = [
  { name: 'Aceite y tomate', category: 'Tostadas', price: 1.5, desc: 'Pan tostado con aceite y tomate.', image: 'tostada-aceite-tomate.jpg' },
  { name: 'Mantequilla', category: 'Tostadas', price: 1.5, desc: 'Pan tostado con mantequilla.', image: 'tostada-mantequilla.jpg' },
  { name: 'Mantequilla y mermelada', category: 'Tostadas', price: 1.6, desc: 'Pan tostado con mantequilla y mermelada.', image: 'tostada-mermelada.jpg' },
  { name: 'Sobrasada', category: 'Tostadas', price: 1.7, desc: 'Pan tostado con sobrasada.', image: 'tostada-sobrasada.jpg' },
  { name: 'Paté', category: 'Tostadas', price: 1.7, desc: 'Pan tostado con paté.', image: 'tostada-pate.jpg' },
  { name: 'Gratinada de jamón serrano y queso', category: 'Tostadas', price: 2.5, desc: 'Tostada gratinada con jamón serrano y queso.', image: 'tostada-jamon-serrano-queso.jpg' },
  { name: 'Gratinada de jamón de York y queso', category: 'Tostadas', price: 2.5, desc: 'Tostada gratinada con jamón de York y queso.', image: 'tostada-york-queso.jpg' },
  { name: 'Gratinada de pechuga de pavo y queso', category: 'Tostadas', price: 2.3, desc: 'Tostada gratinada con pechuga de pavo y queso.', image: 'tostada-pechuga-pavo-queso.jpg' },
  { name: 'Gratinada de sobrasada y queso', category: 'Tostadas', price: 2.4, desc: 'Tostada gratinada con sobrasada y queso.', image: 'tostada-sobrasada-queso.jpg' },
  { name: 'Gratinada de paté y queso', category: 'Tostadas', price: 2.4, desc: 'Tostada gratinada con paté y queso.', image: 'tostada-pate-queso.jpg' },
  { name: 'Gratinada de atún y queso', category: 'Tostadas', price: 2.4, desc: 'Tostada gratinada con atún y queso.', image: 'tostada-atun-queso.jpg' },
  { name: 'Bocadillo de jamón de pata', category: 'Bocadillos fríos', price: 5.5, desc: 'Bocadillo de jamón de pata.', image: 'bocadillo-jamon-serrano.png' },
  { name: 'Jamón de York', category: 'Bocadillos fríos', price: 3.5, desc: 'Bocadillo de jamón de York.', image: 'bocadillo-york.jpg' },
  { name: 'Pechuga de pavo', category: 'Bocadillos fríos', price: 3.5, desc: 'Bocadillo de pechuga de pavo.', image: 'bocadillo-pavo.jpg' },
  { name: 'Queso', category: 'Bocadillos fríos', price: 3.5, desc: 'Bocadillo de queso.', image: 'bocadillo-queso.jpg' },
  { name: 'Atún', category: 'Bocadillos fríos', price: 3.5, desc: 'Bocadillo de atún.', image: 'bocadillo-atun.jpg' },
  { name: 'Caliente de beicon', category: 'Bocadillos calientes', price: 4.5, desc: 'Bocadillo caliente de beicon. Suplemento de beicon incluido.', image: 'bocadillo-beicon.jpg' },
  { name: 'Caliente de lomo adobado', category: 'Bocadillos calientes', price: 4.5, desc: 'Bocadillo caliente de lomo adobado.', image: 'bocadillo-lomo-adobado.jpg' },
  { name: 'Caliente de tortilla de patatas', category: 'Bocadillos calientes', price: 4, desc: 'Bocadillo caliente de tortilla de patatas.', image: 'bocadillo-tortilla-patatas.jpg' },
  { name: 'Caliente de chistorra', category: 'Bocadillos calientes', price: 4.5, desc: 'Bocadillo caliente de chistorra.', image: 'bocadillo-chistorra.jpg' },
  { name: 'Sándwich mixto', category: 'Sándwiches', price: 3.5, desc: 'Sándwich mixto.', image: 'sandwich-mixto.jpg' },
  { name: 'Sándwich vegetal', category: 'Sándwiches', price: 4, desc: 'Lechuga, tomate, queso, mayonesa y atún.', image: 'sandwich-vegetal.jpg' },
  { name: 'Gofre', category: 'Dulces', price: 3.5, desc: 'Gofre.', image: 'gofre.jpg' },
  { name: 'Crepe', category: 'Dulces', price: 3.5, desc: 'Crepe.', image: 'crepe.jpg' },
  { name: 'Bollería casera', category: 'Dulces', price: null, desc: 'Pregunta por la variedad y el precio del día.', image: 'croissant.jpg' },
  { name: 'Zumo natural', category: 'Bebidas', price: 2.5, desc: 'Zumo natural.', image: 'zumo-natural.jpg' }
].map(item => ({
  ...item,
  displayImage: `web-sm/${item.image.replace(/\.[^.]+$/, '.webp')}`
}));

const featuredProductIds = [
  'bocadillo-jamon-serrano.png',
  'tostada-jamon-serrano-queso.jpg',
  'bocadillo-beicon.jpg',
  'gofre.jpg'
];
const specialtyProductIds = ['sandwich-vegetal.jpg', 'crepe.jpg', 'zumo-natural.jpg'];
const spacePhotos = [
  { id: 'terraza-pizarra', title: 'Terraza · Pizarra', category: 'Terraza', src: 'assets/terrace/web/terraza-pizarra.webp', x: 50, y: 61 },
  { id: 'terraza-mesas', title: 'Terraza · Mesas', category: 'Terraza', src: 'assets/terrace/web/terraza-mesas.webp', x: 43, y: 50 },
  { id: 'terraza-vista', title: 'Terraza · Vista general', category: 'Terraza', src: 'assets/terrace/web/terraza-vista.webp', x: 50, y: 63 },
  { id: 'comedor-barra', title: 'Comedor · Barra', category: 'Comedor', src: 'assets/interior/web/comedor-barra.webp', x: 50, y: 50 },
  { id: 'comedor-mesas', title: 'Comedor · Mesas', category: 'Comedor', src: 'assets/interior/web/comedor-mesas.webp', x: 50, y: 50 },
  { id: 'comedor-salon', title: 'Comedor · Salón', category: 'Comedor', src: 'assets/interior/web/comedor-salon.webp', x: 50, y: 50 },
  { id: 'comedor-pizarra', title: 'Comedor · Pizarra', category: 'Comedor', src: 'assets/interior/web/comedor-pizarra.webp', x: 50, y: 25 }
];

const byId = id => document.getElementById(id);
const menuGrid = byId('menuGrid');
const featuredGrid = byId('featuredGrid');
const featuredCarousel = byId('featuredCarousel');
const featuredPrevious = byId('featuredPrevious');
const featuredNext = byId('featuredNext');
const specialtyGrid = byId('specialtyGrid');
const mostOurSection = byId('mostOurSection');
const specialtySection = byId('especialidades');
const categoryNav = byId('categoryNav');
const emptyState = byId('emptyState');
const searchInput = byId('searchInput');
const resultsCount = byId('resultsCount');
const menuBtn = byId('menuBtn');
const mobileNav = byId('mobileNav');
const reviewsEndpoint = document.querySelector('meta[name="google-reviews-endpoint"]')?.content.trim() || '';
const reviewsCountElement = byId('reviewsCount');
const reviewsAverageElement = byId('reviewsAverage');
const reviewsStarsElement = byId('reviewsStars');
const reviewsStatusElement = byId('reviewsStatus');
const reviewsListElement = byId('reviewsList');
const reviewsCarouselElement = byId('reviewsCarousel');
const euro = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' });
const reviewCountFormat = new Intl.NumberFormat('es-ES');
const reviewRatingFormat = new Intl.NumberFormat('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const heroPhoto = byId('heroPhoto');
const heroImage = 'assets/cover/web/hero-santa-ana.avif';
const photoViewer = byId('photoViewer');
const photoViewerImage = byId('photoViewerImage');
const photoViewerCaption = byId('photoViewerCaption');
const closePhotoViewer = byId('closePhotoViewer');
const imageAssetVersion = '31';
const config = window.SANTA_ANA_CONFIG || { supabaseUrl: '', supabaseKey: '' };
const weeklyMenuDefaults = {
  visible: false,
  title: 'Menú de la semana',
  date: 'Mañana · sábado 5 de diciembre',
  message: '¡Mañana, sábado 5 de diciembre, hay migas! Recoge tu encargo a partir de las 12:30 h. Si quieres quedarte a comer, te esperamos desde las 13:30 h.',
  images: ['assets/weekly/migas-con-verduras.jpeg', 'assets/weekly/migas-tradicionales.jpeg']
};

let featuredCarouselItems = [];
let featuredCarouselIndex = 0;
let featuredCarouselVisibleCount = 0;
let lastPhotoTrigger = null;
let reviewsFetchInProgress = false;
let googleLive = false;
let currentReviewCount = 0;
let hasLoadedReviewCount = false;
let reviewCountAnimationFrame = 0;

function setReviewsStatus(message, state = '') {
  reviewsStatusElement.textContent = message;
  reviewsStatusElement.hidden = !message;
  if (state) reviewsStatusElement.dataset.state = state;
  else delete reviewsStatusElement.dataset.state;
}

function animateReviewCount(nextCount) {
  if (reviewCountAnimationFrame) window.cancelAnimationFrame(reviewCountAnimationFrame);
  const startCount = hasLoadedReviewCount ? currentReviewCount : 0;
  currentReviewCount = nextCount;
  hasLoadedReviewCount = true;

  if (startCount === nextCount) {
    reviewsCountElement.textContent = reviewCountFormat.format(nextCount);
    reviewCountAnimationFrame = 0;
    return;
  }

  const startedAt = performance.now();
  const duration = 800;
  const animate = now => {
    const progress = Math.min((now - startedAt) / duration, 1);
    const easedProgress = 1 - Math.pow(1 - progress, 3);
    const visibleCount = Math.round(startCount + (nextCount - startCount) * easedProgress);
    reviewsCountElement.textContent = reviewCountFormat.format(visibleCount);
    if (progress < 1) {
      reviewCountAnimationFrame = window.requestAnimationFrame(animate);
    } else {
      reviewsCountElement.textContent = reviewCountFormat.format(nextCount);
      reviewCountAnimationFrame = 0;
    }
  };
  reviewCountAnimationFrame = window.requestAnimationFrame(animate);
}

function normalizeReviewsPayload(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new Error('La respuesta de reseñas no tiene un formato válido.');
  }

  const reviewCount = payload.userRatingCount ?? payload.reviewCount;
  const rating = payload.rating === undefined ? null : payload.rating;

  if (!Number.isSafeInteger(reviewCount) || reviewCount < 0) {
    throw new Error('El contador de reseñas no es válido.');
  }

  if (
    rating !== null &&
    (typeof rating !== 'number' ||
      !Number.isFinite(rating) ||
      rating < 0 ||
      rating > 5)
  ) {
    throw new Error('La valoración media no es válida.');
  }

  if (!Array.isArray(payload.reviews)) {
    throw new Error('La lista de reseñas no es válida.');
  }

  // super-handler devuelve:
  // author.name / author.photoUri / author.uri
  // text / rating / publishTime / relativePublishTimeDescription
  const reviews = payload.reviews.map(review => ({
    authorName:
      typeof review?.author?.name === 'string'
        ? review.author.name.trim()
        : 'Usuario de Google',

    authorPhotoUrl:
      typeof review?.author?.photoUri === 'string'
        ? review.author.photoUri
        : '',

    authorUrl:
      typeof review?.author?.uri === 'string'
        ? review.author.uri
        : '',

    text:
      typeof review?.text === 'string'
        ? review.text.trim()
        : '',

    rating:
      typeof review?.rating === 'number'
        ? review.rating
        : 0,

    publishedAt:
      typeof review?.publishTime === 'string'
        ? review.publishTime
        : '',

    relativeTime:
      typeof review?.relativePublishTimeDescription === 'string'
        ? review.relativePublishTimeDescription
        : '',

    reviewUrl:
      typeof review?.googleMapsUri === 'string'
        ? review.googleMapsUri
        : '',

    translated: false
  }))
    // Una reseña incompleta se descarta sin perder las demás
    .filter(review => review.authorName && Number.isFinite(review.rating) && review.rating >= 1 && review.rating <= 5)
    .slice(0, 5);

  const meta = {
    source: 'places',
    updatedAt:
      typeof payload.updatedAt === 'string'
        ? payload.updatedAt
        : '',
    stale: payload.stale === true
  };

  return {
    rating,
    reviewCount,
    reviews,
    ...meta
  };
}

function formatReviewDate(review) {
  if (typeof review.relativeTime === 'string' && review.relativeTime.trim()) {
    return review.relativeTime.trim();
  }
  if (typeof review.publishedAt !== 'string') return '';

  const publishedAt = new Date(review.publishedAt);
  if (Number.isNaN(publishedAt.getTime())) return '';

  const differenceInSeconds = Math.round((publishedAt.getTime() - Date.now()) / 1000);
  const units = [
    { name: 'year', seconds: 31536000 },
    { name: 'month', seconds: 2628000 },
    { name: 'week', seconds: 604800 },
    { name: 'day', seconds: 86400 },
    { name: 'hour', seconds: 3600 },
    { name: 'minute', seconds: 60 },
    { name: 'second', seconds: 1 }
  ];
  const unit = units.find(candidate => Math.abs(differenceInSeconds) >= candidate.seconds) || units[units.length - 1];
  const amount = Math.round(differenceInSeconds / unit.seconds);
  return new Intl.RelativeTimeFormat('es', { numeric: 'auto' }).format(amount, unit.name);
}

function renderGoogleReviews(payload) {
  animateReviewCount(payload.reviewCount);
  reviewsAverageElement.textContent = payload.rating === null ? '—' : reviewRatingFormat.format(payload.rating);
  reviewsStarsElement.style.setProperty('--review-fill', `${payload.rating === null ? 0 : payload.rating / 5 * 100}%`);
  reviewsStarsElement.setAttribute(
    'aria-label',
    payload.rating === null
      ? 'Valoración media no disponible'
      : `Valoración media de ${reviewRatingFormat.format(payload.rating)} sobre 5`
  );
  reviewsListElement.replaceChildren();

  payload.reviews.forEach((review, index) => {
    const item = document.createElement('li');
    item.className = 'review-item';
    item.style.animationDelay = `${index * 70}ms`;

    const heading = document.createElement('div');
    heading.className = 'review-item-heading';

    const safeUrl = value => (typeof value === 'string' && value.startsWith('https://') ? value : '');
    if (safeUrl(review.authorPhotoUrl)) {
      const photo = document.createElement('img');
      photo.className = 'review-avatar';
      photo.src = review.authorPhotoUrl;
      photo.alt = '';
      photo.loading = 'lazy';
      photo.referrerPolicy = 'no-referrer';
      heading.append(photo);
    }
    const author = document.createElement(safeUrl(review.authorUrl) ? 'a' : 'span');
    author.className = 'review-author';
    author.textContent = review.authorName.trim();
    if (safeUrl(review.authorUrl)) {
      author.href = review.authorUrl;
      author.target = '_blank';
      author.rel = 'noopener noreferrer';
    }
    heading.append(author);

    const stars = document.createElement('span');
    const roundedRating = Math.round(review.rating);
    stars.className = 'review-item-stars';
    stars.setAttribute('role', 'img');
    stars.setAttribute('aria-label', `${roundedRating} de 5 estrellas`);
    stars.textContent = `${'★'.repeat(roundedRating)}${'☆'.repeat(5 - roundedRating)}`;
    heading.append(stars);
    item.append(heading);

    const text = document.createElement('p');
    text.className = 'review-text';
    text.textContent = review.text.trim() || 'Valoración sin comentario.';
    item.append(text);
    if (review.text.trim().length > 170) {
      const more = document.createElement('button');
      more.type = 'button';
      more.className = 'review-more';
      more.textContent = 'Leer más';
      more.setAttribute('aria-expanded', 'false');
      more.addEventListener('click', () => {
        const open = item.classList.toggle('open');
        more.textContent = open ? 'Leer menos' : 'Leer más';
        more.setAttribute('aria-expanded', String(open));
        reviewsCarouselElement.classList.toggle('is-held', Boolean(reviewsListElement.querySelector('.review-item.open')));
      });
      item.append(more);
    }
    if (review.translated) {
      const note = document.createElement('span');
      note.className = 'review-date';
      note.textContent = 'Traducida por Google';
      item.append(note);
    }

    const dateText = formatReviewDate(review);
    if (dateText) {
      const date = document.createElement('span');
      date.className = 'review-date';
      date.textContent = dateText;
      item.append(date);
    }

    if (typeof review.reviewUrl === 'string' && review.reviewUrl.startsWith('https://')) {
      const link = document.createElement('a');
      link.className = 'review-source-link';
      link.href = review.reviewUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Ver en Google Maps';
      item.append(link);
    }
    reviewsListElement.append(item);
  });

  googleLive = true;
  reviewsCarouselElement.hidden = payload.reviews.length === 0;
  reviewsCarouselElement.classList.remove('is-loading');
  startReviewRoll();
  updateReviewsSchema(payload);
  document.getElementById('reviewsOrder').textContent = payload.source === 'places'
    ? 'Google ordena estas reseñas por relevancia y permite mostrar un máximo de cinco.'
    : 'Reseñas de Google ordenadas de la más reciente a la más antigua, sin filtrar por puntuación.';
  const updated = new Date(payload.updatedAt);
  const stamp = Number.isNaN(updated.getTime())
    ? ''
    : ` Última actualización: ${updated.toLocaleString('es-ES', { dateStyle: 'long', timeStyle: 'short' })}.`;
  document.getElementById('reviewsSource').textContent =
    `Datos de Google.${stamp}${payload.stale ? ' No se ha podido actualizar; se muestra la última copia válida.' : ''}`;

  setReviewsStatus(payload.reviews.length ? '' : 'No hay reseñas recientes disponibles.');
}

async function loadGoogleReviews() {
  if (!reviewsEndpoint || reviewsFetchInProgress) return;
  reviewsFetchInProgress = true;
  if (!googleLive) setReviewsStatus('Cargando reseñas...');

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch(reviewsEndpoint, {
      headers: { Accept: 'application/json' },
      cache: 'no-store',
      signal: controller.signal
    });
    if (!response.ok) throw new Error(`El servicio de reseñas respondió ${response.status}.`);
    renderGoogleReviews(normalizeReviewsPayload(await response.json()));
  } catch {
    // Si ya hay reseñas en pantalla, se quedan
    if (!googleLive) setReviewsStatus('Ahora mismo no podemos mostrar las reseñas aquí. Puedes leerlas en Google.', 'error');
  } finally {
    window.clearTimeout(timeout);
    reviewsFetchInProgress = false;
  }
}

function initializeGoogleReviews() {
  if (!reviewsEndpoint) {
    setReviewsStatus('No se han podido cargar las reseñas.', 'error');
    return;
  }

  try {
    if (new URL(reviewsEndpoint, window.location.href).protocol !== 'https:') {
      setReviewsStatus('No se han podido cargar las reseñas.', 'error');
      return;
    }
  } catch {
    setReviewsStatus('No se han podido cargar las reseñas.', 'error');
    return;
  }

  loadGoogleReviews();
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') loadGoogleReviews();
  });
  window.setInterval(loadGoogleReviews, 15 * 60 * 1000);
}

// Carrusel vertical continuo: la lista se duplica y sube despacio; se detiene al pasar el ratón, tocar o abrir una reseña
function startReviewRoll() {
  reviewsListElement.querySelectorAll('.is-clone').forEach(clone => clone.remove());
  const items = [...reviewsListElement.children];
  const rolls = items.length >= 3;
  reviewsListElement.classList.toggle('is-rolling', rolls);
  if (!rolls) return;
  items.forEach(item => {
    const clone = item.cloneNode(true);
    clone.classList.add('is-clone');
    clone.setAttribute('aria-hidden', 'true');
    clone.inert = true;
    reviewsListElement.append(clone);
  });
  reviewsListElement.style.setProperty('--roll', `${items.length * 11}s`);
}

function updateSchema(change) {
  const node = document.getElementById('schemaLocal');
  try {
    const data = JSON.parse(node.textContent);
    change(data);
    node.textContent = JSON.stringify(data);
  } catch { /* sin datos estructurados */ }
}

// AggregateRating solo con datos que proceden de Google
function updateReviewsSchema(payload) {
  if (!payload.rating || !payload.reviewCount) return;
  updateSchema(data => {
    data.aggregateRating = { '@type': 'AggregateRating', ratingValue: payload.rating, reviewCount: payload.reviewCount, bestRating: 5 };
  });
}

// Reseñas reales: llegan directamente desde la Edge Function super-handler.

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  }[character]));
}


// ---------- contenido editable: valores de serie + lo publicado desde el panel ----------
// Textos editables: todo elemento con data-t. El valor de serie es el que trae el HTML.
const textDefaults = {};
document.querySelectorAll('[data-t]').forEach(element => {
  const key = element.dataset.t;
  if (!(key in textDefaults)) textDefaults[key] = element.textContent.replace(/[ \t]*\n\s*/g, '\n').trim();
});
const figureDefaults = { count: 43, average: 5, views: 9600, viewsLabel: 'Visualizaciones en Google (jul–dic 2026)', note: 'Datos de nuestra ficha de Google a 21 de diciembre de 2026.' };

const dayNames = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

// Los 14 alérgenos de declaración obligatoria (Reglamento UE 1169/2011) y cómo se reconocen al escribirlos
const allergenList = [
  ['Gluten', /^gluten$/], ['Crustáceos', /^crustaceos?$/], ['Huevos', /^huevos?$/], ['Pescado', /^pescados?$/],
  ['Cacahuetes', /^cacahuetes?$/], ['Soja', /^soja$/], ['Lácteos', /^(lacteos?|leche|lactosa)$/],
  ['Frutos de cáscara', /^frutos (de cascara|secos)$/], ['Apio', /^apio$/], ['Mostaza', /^mostaza$/],
  ['Sésamo', /^sesamo$/], ['Sulfitos', /^sulfitos?$/], ['Altramuces', /^altramu(z|ces)$/], ['Moluscos', /^moluscos?$/]
];
const noAllergens = 'Ninguno de los 14';

// known = false si falta la información o hay algo que no se reconoce: ese producto nunca se da por seguro
function parseAllergens(text) {
  const parts = String(text || '').split(/[,;\n]+/).map(part => part.trim().replace(/\.$/, '')).filter(Boolean);
  const names = [], other = [];
  let none = false;
  parts.forEach(part => {
    const key = foldText(part);
    const match = allergenList.find(([, pattern]) => pattern.test(key));
    if (match) { if (!names.includes(match[0])) names.push(match[0]); }
    else if (key === foldText(noAllergens)) none = true;
    else other.push(part);
  });
  return { names, other, none, known: !other.length && (none ? !names.length : names.length > 0) };
}

function defaultSite() {
  return {
    products: menuItems.map(item => ({
      id: item.image, name: item.name, category: item.category, price: item.price, desc: item.desc,
      visible: true, featured: featuredProductIds.includes(item.image), special: specialtyProductIds.includes(item.image), options: '', extras: [], ingredients: '', allergens: ''
    })),
    categories: [...new Set(menuItems.map(item => item.category))].map(name => ({ name, hidden: false, desc: '' })),
    texts: {},
    photos: {},
    weeklyMenu: { ...weeklyMenuDefaults, images: [...weeklyMenuDefaults.images] },
    figures: { ...figureDefaults },
    schedule: dayNames.map(() => ({ state: '', times: ['', '', '', ''] })),
    closures: []
  };
}

const isImageRef = value => typeof value === 'string' && (
  /^assets\/[\w./-]+$/.test(value) ||
  /^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(value) ||
  Boolean(config.supabaseUrl && value.startsWith(`${config.supabaseUrl}/storage/v1/object/public/web/`) && /^[\w./:-]+$/.test(value)));

// Lo que llega de fuera se revisa campo a campo antes de pintarlo
function normalizeSite(raw) {
  const site = defaultSite();
  if (!raw || typeof raw !== 'object') return site;
  const text = (value, max, fallback = '') => typeof value === 'string' ? value.slice(0, max) : fallback;
  const number = (value, min, max, fallback) => Number.isFinite(value) && value >= min && value <= max ? value : fallback;

  if (Array.isArray(raw.products)) {
    const seen = new Set();
    site.products = raw.products.filter(p => p && /^[\w.-]{1,100}$/.test(p.id) && !seen.has(p.id) && seen.add(p.id)).map(p => ({
      id: p.id,
      name: text(p.name, 100) || 'Producto',
      category: text(p.category, 40) || 'Carta',
      price: p.price === null ? null : number(p.price, 0, 10000, null),
      desc: text(p.desc, 300),
      visible: p.visible !== false,
      featured: p.featured === true,
      special: p.special === true,
      options: text(p.options, 120),
      ingredients: text(p.ingredients, 200),
      allergens: text(p.allergens, 240),
      extras: (Array.isArray(p.extras) ? p.extras : []).slice(0, 8).map(e => ({ name: text(e?.name, 60).trim(), price: number(e?.price, 0, 1000, null) })).filter(e => e.name)
    }));
  }
  if (Array.isArray(raw.categories)) {
    site.categories = [];
    raw.categories.forEach(c => {
      const name = text(c?.name, 40).trim();
      if (name && !site.categories.some(other => other.name === name)) site.categories.push({ name, hidden: c.hidden === true, desc: text(c.desc, 160) });
    });
  }
  site.products.forEach(p => {
    if (!site.categories.some(c => c.name === p.category)) site.categories.push({ name: p.category, hidden: false, desc: '' });
  });
  Object.entries(raw.texts || {}).forEach(([key, value]) => {
    if (/^[\w-]{1,40}$/.test(key) && typeof value === 'string') site.texts[key] = value.slice(0, 1200);
  });
  Object.entries(raw.photos || {}).forEach(([id, edit]) => {
    if (!/^[\w.-]{1,100}$/.test(id) || !edit) return;
    site.photos[id] = {
      src: isImageRef(edit.src) ? edit.src : '',
      removed: edit.removed === true,
      zoom: number(edit.zoom, 1, 2.5, 1),
      x: number(edit.x, 0, 100, 50),
      y: number(edit.y, 0, 100, 50)
    };
  });
  const menu = raw.weeklyMenu;
  if (menu && typeof menu === 'object') {
    site.weeklyMenu = {
      visible: menu.visible === true,
      title: text(menu.title, 80, weeklyMenuDefaults.title),
      date: text(menu.date, 80),
      message: text(menu.message, 600),
      images: (Array.isArray(menu.images) ? menu.images : []).slice(0, 2).map(image => isImageRef(image) ? image : '')
    };
  }
  const figures = raw.figures;
  if (figures && typeof figures === 'object') {
    site.figures = {
      count: Math.round(number(figures.count, 0, 1e7, figureDefaults.count)),
      average: number(figures.average, 0, 5, figureDefaults.average),
      views: Math.round(number(figures.views, 0, 1e9, figureDefaults.views)),
      viewsLabel: text(figures.viewsLabel, 80, figureDefaults.viewsLabel),
      note: text(figures.note, 160, figureDefaults.note)
    };
  }
  if (Array.isArray(raw.schedule)) {
    site.schedule = dayNames.map((_, i) => ({
      state: ['open', 'closed'].includes(raw.schedule[i]?.state) ? raw.schedule[i].state : '',
      times: [0, 1, 2, 3].map(k => /^([01]\d|2[0-3]):[0-5]\d$/.test(raw.schedule[i]?.times?.[k]) ? raw.schedule[i].times[k] : '')
    }));
  }
  if (Array.isArray(raw.closures)) {
    site.closures = raw.closures.slice(0, 60)
      .filter(c => /^\d{4}-\d{2}-\d{2}$/.test(c?.date) && !Number.isNaN(Date.parse(c.date)))
      .map(c => ({ date: c.date, note: text(c.note, 60) }));
  }
  return site;
}

let site = defaultSite();

function escapeHtmlPrice(price) { return price === null ? 'Consultar' : euro.format(price); }
const isDefaultProduct = id => menuItems.some(item => item.image === id);
const getProductCategory = item => item.category;
const getProductName = item => item.name;
const getProductDescription = item => item.desc;
const getProductPrice = item => item.price;
const isProductVisible = item => item.visible && !site.categories.find(c => c.name === item.category)?.hidden;
const getOrderedMenuItems = () => [...site.products];
const getMenuCategories = () => site.categories.filter(c => !c.hidden).map(c => c.name);
const categories = () => ['Todas', ...getMenuCategories()];
const getProductImageSource = item => getPhotoEdit(item.id).src || getOriginalImage(item.id);
const getProductFullImageSource = item => getPhotoEdit(item.id).src ||
  (isDefaultProduct(item.id) ? `assets/products/4k/${item.id.replace(/\.[^.]+$/, '.webp')}?v=${imageAssetVersion}` : '');

// Pestañas de la carta: una por cada categoría que se está mostrando, en el mismo orden que los paneles
function renderCategories(names) {
  categoryNav.innerHTML = names.map((category, index) => `
    <button class="category-btn" type="button" data-index="${index}" data-category="${escapeHtml(category)}">${escapeHtml(category)}</button>
  `).join('');
}

function renderProductShowcase(grid, productIds, showLinks = false) {
  const items = productIds
    .map(id => site.products.find(item => item.id === id))
    .filter(item => item && isProductVisible(item));

  grid.innerHTML = items.map(item => `
    <article class="featured-card">
      <button class="featured-photo photo-trigger" type="button" data-photo-trigger
        aria-label="Ampliar foto: ${escapeHtml(getProductName(item))}">
        <img src="${escapeHtml(getProductImageSource(item))}" data-full-image-src="${escapeHtml(getProductFullImageSource(item))}" alt="${escapeHtml(getProductName(item))}"
          loading="lazy" decoding="async" data-photo-id="${escapeHtml(item.id)}">
        <span class="photo-placeholder" hidden>Foto próximamente</span>
      </button>
      <div class="featured-card-body">
        <div class="card-meta">
          <span class="card-category">${escapeHtml(getProductCategory(item))}</span>
          <span class="price">${getProductPrice(item) === null ? 'Consultar' : euro.format(getProductPrice(item))}</span>
        </div>
        <h3>${escapeHtml(getProductName(item))}</h3>
        <p class="showcase-description">${escapeHtml(getProductDescription(item))}</p>
        ${showLinks ? `<a class="featured-card-link" href="#carta" data-featured-product="${escapeHtml(item.id)}">Ver en carta <span aria-hidden="true">→</span></a>` : ''}
      </div>
    </article>
  `).join('');
}

function renderFeaturedCard(item, decorative = false) {
  const photoTag = decorative ? 'div' : 'button';
  const photoAttributes = decorative
    ? 'class="featured-photo" aria-hidden="true"'
    : `class="featured-photo photo-trigger" type="button" data-photo-trigger aria-label="Ampliar foto: ${escapeHtml(getProductName(item))}"`;
  const link = decorative
    ? `<span class="featured-card-link" aria-hidden="true">Ver en carta <span aria-hidden="true">→</span></span>`
    : `<a class="featured-card-link" href="#carta" data-featured-product="${escapeHtml(item.id)}">Ver en carta <span aria-hidden="true">→</span></a>`;

  return `
    <article class="featured-card">
      <${photoTag} ${photoAttributes}>
        <img src="${escapeHtml(getProductImageSource(item))}" data-full-image-src="${escapeHtml(getProductFullImageSource(item))}" alt="${escapeHtml(getProductName(item))}"
          loading="lazy" decoding="async" data-photo-id="${escapeHtml(item.id)}">
        <span class="photo-placeholder" hidden>Foto próximamente</span>
      </${photoTag}>
      <div class="featured-card-body">
        <div class="card-meta">
          <span class="card-category">${escapeHtml(getProductCategory(item))}</span>
          <span class="price">${getProductPrice(item) === null ? 'Consultar' : euro.format(getProductPrice(item))}</span>
        </div>
        <h3>${escapeHtml(getProductName(item))}</h3>
        <p class="showcase-description">${escapeHtml(getProductDescription(item))}</p>
        ${link}
      </div>
    </article>
  `;
}

function getFeaturedCarouselSize() {
  if (window.matchMedia('(max-width: 700px)').matches) return 1;
  if (window.matchMedia('(max-width: 900px)').matches) return 2;
  return 4;
}

function renderFeaturedCarousel() {
  const allItems = getOrderedMenuItems().filter(isProductVisible);
  const featuredItems = allItems.filter(item => item.featured);
  const featuredIds = new Set(featuredItems.map(item => item.id));
  featuredCarouselItems = [
    ...featuredItems,
    ...allItems.filter(item => !featuredIds.has(item.id))
  ];

  if (!featuredCarouselItems.length) {
    featuredGrid.innerHTML = '';
    featuredPrevious.hidden = true;
    featuredNext.hidden = true;
    stopFeaturedCarousel();
    return;
  }

  featuredCarouselVisibleCount = getFeaturedCarouselSize();
  featuredCarouselIndex %= featuredCarouselItems.length;
  const orderedItems = featuredCarouselItems.slice(featuredCarouselIndex)
    .concat(featuredCarouselItems.slice(0, featuredCarouselIndex));
  const cardMarkup = orderedItems.map(item => renderFeaturedCard(item)).join('');
  const decorativeMarkup = orderedItems.map(item => renderFeaturedCard(item, true)).join('');
  featuredGrid.innerHTML = `
    <div class="featured-track">${cardMarkup}</div>
    <div class="featured-track" aria-hidden="true" inert>${decorativeMarkup}</div>
  `;
  const canRotate = featuredCarouselItems.length > featuredCarouselVisibleCount;
  featuredGrid.style.setProperty('--featured-duration', `${Math.max(32, featuredCarouselItems.length * 2.1)}s`);
  featuredGrid.classList.toggle('is-moving', canRotate);
  featuredPrevious.hidden = !canRotate;
  featuredNext.hidden = !canRotate;
  if (canRotate) startFeaturedCarousel();
  else stopFeaturedCarousel();
}

function shiftFeaturedCarousel(direction) {
  if (featuredCarouselItems.length <= 1) return;
  featuredCarouselIndex = (
    featuredCarouselIndex + direction * featuredCarouselVisibleCount + featuredCarouselItems.length
  ) % featuredCarouselItems.length;
  renderFeaturedCarousel();
}

function stopFeaturedCarousel() {
  featuredGrid.classList.add('is-paused');
}

function startFeaturedCarousel() {
  if (
    featuredCarouselItems.length <= featuredCarouselVisibleCount ||
    document.visibilityState !== 'visible' ||
    mostOurSection.hidden ||
    featuredCarousel.matches(':hover') ||
    featuredCarousel.contains(document.activeElement)
  ) {
    stopFeaturedCarousel();
    return;
  }
  featuredGrid.classList.remove('is-paused');
}

function initializeFeaturedCarousel() {
  featuredPrevious.addEventListener('click', () => shiftFeaturedCarousel(-1));
  featuredNext.addEventListener('click', () => shiftFeaturedCarousel(1));
  featuredCarousel.addEventListener('pointerenter', stopFeaturedCarousel);
  featuredCarousel.addEventListener('pointerleave', startFeaturedCarousel);
  featuredCarousel.addEventListener('focusin', stopFeaturedCarousel);
  featuredCarousel.addEventListener('focusout', event => {
    if (!featuredCarousel.contains(event.relatedTarget)) startFeaturedCarousel();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') startFeaturedCarousel();
    else stopFeaturedCarousel();
  });
  window.addEventListener('resize', () => {
    const nextSize = getFeaturedCarouselSize();
    if (nextSize === featuredCarouselVisibleCount) return;
    renderFeaturedCarousel();
    startFeaturedCarousel();
  });
  startFeaturedCarousel();
}

function renderFeaturedProducts() {
  renderFeaturedCarousel();
  renderProductShowcase(specialtyGrid, site.products.filter(item => item.special).map(item => item.id));
}

const priceFilter = document.getElementById('priceFilter');
const sortSelect = document.getElementById('sortSelect');
const allergenFilter = document.getElementById('allergenFilter');
const foldText = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es');

function filteredItems() {
  const maxPrice = priceFilter.value ? Number(priceFilter.value) : null;
  const query = foldText(searchInput.value.trim());
  const items = getOrderedMenuItems().filter(item => {
    const category = getProductCategory(item);
    const text = foldText(`${getProductName(item)} ${category} ${getProductDescription(item)}`);
    const price = getProductPrice(item);
    const matchesPrice = maxPrice === null || (price !== null && price <= maxPrice);
    const allergens = allergenFilter.value ? parseAllergens(item.allergens) : null;
    const matchesAllergen = !allergens || (allergens.known && !allergens.names.includes(allergenFilter.value));
    return isProductVisible(item) && matchesPrice && matchesAllergen && (!query || text.includes(query));
  });
  if (sortSelect.value) {
    const direction = sortSelect.value === 'asc' ? 1 : -1;
    items.sort((a, b) => {
      const first = getProductPrice(a);
      const second = getProductPrice(b);
      if (first === null || second === null) return (first === null) - (second === null);
      return (first - second) * direction;
    });
  }
  return items;
}

const formatPrice = price => price === null ? 'Consultar' : euro.format(price);

function dishMarkup(item, index, star) {
  const name = escapeHtml(getProductName(item));
  const extras = (item.extras || []).map(extra =>
    `<li>${escapeHtml(extra.name)} <b>${extra.price === null ? '' : `+${euro.format(extra.price)}`}</b></li>`).join('');
  return `
    <article class="dish${star ? ' is-star' : ''}${index % 2 ? ' is-flip' : ''}" data-product-id="${escapeHtml(item.id)}" data-product-name="${name}" style="--n:${index}">
      <button class="dish-photo photo-trigger" type="button" data-photo-trigger aria-label="Ampliar foto: ${name}">
        <img src="${escapeHtml(getProductImageSource(item))}" data-full-image-src="${escapeHtml(getProductFullImageSource(item))}" alt="${name}"
          loading="lazy" decoding="async" width="400" height="400" data-photo-id="${escapeHtml(item.id)}">
        <span class="photo-placeholder" hidden>Foto próximamente</span>
      </button>
      <div class="dish-body">
        ${star ? '<span class="dish-badge">★ Recomendación de la casa</span>' : ''}
        <h3>${name}</h3>
        ${getProductDescription(item) ? `<p class="dish-desc">${escapeHtml(getProductDescription(item))}</p>` : ''}
        ${item.options ? `<p class="dish-opts">${escapeHtml(item.options)}</p>` : ''}
        ${item.ingredients ? `<p class="dish-meta"><b>Ingredientes:</b> ${escapeHtml(item.ingredients)}</p>` : ''}
        ${item.allergens ? `<p class="dish-meta"><b>Alérgenos:</b> ${escapeHtml(item.allergens)}</p>` : ''}
        ${extras ? `<ul class="dish-extras">${extras}</ul>` : ''}
      </div>
      <span class="dish-price">${formatPrice(getProductPrice(item))}</span>
    </article>`;
}

function renderCards() {
  const items = filteredItems();
  const filtering = Boolean(searchInput.value.trim() || priceFilter.value || sortSelect.value || allergenFilter.value);
  byId('allergenNote').textContent = allergenFilter.value
    ? `Solo aparecen los productos con los alérgenos indicados y sin «${allergenFilter.value}» entre ellos. Puede haber trazas: si tienes alergia o intolerancia, confírmalo con nosotros antes de pedir.`
    : 'Si tienes alguna alergia o intolerancia, pregúntanos antes de pedir.';
  mostOurSection.hidden = filtering || !featuredGrid.children.length;
  specialtySection.hidden = filtering || !specialtyGrid.children.length;
  if (mostOurSection.hidden) stopFeaturedCarousel();
  else startFeaturedCarousel();
  resultsCount.textContent = `${items.length} ${items.length === 1 ? 'opción' : 'opciones'}`;

  const groups = site.categories.filter(c => !c.hidden)
    .map(category => [category, items.filter(item => getProductCategory(item) === category.name)])
    .filter(([, list]) => list.length);
  const hasAnyProduct = site.products.some(isProductVisible);
  // Un estado vacío solo aparece si de verdad no hay nada que enseñar, y dice por qué
  emptyState.hidden = groups.length > 0;
  if (!groups.length) {
    emptyState.querySelector('h3').textContent = !hasAnyProduct ? 'La carta se está actualizando' : 'No hemos encontrado ningún producto';
    emptyState.querySelector('p').textContent = !hasAnyProduct
      ? 'Vuelve en unos minutos o llámanos para consultar la carta.'
      : 'Prueba con otra búsqueda o quita los filtros.';
    emptyState.querySelector('button').hidden = !filtering;
  }
  menuGrid.innerHTML = groups.map(([category, list], panelIndex) => {
    const star = list.length > 2 && !filtering ? list.find(item => item.featured) : null;
    const rest = star ? list.filter(item => item !== star) : list;
    return `
    <section class="carta-panel" data-size="${list.length <= 4 ? 'l' : list.length <= 8 ? 'm' : 's'}" data-panel="${panelIndex}" data-category="${escapeHtml(category.name)}" aria-label="${escapeHtml(category.name)}">
      <header class="panel-head">
        <h3>${escapeHtml(category.name)}</h3>
        ${category.desc ? `<p>${escapeHtml(category.desc)}</p>` : ''}
        <span class="panel-count">${list.length} ${list.length === 1 ? 'producto' : 'productos'}</span>
      </header>
      <div class="panel-items">${star ? dishMarkup(star, 0, true) : ''}${rest.map((item, index) => dishMarkup(item, index + (star ? 1 : 0), false)).join('')}</div>
    </section>`;
  }).join('');
  renderCategories(groups.map(([category]) => category.name));
  renderBoard();
  applyPhotoEdits();
  document.dispatchEvent(new CustomEvent('carta:render'));
}

// Carta completa (la que aparece al abrirse la portada); no depende de los filtros
function renderBoard() {
  const items = getOrderedMenuItems().filter(isProductVisible);
  const groups = getMenuCategories()
    .map(category => [category, items.filter(item => getProductCategory(item) === category)])
    .filter(([, list]) => list.length);
  document.getElementById('boardList').innerHTML = groups.map(([category, list], index) => `
    <div class="board-group" style="--i:${index + 1}">
      <h3>${escapeHtml(category)}</h3>
      ${list.map(item => `
        <button class="board-item" type="button" data-photo-trigger>
          <span class="board-thumb"><img src="${escapeHtml(getProductImageSource(item))}" data-full-image-src="${escapeHtml(getProductFullImageSource(item))}" alt="${escapeHtml(getProductName(item))}" width="46" height="46" loading="lazy" decoding="async" data-photo-id="${escapeHtml(item.id)}"></span>
          <span class="board-name">${escapeHtml(getProductName(item))}</span>
          <span class="board-price">${getProductPrice(item) === null ? 'Consultar' : euro.format(getProductPrice(item))}</span>
        </button>`).join('')}
    </div>`).join('');
}

function resetMenuFilters() {
  if (!searchInput.value && !priceFilter.value && !sortSelect.value && !allergenFilter.value) return;
  searchInput.value = '';
  priceFilter.value = '';
  sortSelect.value = '';
  allergenFilter.value = '';
  renderCards();
}

// El filtro solo existe si algún producto visible tiene alérgenos indicados
function renderAllergenFilter() {
  const used = new Set(site.products.filter(isProductVisible).flatMap(item => parseAllergens(item.allergens).names));
  const chosen = allergenFilter.value;
  allergenFilter.innerHTML = '<option value="">Todos</option>' + allergenList.filter(([name]) => used.has(name))
    .map(([name]) => `<option value="${escapeHtml(name)}">Sin ${escapeHtml(name.toLowerCase())}</option>`).join('');
  allergenFilter.value = used.has(chosen) ? chosen : '';
  byId('allergenFilterBox').hidden = !used.size;
}

// ---------- horario ----------
const toMinutes = time => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
// Tramos completos de un día en minutos; si cierra pasada la medianoche, el final supera 1440
function dayRanges(day) {
  if (day.state !== 'open') return [];
  return [[day.times[0], day.times[1]], [day.times[2], day.times[3]]].filter(([from, to]) => from && to && from !== to)
    .map(([from, to]) => { const start = toMinutes(from), end = toMinutes(to); return [start, end <= start ? end + 1440 : end]; })
    .sort((a, b) => a[0] - b[0]);
}
const isDayKnown = day => day.state === 'closed' || dayRanges(day).length > 0;
const minutesText = value => `${String(Math.floor(value / 60) % 24).padStart(2, '0')}:${String(value % 60).padStart(2, '0')}`;

// Fecha y hora de Linares aunque el visitante esté en otro huso
function localNow(date = new Date()) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  }).formatToParts(date).map(part => [part.type, part.value]));
  return { date: `${parts.year}-${parts.month}-${parts.day}`, minutes: Number(parts.hour) * 60 + Number(parts.minute) };
}
const shiftDate = (date, days) => new Date(Date.parse(`${date}T12:00:00Z`) + days * 864e5).toISOString().slice(0, 10);
const weekdayOf = date => (new Date(`${date}T12:00:00Z`).getUTCDay() + 6) % 7;

// null = no hay información suficiente para afirmar nada
function openState(schedule, closures, now) {
  const closed = date => closures.some(c => c.date === date);
  const rangesOn = date => closed(date) ? [] : dayRanges(schedule[weekdayOf(date)]);
  const knownOn = date => closed(date) || isDayKnown(schedule[weekdayOf(date)]);
  const yesterday = shiftDate(now.date, -1);
  const current = [
    ...rangesOn(yesterday).map(([from, to]) => [from - 1440, to - 1440]),
    ...rangesOn(now.date)
  ].find(([from, to]) => now.minutes >= from && now.minutes < to);
  if (current) return { open: true, text: `Abierto ahora · hasta las ${minutesText(current[1])}` };
  if (!knownOn(now.date) || !knownOn(yesterday)) return null;
  for (let ahead = 0; ahead < 8; ahead += 1) {
    const date = shiftDate(now.date, ahead);
    if (!knownOn(date)) break;
    const next = rangesOn(date).find(([from]) => ahead > 0 || from > now.minutes);
    if (next) {
      const when = ahead === 0 ? 'hoy' : ahead === 1 ? 'mañana' : `el ${dayNames[weekdayOf(date)].toLowerCase()}`;
      return { open: false, text: `Cerrado ahora · abre ${when} a las ${minutesText(next[0])}` };
    }
  }
  return { open: false, text: 'Cerrado ahora' };
}

function renderOpenStatus() {
  const state = openState(site.schedule, site.closures, localNow());
  document.querySelectorAll('[data-open-status]').forEach(element => {
    const value = state?.text || '';
    if (element.textContent !== value) element.textContent = value;
    if (element.hidden === Boolean(state)) element.hidden = !state;
    element.classList.toggle('is-open-now', Boolean(state?.open));
  });
}

function renderSchedule() {
  const text = day => day.state === 'closed' ? 'Cerrado' : dayRanges(day).map(([from, to]) => `${minutesText(from)} – ${minutesText(to)}`).join(' y ');
  const groups = [];
  site.schedule.forEach((day, i) => {
    if (!isDayKnown(day)) return;
    const last = groups[groups.length - 1];
    if (last && last.to === i - 1 && last.text === text(day)) last.to = i;
    else groups.push({ from: i, to: i, text: text(day) });
  });
  byId('schedule').hidden = !groups.length;
  byId('scheduleList').innerHTML = groups.map(({ from, to, text: hours }) => {
    const days = from === to ? dayNames[from] : `${dayNames[from]} ${to - from === 1 ? 'y' : 'a'} ${dayNames[to].toLowerCase()}`;
    return `<div><dt>${days}</dt><dd>${hours}</dd></div>`;
  }).join('');
  const today = localNow().date;
  const soon = site.closures.filter(c => c.date >= today && c.date <= shiftDate(today, 30)).sort((a, b) => a.date.localeCompare(b.date));
  byId('scheduleClosures').hidden = !soon.length;
  byId('scheduleClosures').textContent = soon.length ? `Cerramos: ${soon.map(c => {
    const label = new Date(`${c.date}T12:00:00Z`).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
    return c.note ? `${label} (${c.note})` : label;
  }).join('; ')}.` : '';
  renderOpenStatus();
}

// Datos para buscadores: los mismos que se ven en la página
function renderBusinessSchema() {
  const schemaDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const items = getOrderedMenuItems().filter(isProductVisible);
  updateSchema(data => {
    const phone = (site.texts.phone ?? textDefaults.phone).replace(/[^\d+]/g, '');
    if (phone) data.telephone = phone.startsWith('+') ? phone : `+34${phone}`;
    const hours = site.schedule.flatMap((day, i) => dayRanges(day).map(([from, to]) => ({
      '@type': 'OpeningHoursSpecification', dayOfWeek: schemaDays[i], opens: minutesText(from), closes: minutesText(to)
    })));
    if (hours.length) data.openingHoursSpecification = hours;
    else delete data.openingHoursSpecification;
    data.hasMenu = {
      '@type': 'Menu', url: `${data.url}#carta`, inLanguage: 'es',
      hasMenuSection: getMenuCategories().map(name => ({
        '@type': 'MenuSection', name,
        hasMenuItem: items.filter(item => item.category === name).map(item => ({
          '@type': 'MenuItem', name: item.name, ...(item.desc ? { description: item.desc } : {}),
          ...(item.price === null ? {} : { offers: { '@type': 'Offer', price: item.price, priceCurrency: 'EUR' } })
        }))
      })).filter(section => section.hasMenuItem.length)
    };
  });
}


function getPhotoEdit(id) {
  const saved = site.photos[id];
  if (saved) return saved;
  const spacePhoto = spacePhotos.find(photo => photo.id === id);
  return { src: '', removed: false, zoom: 1, x: spacePhoto ? spacePhoto.x : 50, y: spacePhoto ? spacePhoto.y : 50 };
}

function getOriginalImage(id) {
  if (id === 'hero') return heroImage;
  const item = menuItems.find(product => product.image === id);
  if (item) return `assets/products/${item.displayImage}?v=${imageAssetVersion}`;
  return spacePhotos.find(photo => photo.id === id)?.src || '';
}

function updatePhotoFallback(image) {
  const placeholder = image.closest('.photo-trigger')?.querySelector('.photo-placeholder');
  if (!placeholder || !image.complete) return;
  const hasImage = image.naturalWidth > 0;
  image.hidden = !hasImage;
  placeholder.hidden = hasImage;
}

function bindPhotoFallback(image) {
  if (!image.dataset.fallbackBound) {
    image.dataset.fallbackBound = 'true';
    image.addEventListener('load', () => updatePhotoFallback(image));
    image.addEventListener('error', () => updatePhotoFallback(image));
  }
  updatePhotoFallback(image);
}

function updatePhotoView(id) {
  const edit = getPhotoEdit(id);
  const src = edit.src || getOriginalImage(id);
  if (id === 'hero') {
    heroPhoto.style.backgroundImage = edit.removed ? 'none' : `url("${src}")`;
    heroPhoto.style.transform = `scale(${edit.zoom})`;
    return;
  }
  const item = site.products.find(product => product.id === id);
  const fullSrc = edit.src || (item ? getProductFullImageSource(item) : src);
  document.querySelectorAll('img[data-photo-id]').forEach(image => {
    if (image.dataset.photoId !== id) return;
    const container = image.closest('.terrace-photo, .feature-photo');
    if (container) container.hidden = edit.removed;
    image.hidden = edit.removed;
    if (!edit.removed) {
      if (src && image.getAttribute('src') !== src) image.src = src;
      image.dataset.fullImageSrc = fullSrc;
      bindPhotoFallback(image);
    } else if (image.closest('.photo-trigger')) {
      const placeholder = image.closest('.photo-trigger').querySelector('.photo-placeholder');
      if (placeholder) placeholder.hidden = false;
    }
    image.style.objectPosition = `${edit.x}% ${edit.y}%`;
    image.style.transform = `scale(${edit.zoom})`;
  });
}

function applyPhotoEdits() {
  updatePhotoView('hero');
  site.products.forEach(item => updatePhotoView(item.id));
  spacePhotos.forEach(photo => updatePhotoView(photo.id));
  const logo = getPhotoEdit('logo');
  document.querySelectorAll('.brand-mark').forEach(mark => {
    if (logo.src && !logo.removed) {
      const image = new Image();
      image.src = logo.src;
      image.alt = '';
      mark.replaceChildren(image);
    } else mark.textContent = 'AS';
  });
}

function renderWeeklyMenu() {
  const { title, date, message, images, visible } = site.weeklyMenu;
  byId('menu-semanal').hidden = !visible;
  byId('weeklyMenuTitle').textContent = title;
  byId('weeklyMenuDateLabel').textContent = date;
  byId('weeklyMenuMessage').textContent = message;
  const container = byId('weeklyMenuImages');
  container.innerHTML = images.filter(Boolean).map((src, index) => `
      <button class="weekly-menu-photo photo-trigger" type="button" data-photo-trigger
        aria-label="Ampliar foto ${index + 1} del menú semanal">
        <img src="${escapeHtml(src)}" data-full-image-src="${escapeHtml(src)}" alt="Foto del menú semanal"
          loading="lazy" decoding="async" data-photo-id="weekly-menu-${index}">
        <span class="photo-placeholder" hidden>Foto próximamente</span>
      </button>`).join('');
  container.querySelectorAll('img').forEach(bindPhotoFallback);
}

function applyTexts() {
  document.querySelectorAll('[data-t]').forEach(element => {
    const key = element.dataset.t;
    const value = key in site.texts ? site.texts[key] : textDefaults[key];
    if (element.textContent !== value) element.textContent = value;
    if (element.hasAttribute('data-optional')) element.hidden = !value.trim();
  });
  const phone = (site.texts.phone ?? textDefaults.phone).replace(/[^\d+]/g, '');
  if (phone) document.querySelectorAll('a[href^="tel:"]').forEach(link => link.setAttribute('href', `tel:${phone}`));
  let hasSocial = false;
  document.querySelectorAll('[data-social]').forEach(link => {
    const url = (site.texts[`social-${link.dataset.social}`] || '').trim();
    const valid = /^https:\/\/\S+$/.test(url);
    link.hidden = !valid;
    if (valid) link.href = url;
    hasSocial = hasSocial || valid;
  });
  byId('socialLinks').hidden = !hasSocial;
}

function renderFigures() {
  const f = site.figures;
  byId('viewsCount').textContent = f.views.toLocaleString('es-ES', { useGrouping: 'always' });
  byId('viewsLabel').textContent = f.viewsLabel;
  if (googleLive) return; // la puntuación y el número de reseñas reales de Google mandan
  reviewsCountElement.textContent = reviewCountFormat.format(f.count);
  reviewsAverageElement.textContent = reviewRatingFormat.format(f.average);
  reviewsStarsElement.style.setProperty('--review-fill', `${f.average / 5 * 100}%`);
  reviewsStarsElement.setAttribute('aria-label', `Valoración media de ${reviewRatingFormat.format(f.average)} sobre 5`);
  byId('reviewsSource').textContent = f.note;
}

function renderSite(next = site) {
  site = next;
  applyTexts();
  renderFigures();
  renderFeaturedProducts();
  renderAllergenFilter();
  renderCards();
  renderWeeklyMenu();
  renderSchedule();
  renderBusinessSchema();
}

// ---------- contenido publicado (Supabase) ----------
const contentCacheKey = 'santa-ana-contenido';
let publishedVersion = 0;
let publishedSite = defaultSite();

async function fetchPublished() {
  const response = await fetch(`${config.supabaseUrl}/rest/v1/contenido?id=eq.1&select=datos,version`, {
    headers: { apikey: config.supabaseKey }, cache: 'no-store'
  });
  if (!response.ok) throw new Error(`El servicio respondió ${response.status}.`);
  const [row] = await response.json();
  if (!row) throw new Error('Falta ejecutar la instalación de Supabase.');
  return row;
}

async function loadPublished() {
  if (!config.supabaseUrl) return;
  const show = row => {
    publishedVersion = row.version;
    publishedSite = normalizeSite(row.datos);
    if (!document.documentElement.classList.contains('previewing')) renderSite(publishedSite);
  };
  // La última copia vista evita enseñar precios antiguos si el servicio no responde
  try { const cached = JSON.parse(localStorage.getItem(contentCacheKey)); if (cached) show(cached); } catch { /* sin copia */ }
  try {
    const row = await fetchPublished();
    show(row);
    localStorage.setItem(contentCacheKey, JSON.stringify(row));
  } catch {
    // Sin conexión se queda la copia anterior o la carta de serie
  }
}

const photoViewerDesc = document.getElementById('photoViewerDesc');
const photoViewerMeta = document.getElementById('photoViewerMeta');
let viewerTriggers = [];
let viewerIndex = 0;

function showInViewer(trigger) {
  const image = trigger.querySelector('img[data-photo-id]');
  if (!image || image.hidden) return false;
  photoViewerImage.src = image.dataset.fullImageSrc || image.currentSrc || image.src;
  photoViewerImage.alt = image.alt;
  photoViewerCaption.textContent = image.alt || trigger.getAttribute('aria-label') || 'Fotografía';
  const item = site.products.find(product => product.id === image.dataset.photoId);
  photoViewerDesc.hidden = photoViewerMeta.hidden = !item;
  photoViewer.classList.toggle('is-product', Boolean(item));
  if (item) {
    const price = getProductPrice(item);
    photoViewerDesc.textContent = getProductDescription(item);
    photoViewerMeta.textContent = `${getProductCategory(item)}, ${price === null ? 'Consultar' : euro.format(price)}`;
  }
  return true;
}

function openPhotoViewer(trigger) {
  if (!showInViewer(trigger)) return;
  lastPhotoTrigger = trigger;
  const group = trigger.closest('#boardList, #menuGrid, #specialtyGrid, .featured-track, .terrace-gallery, #weeklyMenuImages');
  viewerTriggers = group ? [...group.querySelectorAll('[data-photo-trigger]')].filter(element => !element.querySelector('img')?.hidden) : [trigger];
  viewerIndex = viewerTriggers.indexOf(trigger);
  photoViewer.querySelectorAll('[data-viewer-step]').forEach(button => { button.hidden = viewerTriggers.length < 2; });
  photoViewer.showModal();
  closePhotoViewer.focus();
}

function stepPhotoViewer(step) {
  if (viewerTriggers.length < 2) return;
  viewerIndex = (viewerIndex + step + viewerTriggers.length) % viewerTriggers.length;
  showInViewer(viewerTriggers[viewerIndex]);
}
photoViewer.querySelectorAll('[data-viewer-step]').forEach(button =>
  button.addEventListener('click', () => stepPhotoViewer(Number(button.dataset.viewerStep))));
photoViewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight') stepPhotoViewer(1);
  if (event.key === 'ArrowLeft') stepPhotoViewer(-1);
});

function setMobileMenuOpen(isOpen) {
  mobileNav.classList.toggle('open', isOpen);
  menuBtn.setAttribute('aria-expanded', String(isOpen));
  menuBtn.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  menuBtn.textContent = isOpen ? '×' : '☰';
}

searchInput.addEventListener('input', renderCards);
priceFilter.addEventListener('change', renderCards);
sortSelect.addEventListener('change', renderCards);
allergenFilter.addEventListener('change', renderCards);
document.querySelectorAll('a[href="#especialidades"]').forEach(link => link.addEventListener('click', resetMenuFilters));
document.querySelectorAll('a[href="#carta"]').forEach(link => {
  if (!link.matches('[data-featured-product]')) link.addEventListener('click', resetMenuFilters);
});
window.addEventListener('hashchange', () => {
  if (window.location.hash === '#carta') resetMenuFilters();
});
menuBtn.addEventListener('click', () => {
  setMobileMenuOpen(!mobileNav.classList.contains('open'));
});
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  setMobileMenuOpen(false);
}));
byId('clearFilters').addEventListener('click', resetMenuFilters);
featuredGrid.addEventListener('click', event => {
  const link = event.target.closest('[data-featured-product]');
  if (!link) return;
  resetMenuFilters();
  const productCard = [...menuGrid.querySelectorAll('.dish')]
    .find(card => card.dataset.productId === link.dataset.featuredProduct);
  if (productCard) {
    window.setTimeout(() => window.cartaReveal?.(productCard), 0);
  }
});
document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-photo-trigger]')
    || event.target.closest('.dish')?.querySelector('[data-photo-trigger]');
  if (trigger) openPhotoViewer(trigger);
});
closePhotoViewer.addEventListener('click', () => photoViewer.close());
photoViewer.addEventListener('click', event => {
  if (event.target === photoViewer) photoViewer.close();
});
photoViewer.addEventListener('close', () => {
  photoViewerImage.removeAttribute('src');
  if (lastPhotoTrigger && lastPhotoTrigger.isConnected && !lastPhotoTrigger.closest('[hidden]')) lastPhotoTrigger.focus();
  lastPhotoTrigger = null;
});
document.getElementById('year').textContent = new Date().getFullYear();

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobileNav.classList.contains('open')) {
    setMobileMenuOpen(false);
    menuBtn.focus();
  }
});

if (window.location.hash === '#carta') searchInput.value = '';

renderSite();
initializeFeaturedCarousel();
window.addEventListener('load', startFeaturedCarousel);
initializeGoogleReviews();
document.querySelectorAll('.photo-trigger img[data-photo-id]').forEach(bindPhotoFallback);
applyPhotoEdits();
loadPublished();
window.setInterval(renderOpenStatus, 60000);

// El mapa de Google solo se carga si el visitante lo pide
byId('loadMap').addEventListener('click', () => {
  const map = document.createElement('iframe');
  map.src = 'https://www.google.com/maps?q=38.1049729%2C-3.6202826&z=17&output=embed';
  map.title = 'Mapa de la ubicación en Google Maps, Linares';
  map.referrerPolicy = 'no-referrer-when-downgrade';
  map.allowFullscreen = true;
  byId('mapConsent').replaceWith(map);
  map.focus();
});

const legalDialog = byId('legalDialog');
byId('openLegal').addEventListener('click', () => { legalDialog.showModal(); legalDialog.scrollTop = 0; });
byId('closeLegal').addEventListener('click', () => legalDialog.close());
legalDialog.addEventListener('click', event => { if (event.target === legalDialog) legalDialog.close(); });

// Contador de páginas vistas: suma uno al total del día, sin cookies ni identificadores
function countVisit() {
  if (!config.supabaseUrl || window.location.protocol !== 'https:') return;
  if (performance.getEntriesByType('navigation')[0]?.type === 'reload') return;
  try { if (sessionStorage.getItem('santa-ana-sesion')) return; } catch { /* sin almacenamiento */ }
  fetch(`${config.supabaseUrl}/rest/v1/rpc/registrar_visita`, {
    method: 'POST', keepalive: true, headers: { apikey: config.supabaseKey, 'Content-Type': 'application/json' }, body: '{}'
  }).catch(() => { /* el contador nunca afecta a la web */ });
}
countVisit();
