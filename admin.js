/* Acceso y panel de administración. Usa Supabase (Auth + base de datos + Storage) sin librerías.
   La contraseña nunca se guarda: solo se envía al servicio de autenticación y se descarta. */
(() => {
  const cfg = window.SANTA_ANA_CONFIG || {};
  const $ = (selector, root = document) => root.querySelector(selector);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const eur = value => value === null || value === undefined ? 'Consultar' : euro.format(value);
  const sessionKey = 'santa-ana-sesion';
  const prefKey = 'santa-ana-panel';
  const pref = (() => { try { return JSON.parse(localStorage.getItem(prefKey)) || {}; } catch { return {}; } })();
  const savePref = () => { try { localStorage.setItem(prefKey, JSON.stringify(pref)); } catch { /* sin almacenamiento */ } };
  pref.minutes = pref.minutes || 30;

  let overlay, panelRoot, session = null, draft = null, view = 'inicio', editing = null, logRows = null, visits = null;
  let idleTimer = 0, refreshTimer = 0, audio = null;
  const clone = value => JSON.parse(JSON.stringify(value));
  const isDirty = () => draft && JSON.stringify(draft) !== JSON.stringify(publishedSite);

  /* ---------- sonido opcional ---------- */
  function tone(freq, length = .25, gain = .05) {
    if (!pref.sound) return;
    try {
      audio = audio || new AudioContext();
      const osc = audio.createOscillator(), vol = audio.createGain();
      osc.frequency.value = freq; osc.type = 'sine';
      vol.gain.setValueAtTime(gain, audio.currentTime);
      vol.gain.exponentialRampToValueAtTime(.0001, audio.currentTime + length);
      osc.connect(vol).connect(audio.destination);
      osc.start(); osc.stop(audio.currentTime + length);
    } catch { /* sin audio */ }
  }

  /* ---------- servicio ---------- */
  const api = async (path, { method = 'GET', body, headers = {}, auth = true, raw = false } = {}) => {
    const response = await fetch(`${cfg.supabaseUrl}${path}`, {
      method, cache: 'no-store',
      headers: { apikey: cfg.supabaseKey, ...(auth && session ? { Authorization: `Bearer ${session.access_token}` } : {}), ...(body && !raw ? { 'Content-Type': 'application/json' } : {}), ...headers },
      body: body ? (raw ? body : JSON.stringify(body)) : undefined
    });
    if (response.status === 401 && auth && session) { endSession('La sesión ha caducado. Vuelve a entrar.'); throw new Error('Sesión caducada.'); }
    if (!response.ok) {
      const detail = await response.json().catch(() => ({}));
      throw Object.assign(new Error(detail.msg || detail.message || detail.error_description || `Error ${response.status}`), { status: response.status });
    }
    return response.status === 204 ? null : response.json().catch(() => null);
  };

  function storeSession(data) {
    session = { access_token: data.access_token, refresh_token: data.refresh_token, expires_at: Date.now() + (data.expires_in - 60) * 1000 };
    try { sessionStorage.setItem(sessionKey, JSON.stringify(session)); } catch { /* solo en memoria */ }
    clearTimeout(refreshTimer);
    refreshTimer = setTimeout(refreshSession, Math.max(5000, session.expires_at - Date.now()));
  }
  async function refreshSession() {
    try {
      storeSession(await api('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: { refresh_token: session.refresh_token }, auth: false }));
    } catch { endSession('La sesión ha caducado. Vuelve a entrar.'); }
  }
  function endSession(message = '') {
    session = null; draft = null; editing = null; logRows = null; visits = null;
    clearTimeout(idleTimer); clearTimeout(refreshTimer);
    try { sessionStorage.removeItem(sessionKey); } catch { /* nada */ }
    document.documentElement.classList.remove('previewing');
    if (publishedSite) renderSite(publishedSite);
    if (overlay) showLogin(message);
  }
  function touch() {
    clearTimeout(idleTimer);
    if (session) idleTimer = setTimeout(() => endSession('Sesión cerrada por inactividad.'), pref.minutes * 60000);
  }
  ['pointerdown', 'keydown'].forEach(name => document.addEventListener(name, touch, true));

  /* ---------- intentos repetidos ---------- */
  const lockKey = 'santa-ana-intentos';
  const lockState = () => { try { return JSON.parse(localStorage.getItem(lockKey)) || { n: 0, until: 0 }; } catch { return { n: 0, until: 0 }; } };
  const setLock = state => { try { localStorage.setItem(lockKey, JSON.stringify(state)); } catch { /* nada */ } };

  /* ---------- pantalla de acceso ---------- */
  function ensureOverlay() {
    if (overlay) return;
    overlay = document.createElement('div');
    overlay.id = 'ceoOverlay';
    overlay.hidden = true;
    overlay.innerHTML = '<canvas class="ceo-particles" aria-hidden="true"></canvas><div class="ceo-stage"></div>';
    document.body.append(overlay);
    startParticles($('canvas', overlay));
  }

  function startParticles(canvas) {
    const ctx = canvas.getContext('2d');
    let dots = [], running = true;
    const size = () => { canvas.width = innerWidth; canvas.height = innerHeight; dots = Array.from({ length: Math.min(70, Math.floor(innerWidth / 18)) }, () => ({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, r: Math.random() * 1.8 + .4, v: Math.random() * .3 + .08, a: Math.random() * .5 + .15 })); };
    size(); addEventListener('resize', size);
    (function frame() {
      if (!running) return;
      if (!overlay.hidden) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        dots.forEach(d => { d.y -= d.v; if (d.y < -4) { d.y = canvas.height + 4; d.x = Math.random() * canvas.width; } ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 7); ctx.fillStyle = `rgba(205,167,92,${d.a})`; ctx.fill(); });
      }
      requestAnimationFrame(frame);
    })();
  }

  function openAccess() {
    ensureOverlay();
    const gear = $('#adminGear');
    document.body.classList.add('ceo-open');
    overlay.hidden = false;
    overlay.className = 'ceo-in';
    tone(220, .5, .04);
    // La tuerca viaja desde su esquina al centro y se convierte en el emblema del acceso
    const box = gear.getBoundingClientRect();
    overlay.style.setProperty('--gx', `${box.left + box.width / 2}px`);
    overlay.style.setProperty('--gy', `${box.top + box.height / 2}px`);
    if (session) showPanel(); else showLogin();
  }

  const gearSvg = () => $('#adminGear svg').outerHTML;

  function showLogin(message = '') {
    ensureOverlay(); overlay.hidden = false; document.body.classList.add('ceo-open');
    const stage = $('.ceo-stage', overlay);
    stage.className = 'ceo-stage login';
    stage.innerHTML = `
      <button class="ceo-sound" type="button" aria-pressed="${Boolean(pref.sound)}" title="Sonido">${pref.sound ? '♪ Sonido activado' : '♪ Sonido desactivado'}</button>
      <button class="ceo-back" type="button">Volver a la web</button>
      <form class="ceo-card" autocomplete="off" novalidate>
        <div class="ceo-emblem">${gearSvg()}</div>
        <h2>EL RINCÓN DE LINARES</h2>
        <p class="ceo-kicker">CEO ACCESS</p>
        <p class="ceo-sub">Acceso restringido</p>
        <label class="ceo-field"><input id="ceoUser" name="u" type="text" required autocapitalize="off" autocomplete="username" spellcheck="false" placeholder=" "><span>USUARIO</span></label>
        <label class="ceo-field"><input id="ceoPass" name="p" type="password" required autocomplete="current-password" placeholder=" "><span>CONTRASEÑA</span></label>
        <p class="ceo-error" role="alert">${esc(message)}</p>
        <button class="ceo-submit" type="submit">ACCEDER AL PANEL CEO</button>
      </form>`;
    $('.ceo-back', stage).onclick = closeOverlay;
    $('.ceo-sound', stage).onclick = event => { pref.sound = !pref.sound; savePref(); event.currentTarget.textContent = pref.sound ? '♪ Sonido activado' : '♪ Sonido desactivado'; tone(440, .15); };
    $('form', stage).addEventListener('input', () => { tone(660 + Math.random() * 80, .04, .015); });
    $('form', stage).addEventListener('submit', submitLogin);
    setTimeout(() => $('#ceoUser').focus(), 700);
  }

  function closeOverlay() {
    overlay.className = 'ceo-out';
    setTimeout(() => { overlay.hidden = true; document.body.classList.remove('ceo-open'); }, 450);
  }

  async function submitLogin(event) {
    event.preventDefault();
    const form = event.currentTarget, error = $('.ceo-error', form), button = $('.ceo-submit', form);
    const user = $('#ceoUser').value.trim().toLowerCase(), pass = $('#ceoPass').value;
    const fail = text => { error.textContent = text; form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake'); tone(130, .3, .05); };
    const lock = lockState();
    if (lock.until > Date.now()) return fail(`Demasiados intentos. Espera ${Math.ceil((lock.until - Date.now()) / 1000)} s.`);
    if (!cfg.supabaseUrl || !cfg.supabaseKey) return fail('Falta conectar el servicio de acceso. Sigue la guía PANEL.md.');
    if (!user || !pass) return fail('Escribe usuario y contraseña.');
    button.disabled = true; button.textContent = 'COMPROBANDO…';
    try {
      const email = user.includes('@') ? user : `${user}@${cfg.loginDomain || 'ambigu.app'}`;
      const data = await api('/auth/v1/token?grant_type=password', { method: 'POST', body: { email, password: pass }, auth: false });
      $('#ceoPass').value = '';
      setLock({ n: 0, until: 0 });
      storeSession(data);
      tone(523, .2); setTimeout(() => tone(784, .4), 160);
      const stage = $('.ceo-stage', overlay);
      stage.classList.add('granted');
      await new Promise(resolve => setTimeout(resolve, 1100));
      await showPanel();
    } catch (problem) {
      const n = lock.n + 1;
      setLock({ n, until: n >= 4 ? Date.now() + Math.min(900, 15 * 2 ** (n - 4)) * 1000 : 0 });
      button.disabled = false; button.textContent = 'ACCEDER AL PANEL CEO';
      fail(problem.status === 400 || problem.status === 422 ? 'Usuario o contraseña incorrectos.' : problem.status === 429 ? 'Demasiados intentos. Espera unos minutos.' : 'No se pudo conectar con el servicio.');
    }
  }

  /* ---------- panel ---------- */
  async function showPanel() {
    touch();
    try { await loadPublished(); } catch { /* se usa lo que haya */ }
    draft = clone(publishedSite);
    view = 'inicio'; editing = null;
    const stage = $('.ceo-stage', overlay);
    stage.className = 'ceo-stage panel';
    stage.innerHTML = '<div class="ceo-shell"></div>';
    panelRoot = $('.ceo-shell', stage);
    renderPanel();
  }

  const nav = [
    ['inicio', '◈', 'Inicio'], ['carta', '✏️', 'Carta'], ['categorias', '☰', 'Categorías'], ['web', '🌐', 'Personalizar web'],
    ['imagenes', '🖼️', 'Imágenes'], ['horario', '🕒', 'Horario'], ['menusemanal', '🍽️', 'Menú semanal'], ['estadisticas', '📊', 'Estadísticas'], ['historial', '🕐', 'Historial'], ['config', '⚙️', 'Configuración']
  ];

  function renderPanel() {
    if (!panelRoot) return;
    const keepScroll = $('.ceo-main', panelRoot)?.scrollTop || 0;
    const dirty = isDirty();
    panelRoot.innerHTML = `
      <aside class="ceo-side">
        <div class="ceo-logo"><span class="ceo-mini-gear">${gearSvg()}</span><div><strong>EL RINCÓN DE LINARES</strong><small>Panel de administración</small></div></div>
        <nav aria-label="Panel">${nav.map(([id, icon, label]) => `<button type="button" data-view="${id}" ${view === id ? 'aria-current="page"' : ''}><span aria-hidden="true">${icon}</span><b>${label}</b></button>`).join('')}</nav>
        <button class="ceo-logout" type="button" data-act="logout">Cerrar sesión</button>
      </aside>
      <section class="ceo-main">
        <header class="ceo-top">
          <div><p class="ceo-kicker">CEO CONTROL CENTER</p><h2>${esc(nav.find(n => n[0] === view)[2])}</h2></div>
          <div class="ceo-actions">
            <span class="ceo-dirty" ${dirty ? '' : 'hidden'}>● Cambios sin publicar</span>
            <button type="button" class="ghost" data-act="preview">PREVISUALIZAR</button>
            <button type="button" class="ghost" data-act="discard" ${dirty ? '' : 'disabled'}>DESCARTAR CAMBIOS</button>
            <button type="button" class="gold" data-act="publish" ${dirty ? '' : 'disabled'}>PUBLICAR CAMBIOS</button>
          </div>
        </header>
        <p class="ceo-status" role="status" aria-live="polite"></p>
        <div class="ceo-view">${views[view]()}</div>
      </section>`;
    $('.ceo-main', panelRoot).scrollTop = keepScroll;
    if (view === 'historial' && !logRows) loadLog();
    if (view === 'estadisticas' && !visits) loadVisits();
  }
  const status = (text, bad = false) => { const el = $('.ceo-status', panelRoot); if (el) { el.textContent = text; el.classList.toggle('bad', bad); } };
  const mutate = fn => { fn(); renderPanel(); };

  const productRows = () => draft.products;
  const productThumb = p => {
    const edit = draft.photos[p.id];
    const src = edit?.src || (menuItems.find(m => m.image === p.id) ? `assets/products/web-sm/${p.id.replace(/\.[^.]+$/, '.webp')}` : '');
    return src ? `<img src="${esc(src)}" alt="">` : '<span class="nophoto">Sin foto</span>';
  };

  function allergenFields(p) {
    const { names, other, none } = parseAllergens(p.allergens);
    return `
        <fieldset class="allergens"><legend>Alérgenos</legend>
          <p class="hint">Marca los que lleve. Si no marcas nada, el producto figura como «sin información» y no sale al filtrar por alérgenos.</p>
          <div class="checks">${allergenList.map(([name]) => `<label class="check"><input type="checkbox" name="allergen" value="${esc(name)}" ${names.includes(name) ? 'checked' : ''}> ${esc(name)}</label>`).join('')}
          <label class="check"><input type="checkbox" name="allergen" value="${esc(noAllergens)}" ${none ? 'checked' : ''}> <b>${esc(noAllergens)}</b></label></div>
          <label>Otros <small>opcional</small><input name="allergenOther" maxlength="60" value="${esc(other.join(', '))}"></label>
        </fieldset>`;
  }

  function productForm(p, isNew) {
    return `
      <form class="ceo-form" data-form="product" data-id="${esc(p.id)}">
        <h3>${isNew ? 'Crear producto' : 'Editar producto'}</h3>
        <div class="grid2">
          <label>Nombre del producto<input name="name" maxlength="100" required value="${esc(p.name)}"></label>
          <label>Precio (€) <small>vacío = «Consultar»</small><input name="price" type="number" min="0" step="0.01" inputmode="decimal" value="${p.price ?? ''}"></label>
          <label>Categoría<select name="category">${draft.categories.map(c => `<option ${c.name === p.category ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></label>
          <label>Imagen<input name="image" type="file" accept="image/*"></label>
        </div>
        <label>Descripción<textarea name="desc" maxlength="300" rows="2">${esc(p.desc)}</textarea></label>
        <div class="grid2">
          <label>Ingredientes <small>opcional</small><input name="ingredients" maxlength="200" value="${esc(p.ingredients || '')}"></label>
          <label>Opciones <small>p. ej. «Pan blanco o integral»</small><input name="options" maxlength="120" value="${esc(p.options || '')}"></label>
          <label>Suplementos <small>uno por línea: Queso | 0,50</small><textarea name="extras" rows="2">${esc((p.extras || []).map(e => `${e.name}${e.price === null ? '' : ` | ${String(e.price).replace('.', ',')}`}`).join('\n'))}</textarea></label>
        </div>
        ${allergenFields(p)}
        <div class="checks">
          <label class="check"><input type="checkbox" name="visible" ${p.visible ? 'checked' : ''}> Disponible en la carta</label>
          <label class="check"><input type="checkbox" name="featured" ${p.featured ? 'checked' : ''}> Producto destacado</label>
          <label class="check"><input type="checkbox" name="special" ${p.special ? 'checked' : ''}> Mostrar en especialidades</label>
        </div>
        <div class="row">
          <button class="gold" type="submit">${isNew ? 'CREAR PRODUCTO' : 'Guardar cambios'}</button>
          <button class="ghost" type="button" data-act="cancel-edit">Cancelar</button>
          ${isNew ? '' : '<button class="danger" type="button" data-act="delete-product">Eliminar producto</button>'}
        </div>
      </form>`;
  }

  const views = {
    inicio() {
      const active = draft.products.filter(p => p.visible).length;
      const last = logRows?.[0]?.creado || publishedSite && lastPublishedAt;
      return `
        <div class="stats">
          <div><small>PRODUCTOS</small><strong>${draft.products.length}</strong></div>
          <div><small>CATEGORÍAS</small><strong>${draft.categories.length}</strong></div>
          <div><small>PRODUCTOS ACTIVOS</small><strong>${active}</strong></div>
          <div><small>ÚLTIMA MODIFICACIÓN</small><strong class="small">${last ? new Date(last).toLocaleString('es-ES', { dateStyle: 'medium', timeStyle: 'short' }) : 'Sin cambios aún'}</strong></div>
        </div>
        <div class="quick">
          <button data-view="carta">✏️ Editar carta</button><button data-act="new-product">➕ Añadir producto</button><button data-view="imagenes">🖼️ Gestionar imágenes</button>
          <button data-view="web">🌐 Personalizar web</button><button data-view="estadisticas">📊 Estadísticas</button><button data-view="historial">🕐 Historial</button><button data-view="config">⚙️ Configuración</button>
        </div>
        <p class="hint">Los cambios se preparan aquí y no se ven en la web hasta pulsar <b>PUBLICAR CAMBIOS</b>. Con <b>PREVISUALIZAR</b> ves cómo quedará.</p>`;
    },
    carta() {
      if (editing) {
        const p = editing === 'new' ? { id: 'new', name: '', desc: '', price: null, category: draft.categories[0]?.name || '', visible: true, featured: false, special: false, options: '', extras: [], ingredients: '', allergens: '' } : draft.products.find(x => x.id === editing);
        return productForm(p, editing === 'new');
      }
      const groups = draft.categories.map(c => [c, draft.products.filter(p => p.category === c.name)]);
      return `<div class="row"><button class="gold" data-act="new-product">+ CREAR PRODUCTO</button></div>` + groups.map(([c, list]) => `
        <h3 class="grp">${esc(c.name)}${c.hidden ? ' <em>(oculta)</em>' : ''}</h3>
        <div class="plist">${list.map((p, i) => `
          <div class="prow${p.visible ? '' : ' off'}">
            <div class="thumb">${productThumb(p)}</div>
            <div class="pinfo"><b>${esc(p.name)}</b><small>${esc(p.desc)}</small></div>
            <div class="pprice">${eur(p.price)}</div>
            <div class="pbtn">
              <button title="Subir" data-move="${esc(p.id)}" data-dir="-1" ${i === 0 ? 'disabled' : ''}>↑</button>
              <button title="Bajar" data-move="${esc(p.id)}" data-dir="1" ${i === list.length - 1 ? 'disabled' : ''}>↓</button>
              <button title="${p.visible ? 'Desactivar' : 'Activar'}" data-toggle="${esc(p.id)}">${p.visible ? 'ON' : 'OFF'}</button>
              <button data-edit="${esc(p.id)}">Editar</button>
            </div>
          </div>`).join('') || '<p class="hint">Sin productos.</p>'}</div>`).join('');
    },
    categorias() {
      return `
        <form class="ceo-form inline" data-form="newcat"><label>Nueva categoría<input name="name" maxlength="40" required></label><button class="gold">+ NUEVA CATEGORÍA</button></form>
        <div class="plist">${draft.categories.map((c, i) => `
          <div class="prow${c.hidden ? ' off' : ''}">
            <div class="pinfo"><b>${esc(c.name)}</b><small>${draft.products.filter(p => p.category === c.name).length} productos${c.hidden ? ' · oculta' : ''}${c.desc ? ` · ${esc(c.desc)}` : ''}</small></div>
            <div class="pbtn">
              <button data-cmove="${i}" data-dir="-1" ${i === 0 ? 'disabled' : ''}>↑</button><button data-cmove="${i}" data-dir="1" ${i === draft.categories.length - 1 ? 'disabled' : ''}>↓</button>
              <button data-crename="${i}">Renombrar</button><button data-cdesc="${i}">Descripción</button><button data-chide="${i}">${c.hidden ? 'Mostrar' : 'Ocultar'}</button><button class="danger" data-cdel="${i}">Eliminar</button>
            </div>
          </div>`).join('')}</div>`;
    },
    web() {
      const field = (key, label, area = false, hint = '') => {
        const value = key in draft.texts ? draft.texts[key] : (textDefaults[key] ?? '');
        return `<label>${label}${hint ? ` <small>${hint}</small>` : ''}${area ? `<textarea data-text="${key}" rows="3" maxlength="1200">${esc(value)}</textarea>` : `<input data-text="${key}" maxlength="200" value="${esc(value)}">`}</label>`;
      };
      const figure = (key, label, type, attrs) => `<label>${label}<input data-figure="${key}" type="${type}" ${attrs} value="${esc(draft.figures[key])}"></label>`;
      return `
        <div class="ceo-form"><h3>Portada</h3><div class="grid2">${field('title1', 'Título principal (parte 1)')}${field('title2', 'Título principal (parte 2, en dorado)')}${field('hero-place', 'Texto sobre el título')}${field('subtitle', 'Subtítulo')}</div>${field('hero-text', 'Texto de presentación', true)}
        <div class="grid2">${field('btn-menu', 'Botón principal')}${field('btn-directions', 'Botón «Cómo llegar»')}${field('menu-title', 'Título de la carta')}${field('promo', 'Mensaje promocional (franja dorada)', true, 'vacío = no se muestra')}</div></div>
        <div class="ceo-form"><h3>Negocio</h3>${field('about', 'Descripción / biografía del negocio', true, 'vacío = no se muestra')}<div class="grid2">${field('brand1', 'Nombre del logo (línea 1)')}${field('brand2', 'Nombre del logo (línea 2)')}${field('footer-brand', 'Nombre en el pie')}${field('phone', 'Teléfono')}</div>${field('address', 'Dirección', true)}${field('hours', 'Nota sobre el horario', true, 'opcional; las horas se ponen en «Horario»')}${field('legal-owner', 'Titular para el aviso legal', true, 'nombre de la asociación, NIF y correo de contacto; es público')}
        <div class="grid2">${field('social-instagram', 'Instagram (enlace https://…)')}${field('social-facebook', 'Facebook (enlace)')}${field('social-tiktok', 'TikTok (enlace)')}${field('social-whatsapp', 'WhatsApp (enlace)')}</div></div>
        <div class="ceo-form"><h3>Textos de secciones y botones</h3><div class="grid2">${['specialty-title:Título de especialidades', 'specialty-text:Texto de especialidades', 'space-title:Título «Más que una carta»', 'dining-title:Título comedor', 'dining-text:Texto comedor', 'terrace-title:Título terraza', 'terrace-text:Texto terraza', 'location-title:Título ubicación', 'location-text:Texto ubicación', 'btn-location:Botón localización', 'btn-call:Botón llamar', 'nav-inicio:Menú: Inicio', 'nav-carta:Menú: Carta', 'nav-especialidades:Menú: Especialidades', 'nav-espacio:Menú: Nuestro espacio', 'nav-opiniones:Menú: Opiniones', 'nav-ubicacion:Menú: Ubicación', 'nav-contacto:Menú: Contacto'].map(s => { const [k, l] = s.split(':'); return field(k, l); }).join('')}</div></div>
        <div class="ceo-form"><h3>Datos de Google</h3>
          <div class="grid2">${figure('views', 'Visualizaciones de la ficha', 'number', 'min="0" step="1"')}${figure('viewsLabel', 'Texto de las visualizaciones', 'text', 'maxlength="80"')}</div>
          <p class="hint">La puntuación y el número de reseñas llegan solos desde Google. Los de abajo solo se ven si Google no responde: copia los de tu ficha.</p>
          <div class="grid2">${figure('count', 'Número de reseñas', 'number', 'min="0" step="1"')}${figure('average', 'Valoración media', 'number', 'min="0" max="5" step="0.1"')}</div>
          ${figure('note', 'Nota con la fecha de esos datos', 'text', 'maxlength="160"')}</div>`;
    },
    horario() {
      const row = (day, i) => `
        <div class="hrow"><b>${dayNames[i]}</b>
          <select data-day="${i}" aria-label="${dayNames[i]}">${[['', 'Sin indicar'], ['open', 'Abierto'], ['closed', 'Cerrado']].map(([v, l]) => `<option value="${v}" ${day.state === v ? 'selected' : ''}>${l}</option>`).join('')}</select>
          ${day.state === 'open' ? `<span class="htimes">${[0, 1, 2, 3].map(k => `<input type="time" data-time="${i}" data-k="${k}" value="${esc(day.times[k])}" aria-label="${dayNames[i]}, tramo ${k < 2 ? 1 : 2}, ${k % 2 ? 'cierre' : 'apertura'}">${k === 0 || k === 2 ? '<i>a</i>' : k === 1 ? '<i>y</i>' : ''}`).join('')}</span>` : ''}
        </div>`;
      return `
        <div class="ceo-form"><h3>Horario semanal</h3>
          <p class="hint">La web enseña el horario y si estáis abiertos en ese momento. El segundo tramo es opcional. Si cerráis pasada la medianoche, pon la hora tal cual (20:00 a 01:00).</p>
          ${draft.schedule.map(row).join('')}
          <div class="row"><button type="button" class="ghost" data-act="copy-monday">Copiar el lunes al resto</button></div></div>
        <form class="ceo-form" data-form="closure"><h3>Festivos y días de cierre</h3>
          <div class="grid2"><label>Fecha<input type="date" name="date" required></label><label>Motivo <small>opcional</small><input name="note" maxlength="60"></label></div>
          <div class="row"><button class="gold" type="submit">AÑADIR DÍA DE CIERRE</button></div>
          <div class="plist">${draft.closures.map((c, i) => `<div class="prow"><div class="pinfo"><b>${new Date(`${c.date}T12:00:00Z`).toLocaleDateString('es-ES', { dateStyle: 'long', timeZone: 'UTC' })}</b><small>${esc(c.note)}</small></div><div class="pbtn"><button type="button" class="danger" data-closure-del="${i}">Eliminar</button></div></div>`).join('')}</div></form>`;
    },
    imagenes() {
      const card = (id, title, fallback) => {
        const edit = draft.photos[id] || {};
        const src = edit.src || fallback;
        return `<div class="icard"><div class="ipreview">${src && !edit.removed ? `<img src="${esc(src)}" alt="" style="object-position:${edit.x ?? 50}% ${edit.y ?? 50}%;transform:scale(${edit.zoom ?? 1})">` : '<span class="nophoto">Sin foto</span>'}</div>
          <b>${esc(title)}</b>
          <label class="up">Subir / sustituir<input type="file" accept="image/*" data-photo-file="${esc(id)}"></label>
          <div class="row"><button class="ghost" data-photo-del="${esc(id)}">Eliminar</button><button class="ghost" data-photo-reset="${esc(id)}">Restaurar</button></div>
          <label class="rng">Zoom<input type="range" min="1" max="2.5" step=".05" value="${edit.zoom ?? 1}" data-photo-adj="${esc(id)}" data-k="zoom"></label>
          <label class="rng">Horizontal<input type="range" min="0" max="100" value="${edit.x ?? 50}" data-photo-adj="${esc(id)}" data-k="x"></label>
          <label class="rng">Vertical<input type="range" min="0" max="100" value="${edit.y ?? 50}" data-photo-adj="${esc(id)}" data-k="y"></label></div>`;
      };
      return `<p class="hint">Las imágenes se optimizan solas (WebP, máx. 1600 px) antes de publicarse. Las de los productos se cambian también desde «Carta».</p>
        <div class="igrid">${card('hero', 'Imagen principal (portada)', heroImage)}${card('logo', 'Logo (círculo de la cabecera)', '')}${spacePhotos.map(s => card(s.id, s.title, s.src)).join('')}
        ${draft.products.map(p => card(p.id, p.name, getOriginalImage(p.id))).join('')}</div>`;
    },
    menusemanal() {
      const m = draft.weeklyMenu;
      return `<div class="ceo-form"><label class="check"><input type="checkbox" data-wm="visible" ${m.visible ? 'checked' : ''}> Mostrar el menú semanal en la web</label>
        <label>Título<input data-wm="title" maxlength="80" value="${esc(m.title)}"></label><label>Titular o fecha<input data-wm="date" maxlength="80" value="${esc(m.date)}"></label>
        <label>Aviso y horarios<textarea data-wm="message" rows="4" maxlength="600">${esc(m.message)}</textarea></label>
        <div class="igrid">${[0, 1].map(i => `<div class="icard"><div class="ipreview">${m.images[i] ? `<img src="${esc(m.images[i])}" alt="">` : '<span class="nophoto">Sin foto</span>'}</div><label class="up">Foto ${i + 1}<input type="file" accept="image/*" data-wm-file="${i}"></label>${m.images[i] ? `<button class="ghost" data-wm-del="${i}">Quitar foto</button>` : ''}</div>`).join('')}</div>
        <p class="hint">Cuando haya menú: rellénalo, marca «Mostrar» y pulsa PUBLICAR CAMBIOS. Lo verá todo el mundo.</p></div>`;
    },
    estadisticas() {
      const per = draft.categories.map(c => { const l = draft.products.filter(p => p.category === c.name && p.price !== null); return [c.name, draft.products.filter(p => p.category === c.name).length, l.length ? l.reduce((s, p) => s + p.price, 0) / l.length : null]; });
      const max = Math.max(1, ...per.map(r => r[1]));
      return `<div class="stats"><div><small>RESEÑAS EN GOOGLE</small><strong>${draft.figures.count}</strong></div><div><small>VALORACIÓN</small><strong>${draft.figures.average.toLocaleString('es-ES')}</strong></div><div><small>VISUALIZACIONES</small><strong>${draft.figures.views.toLocaleString('es-ES')}</strong></div></div>
        <h3 class="grp">Productos y precio medio por categoría</h3><div class="bars">${per.map(([n, c, a]) => `<div class="bar"><span>${esc(n)}</span><i style="--w:${c / max * 100}%"></i><b>${c} · ${a === null ? '—' : eur(a)}</b></div>`).join('')}</div>
        ${visitsMarkup()}
        <p class="hint">Las cifras de Google de arriba son las guardadas en «Personalizar web».</p>`;
    },
    historial() {
      if (!logRows) return '<p class="hint">Cargando…</p>';
      if (!logRows.length) return '<p class="hint">Todavía no hay cambios publicados.</p>';
      return `<div class="log">${logRows.map(r => `<article><time>${new Date(r.creado).toLocaleString('es-ES', { dateStyle: 'short', timeStyle: 'short' }).replace(', ', ' — ')}</time>
        <ul>${r.cambios.map(c => `<li><b>${esc(c.t)}</b>${c.d ? `<br><span>${esc(c.d)}</span>` : ''}</li>`).join('')}</ul><button class="ghost" data-revert="${r.id}">REVERTIR CAMBIO</button></article>`).join('')}</div>
        <p class="hint">«Revertir» carga esa versión como borrador; después tienes que publicarla.</p>`;
    },
    config() {
      return `<div class="ceo-form"><h3>Sesión</h3><label>La sesión se cierra tras estos minutos sin actividad<select data-pref="minutes">${[10, 15, 30, 60, 120].map(m => `<option value="${m}" ${pref.minutes === m ? 'selected' : ''}>${m} minutos</option>`).join('')}</select></label>
        <label class="check"><input type="checkbox" data-pref="sound" ${pref.sound ? 'checked' : ''}> Sonidos suaves del panel</label>
        <button class="danger" data-act="logout">Cerrar sesión ahora</button></div>
        <p class="hint">La contraseña se cambia en Supabase (Authentication → Users). Nunca se guarda en esta web.</p>`;
    }
  };
  let lastPublishedAt = '';

  /* ---------- visitas ---------- */
  async function loadVisits() {
    try { visits = { rows: await api('/rest/v1/visitas?select=dia,paginas&order=dia.desc&limit=30') }; }
    catch (e) { visits = { error: e.message }; }
    if (session && view === 'estadisticas') renderPanel();
  }
  function visitsMarkup() {
    const title = '<h3 class="grp">Visitas a la web</h3>';
    if (!visits) return `${title}<p class="hint">Cargando…</p>`;
    if (visits.error) return `${title}<p class="hint">No se pueden leer las visitas (${esc(visits.error)}). Si es la primera vez, vuelve a ejecutar <b>supabase/setup.sql</b> en Supabase: crea el contador.</p>`;
    const today = localNow().date;
    const byDay = new Map(visits.rows.map(r => [r.dia, r.paginas]));
    const days = Array.from({ length: 30 }, (_, i) => { const day = shiftDate(today, -i); return [day, byDay.get(day) || 0]; });
    const sum = n => days.slice(0, n).reduce((total, [, count]) => total + count, 0).toLocaleString('es-ES');
    const top = Math.max(1, ...days.slice(0, 14).map(d => d[1]));
    return `${title}<div class="stats"><div><small>HOY</small><strong>${sum(1)}</strong></div><div><small>7 DÍAS</small><strong>${sum(7)}</strong></div><div><small>30 DÍAS</small><strong>${sum(30)}</strong></div></div>
      <div class="bars">${days.slice(0, 14).map(([day, count]) => `<div class="bar"><span>${new Date(`${day}T12:00:00Z`).toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' })}</span><i style="--w:${count / top * 100}%"></i><b>${count.toLocaleString('es-ES')}</b></div>`).join('')}</div>
      <p class="hint">Son páginas abiertas, no personas distintas: no se usan cookies ni se identifica a nadie. No cuentan las recargas ni tus visitas con la sesión del panel abierta.</p>`;
  }

  /* ---------- historial ---------- */
  async function loadLog() {
    try { logRows = await api('/rest/v1/historial?select=id,creado,cambios&order=creado.desc&limit=60'); if (logRows[0]) lastPublishedAt = logRows[0].creado; } catch (e) { logRows = []; status(`No se pudo leer el historial: ${e.message}`, true); }
    renderPanel();
  }

  function diff(before, after) {
    const out = [];
    const bp = new Map(before.products.map(p => [p.id, p])), ap = new Map(after.products.map(p => [p.id, p]));
    after.products.forEach(p => {
      const o = bp.get(p.id);
      if (!o) return out.push({ t: 'Nuevo producto creado', d: p.name });
      if (o.price !== p.price) out.push({ t: `Precio ${p.name}`, d: `${eur(o.price)} → ${eur(p.price)}` });
      if (o.name !== p.name) out.push({ t: 'Nombre cambiado', d: `${o.name} → ${p.name}` });
      if (o.desc !== p.desc) out.push({ t: `Descripción de ${p.name}`, d: '' });
      if (o.category !== p.category) out.push({ t: `Categoría de ${p.name}`, d: `${o.category} → ${p.category}` });
      if (o.visible !== p.visible) out.push({ t: `${p.name} ${p.visible ? 'activado' : 'desactivado'}`, d: '' });
      if (o.allergens !== p.allergens) out.push({ t: `Alérgenos de ${p.name}`, d: p.allergens || 'Sin información' });
      if (o.ingredients !== p.ingredients || o.options !== p.options || JSON.stringify(o.extras) !== JSON.stringify(p.extras)) out.push({ t: `Ingredientes, opciones o suplementos de ${p.name}`, d: '' });
      if (o.featured !== p.featured || o.special !== p.special) out.push({ t: `Destacados de ${p.name}`, d: '' });
    });
    before.products.forEach(p => { if (!ap.has(p.id)) out.push({ t: 'Producto eliminado', d: p.name }); });
    if (before.products.map(p => p.id).join() !== after.products.map(p => p.id).join() && !out.length) out.push({ t: 'Orden de productos cambiado', d: '' });
    const bc = JSON.stringify(before.categories), ac = JSON.stringify(after.categories);
    if (bc !== ac) out.push({ t: 'Categorías modificadas', d: after.categories.map(c => c.name).join(', ') });
    Object.keys({ ...before.texts, ...after.texts }).forEach(k => { if ((before.texts[k] ?? '') !== (after.texts[k] ?? '')) out.push({ t: `Texto «${k}» cambiado`, d: String(after.texts[k] ?? '').slice(0, 80) }); });
    if (JSON.stringify(before.photos) !== JSON.stringify(after.photos)) out.push({ t: 'Imágenes modificadas', d: '' });
    if (JSON.stringify(before.weeklyMenu) !== JSON.stringify(after.weeklyMenu)) out.push({ t: 'Menú semanal modificado', d: after.weeklyMenu.visible ? 'Visible' : 'Oculto' });
    if (JSON.stringify(before.schedule) !== JSON.stringify(after.schedule)) out.push({ t: 'Horario modificado', d: '' });
    if (JSON.stringify(before.closures) !== JSON.stringify(after.closures)) out.push({ t: 'Días de cierre modificados', d: '' });
    if (JSON.stringify(before.figures) !== JSON.stringify(after.figures)) out.push({ t: 'Cifras de Google modificadas', d: '' });
    return out.slice(0, 40);
  }

  /* ---------- imágenes ---------- */
  async function optimize(file) {
    if (!file || !file.type.startsWith('image/')) throw new Error('Elige un archivo de imagen.');
    if (file.size > 15 * 1024 * 1024) throw new Error('La imagen pesa más de 15 MB.');
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale); canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/webp', .86));
    if (!blob || blob.type !== 'image/webp') throw new Error('Este navegador no puede optimizar la imagen.');
    return new Promise((resolve, reject) => { const r = new FileReader(); r.onload = () => resolve(r.result); r.onerror = reject; r.readAsDataURL(blob); });
  }
  const setPhoto = (id, patch) => { draft.photos[id] = { src: '', removed: false, zoom: 1, x: 50, y: 50, ...draft.photos[id], ...patch }; };

  async function uploadPending(data) {
    const cache = new Map();
    const up = async value => {
      if (typeof value !== 'string' || !value.startsWith('data:image/')) return value;
      if (cache.has(value)) return cache.get(value);
      const blob = await (await fetch(value)).blob();
      const name = `img/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.webp`;
      await api(`/storage/v1/object/web/${name}`, { method: 'POST', body: blob, raw: true, headers: { 'Content-Type': blob.type, 'x-upsert': 'false' } });
      const url = `${cfg.supabaseUrl}/storage/v1/object/public/web/${name}`;
      cache.set(value, url);
      return url;
    };
    for (const edit of Object.values(data.photos)) edit.src = await up(edit.src);
    data.weeklyMenu.images = await Promise.all(data.weeklyMenu.images.map(up));
    return data;
  }

  /* ---------- publicar / descartar / previsualizar ---------- */
  async function publish() {
    if (!isDirty()) return;
    const incomplete = draft.schedule.findIndex(day => day.state === 'open' && (!dayRanges(day).length || Boolean(day.times[0]) !== Boolean(day.times[1]) || Boolean(day.times[2]) !== Boolean(day.times[3])));
    if (incomplete >= 0) { view = 'horario'; editing = null; renderPanel(); return status(`Completa las horas del ${dayNames[incomplete].toLowerCase()} antes de publicar.`, true); }
    status('Publicando…');
    $('[data-act="publish"]', panelRoot).disabled = true;
    try {
      const fresh = await api('/rest/v1/contenido?id=eq.1&select=version');
      if (fresh[0].version !== publishedVersion) throw new Error('Alguien ha publicado mientras editabas. Descarta los cambios y vuelve a empezar para no pisar nada.');
      const data = await uploadPending(clone(normalizeSite(draft)));
      const changes = diff(publishedSite, data);
      const result = await api(`/rest/v1/contenido?id=eq.1&version=eq.${publishedVersion}`, { method: 'PATCH', headers: { Prefer: 'return=representation' }, body: { datos: data, version: publishedVersion + 1, actualizado: new Date().toISOString() } });
      if (!result?.length) throw new Error('No se pudo guardar: la versión cambió. Recarga el panel.');
      // A partir de aquí ya está publicado: si falla el historial se avisa, pero no se da por fallida la publicación
      const logged = await api('/rest/v1/historial', { method: 'POST', body: { cambios: changes.length ? changes : [{ t: 'Cambios publicados', d: '' }], datos: publishedSite } }).then(() => true, () => false);
      publishedVersion = result[0].version;
      publishedSite = normalizeSite(result[0].datos);
      try { localStorage.setItem(contentCacheKey, JSON.stringify(result[0])); } catch { /* nada */ }
      draft = clone(publishedSite); logRows = null; lastPublishedAt = new Date().toISOString();
      renderSite(publishedSite);
      tone(523, .2); setTimeout(() => tone(659, .3), 140);
      if (!session) return;
      renderPanel(); status(logged ? 'Publicado. Ya lo ve todo el mundo.' : 'Publicado, pero no se pudo guardar en el historial: este cambio no se podrá revertir desde aquí.', !logged);
    } catch (error) {
      if (!session) return;
      renderPanel(); status(`No se pudo publicar: ${error.message}`, true);
    }
  }

  function preview() {
    document.documentElement.classList.add('previewing');
    renderSite(normalizeSite(draft));
    overlay.hidden = true; document.body.classList.remove('ceo-open');
    let bar = $('#previewBar');
    if (!bar) {
      bar = document.createElement('div'); bar.id = 'previewBar';
      bar.innerHTML = '<span>Previsualización: así quedará la web</span><button data-p="back" class="ghost">Volver al panel</button><button data-p="pub" class="gold">PUBLICAR CAMBIOS</button>';
      document.body.append(bar);
      bar.onclick = async event => {
        const kind = event.target.dataset.p; if (!kind) return;
        document.documentElement.classList.remove('previewing'); bar.remove(); renderSite(publishedSite);
        overlay.hidden = false; document.body.classList.add('ceo-open');
        if (kind === 'pub') await publish();
      };
    }
  }

  /* ---------- eventos ---------- */
  document.addEventListener('click', async event => {
    const t = event.target;
    if (t.closest('#adminGear')) return openAccess();
    if (!panelRoot || !panelRoot.contains(t)) return;
    touch();
    const btn = t.closest('button'); if (!btn) return;
    const d = btn.dataset;
    if (d.view) { view = d.view; editing = null; tone(500, .06, .02); return renderPanel(); }
    if (d.edit) { editing = d.edit; return renderPanel(); }
    if (d.move) { const l = draft.products, i = l.findIndex(p => p.id === d.move), dir = Number(d.dir); const cat = l[i].category; let j = i + dir; while (l[j] && l[j].category !== cat) j += dir; if (l[j]) mutate(() => [l[i], l[j]] = [l[j], l[i]]); return; }
    if (d.toggle) return mutate(() => { const p = draft.products.find(x => x.id === d.toggle); p.visible = !p.visible; });
    if (d.cmove !== undefined) { const i = Number(d.cmove), j = i + Number(d.dir), l = draft.categories; return mutate(() => [l[i], l[j]] = [l[j], l[i]]); }
    if (d.chide !== undefined) return mutate(() => { const c = draft.categories[d.chide]; c.hidden = !c.hidden; });
    if (d.crename !== undefined) {
      const c = draft.categories[d.crename], name = (prompt('Nuevo nombre de la categoría', c.name) || '').trim().slice(0, 40);
      if (!name || name === c.name) return;
      if (draft.categories.some(x => x.name.toLowerCase() === name.toLowerCase())) return status('Ya existe una categoría con ese nombre.', true);
      return mutate(() => { draft.products.forEach(p => { if (p.category === c.name) p.category = name; }); c.name = name; });
    }
    if (d.cdesc !== undefined) {
      const c = draft.categories[d.cdesc], text = prompt('Descripción breve de la categoría (opcional, vacío para quitarla)', c.desc || '');
      if (text !== null) mutate(() => { c.desc = text.trim().slice(0, 160); });
      return;
    }
    if (d.cdel !== undefined) {
      const c = draft.categories[d.cdel], n = draft.products.filter(p => p.category === c.name).length;
      if (n) return status(`«${c.name}» tiene ${n} productos. Muévelos a otra categoría antes de eliminarla.`, true);
      if (confirm(`¿Eliminar la categoría «${c.name}»?`)) mutate(() => draft.categories.splice(Number(d.cdel), 1));
      return;
    }
    if (d.photoDel) return mutate(() => setPhoto(d.photoDel, { removed: true }));
    if (d.photoReset) return mutate(() => { delete draft.photos[d.photoReset]; });
    if (d.wmDel !== undefined) return mutate(() => { draft.weeklyMenu.images[d.wmDel] = ''; });
    if (d.closureDel !== undefined) return mutate(() => draft.closures.splice(Number(d.closureDel), 1));
    if (d.revert) { let row; try { row = (await api(`/rest/v1/historial?id=eq.${Number(d.revert)}&select=datos`))[0]; } catch (e) { return status(`No se pudo leer esa versión: ${e.message}`, true); } if (row && confirm('¿Cargar esa versión como borrador?')) { draft = clone(normalizeSite(row.datos)); view = 'inicio'; renderPanel(); status('Versión anterior cargada como borrador. Pulsa PUBLICAR CAMBIOS para aplicarla.'); } return; }
    switch (d.act) {
      case 'logout': return endSession('Sesión cerrada.');
      case 'preview': return preview();
      case 'publish': return publish();
      case 'discard': if (confirm('¿Descartar todos los cambios sin publicar?')) { draft = clone(publishedSite); editing = null; renderPanel(); status('Cambios descartados.'); } return;
      case 'copy-monday': return mutate(() => { draft.schedule = draft.schedule.map(() => clone(draft.schedule[0])); });
      case 'new-product': view = 'carta'; editing = 'new'; return renderPanel();
      case 'cancel-edit': editing = null; return renderPanel();
      case 'delete-product': if (confirm('¿Eliminar este producto? Se podrá recuperar desde el historial.')) { const id = btn.closest('form').dataset.id; draft.products = draft.products.filter(p => p.id !== id); delete draft.photos[id]; editing = null; renderPanel(); } return;
    }
  });

  document.addEventListener('submit', async event => {
    const form = event.target.closest('[data-form]'); if (!form || !panelRoot?.contains(form)) return;
    event.preventDefault(); touch();
    const data = new FormData(form);
    if (form.dataset.form === 'newcat') {
      const name = String(data.get('name')).trim().slice(0, 40);
      if (!name || name.toLowerCase() === 'todas' || draft.categories.some(c => c.name.toLowerCase() === name.toLowerCase())) return status('Escribe un nombre de categoría que no exista.', true);
      return mutate(() => draft.categories.push({ name, hidden: false, desc: '' }));
    }
    if (form.dataset.form === 'closure') {
      const date = String(data.get('date'));
      if (draft.closures.some(c => c.date === date)) return status('Ese día ya está en la lista.', true);
      return mutate(() => { draft.closures.push({ date, note: String(data.get('note')).trim().slice(0, 60) }); draft.closures.sort((a, b) => a.date.localeCompare(b.date)); });
    }
    const isNew = form.dataset.id === 'new';
    const priceText = String(data.get('price')).trim();
    const price = priceText === '' ? null : Number(priceText);
    if (price !== null && !(price >= 0)) return status('El precio no es válido.', true);
    const fields = { name: String(data.get('name')).trim().slice(0, 100), desc: String(data.get('desc')).trim().slice(0, 300), price, category: String(data.get('category')), visible: data.has('visible'), featured: data.has('featured'), special: data.has('special'), options: String(data.get('options')).trim().slice(0, 120), ingredients: String(data.get('ingredients')).trim().slice(0, 200), allergens: [...data.getAll('allergen'), String(data.get('allergenOther')).trim()].filter(Boolean).join(', '),
      extras: String(data.get('extras')).split('\n').map(line => { const [name, price] = line.split('|'); const value = price === undefined || price.trim() === '' ? null : Number(price.trim().replace(',', '.')); return { name: (name || '').trim().slice(0, 60), price: Number.isFinite(value) && value >= 0 ? value : null }; }).filter(e => e.name).slice(0, 8) };
    if (!fields.name) return status('El producto necesita un nombre.', true);
    if (data.getAll('allergen').includes(noAllergens) && (data.getAll('allergen').length > 1 || String(data.get('allergenOther')).trim())) return status(`«${noAllergens}» no se puede combinar con otros alérgenos.`, true);
    try {
      const file = form.elements.image.files[0];
      const photo = file ? await optimize(file) : null;
      let product;
      if (isNew) { product = { id: `p-${Date.now().toString(36)}`, ...fields }; draft.products.push(product); }
      else { product = draft.products.find(p => p.id === form.dataset.id); Object.assign(product, fields); }
      if (photo) setPhoto(product.id, { src: photo, removed: false });
      editing = null; renderPanel(); status(isNew ? 'Producto creado en el borrador.' : 'Cambios guardados en el borrador.');
    } catch (error) { status(error.message, true); }
  });

  document.addEventListener('input', event => {
    const t = event.target; if (!panelRoot?.contains(t)) return;
    const refresh = () => { $('.ceo-dirty', panelRoot).hidden = !isDirty(); panelRoot.querySelectorAll('[data-act="publish"],[data-act="discard"]').forEach(b => { b.disabled = !isDirty(); }); };
    if (t.dataset.text) { draft.texts[t.dataset.text] = t.value; if (t.value === (textDefaults[t.dataset.text] ?? '')) delete draft.texts[t.dataset.text]; refresh(); }
    else if (t.dataset.wm && t.type !== 'checkbox') { draft.weeklyMenu[t.dataset.wm] = t.value; refresh(); }
    else if (t.dataset.time !== undefined) { draft.schedule[t.dataset.time].times[t.dataset.k] = t.value; refresh(); }
    else if (t.dataset.figure) {
      const key = t.dataset.figure;
      if (t.type !== 'number') draft.figures[key] = t.value;
      else if (t.value !== '' && t.validity.valid) draft.figures[key] = Number(t.value);
      refresh();
    }
    else if (t.dataset.photoAdj) { setPhoto(t.dataset.photoAdj, { [t.dataset.k]: Number(t.value) }); refresh(); }
  });

  document.addEventListener('change', async event => {
    const t = event.target; if (!panelRoot?.contains(t)) return;
    touch();
    try {
      if (t.dataset.wm === 'visible') { draft.weeklyMenu.visible = t.checked; return renderPanel(); }
      if (t.dataset.day !== undefined) { const day = draft.schedule[t.dataset.day]; day.state = t.value; if (t.value !== 'open') day.times = ['', '', '', '']; return renderPanel(); }
      if (t.dataset.pref) { pref[t.dataset.pref] = t.type === 'checkbox' ? t.checked : Number(t.value); savePref(); touch(); return; }
      if (t.dataset.photoFile) { setPhoto(t.dataset.photoFile, { src: await optimize(t.files[0]), removed: false }); return renderPanel(); }
      if (t.dataset.wmFile !== undefined) { draft.weeklyMenu.images[Number(t.dataset.wmFile)] = await optimize(t.files[0]); return renderPanel(); }
    } catch (error) { status(error.message, true); }
  });

  window.addEventListener('beforeunload', event => { if (session && isDirty()) { event.preventDefault(); event.returnValue = ''; } });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && overlay && !overlay.hidden && !session) closeOverlay(); });

  // Si la pestaña se recarga, la sesión sigue mientras no caduque (solo hay tokens, nunca contraseña)
  try {
    const saved = JSON.parse(sessionStorage.getItem(sessionKey));
    if (saved && cfg.supabaseUrl) { session = saved; if (saved.expires_at < Date.now()) refreshSession(); else storeSession({ access_token: saved.access_token, refresh_token: saved.refresh_token, expires_in: (saved.expires_at - Date.now()) / 1000 + 60 }); }
  } catch { /* sin sesión previa */ }
  if (location.hash === '#admin') { history.replaceState(null, '', location.pathname + location.search); }
})();
