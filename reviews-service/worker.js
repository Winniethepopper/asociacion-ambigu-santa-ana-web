/**
 * Servicio de reseñas (Cloudflare Worker). Las claves viven aquí, nunca en la web.
 *
 * PROVIDER = "business_profile" (recomendado, ficha propia): todas las reseñas, copia temporal
 *   (las políticas de Google permiten como máximo 30 días) y última copia válida si falla.
 * PROVIDER = "places": máximo 5 reseñas por relevancia. Google NO permite almacenarlas,
 *   así que se piden en cada visita y no hay copia de respaldo.
 *
 * Rutas: GET /reviews (pública) · GET /status, POST /sync, POST /config (con ADMIN_TOKEN).
 */
const MAX_AGE_SECONDS = 30 * 24 * 60 * 60;
const STARS = { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 };
const ALLOWED_HOURS = [1, 3, 6, 12, 24];

async function googleJson(url, init) {
  const response = await fetch(url, init);
  if (!response.ok) throw new Error(`Google respondió ${response.status}`);
  return response.json();
}

async function accessToken(env) {
  const data = await googleJson('https://oauth2.googleapis.com/token', {
    method: 'POST',
    body: new URLSearchParams({
      client_id: env.GOOGLE_CLIENT_ID,
      client_secret: env.GOOGLE_CLIENT_SECRET,
      refresh_token: env.GOOGLE_REFRESH_TOKEN,
      grant_type: 'refresh_token'
    })
  });
  return data.access_token;
}

export async function fromBusinessProfile(env) {
  const token = await accessToken(env);
  const url = new URL(`https://mybusiness.googleapis.com/v4/accounts/${env.GBP_ACCOUNT_ID}/locations/${env.GBP_LOCATION_ID}/reviews`);
  url.searchParams.set('pageSize', '12');
  url.searchParams.set('orderBy', 'updateTime desc');
  const data = await googleJson(url, { headers: { Authorization: `Bearer ${token}` } });
  return {
    source: 'business_profile',
    rating: typeof data.averageRating === 'number' ? data.averageRating : null,
    reviewCount: data.totalReviewCount || 0,
    reviews: (data.reviews || []).filter(review => STARS[review.starRating]).map(review => ({
      authorName: review.reviewer?.displayName || 'Usuario de Google',
      authorPhotoUrl: review.reviewer?.profilePhotoUrl || '',
      rating: STARS[review.starRating],
      text: review.comment || '',
      publishedAt: review.createTime
    }))
  };
}

export async function fromPlaces(env) {
  const data = await googleJson(`https://places.googleapis.com/v1/places/${env.PLACE_ID}?languageCode=es`, {
    headers: {
      'X-Goog-Api-Key': env.PLACES_API_KEY,
      'X-Goog-FieldMask': 'rating,userRatingCount,reviews'
    }
  });
  return {
    source: 'places',
    rating: data.rating ?? null,
    reviewCount: data.userRatingCount || 0,
    reviews: (data.reviews || []).map(review => ({
      authorName: review.authorAttribution?.displayName || 'Usuario de Google',
      authorUrl: review.authorAttribution?.uri || '',
      authorPhotoUrl: review.authorAttribution?.photoUri || '',
      rating: review.rating,
      text: review.originalText?.text || review.text?.text || '',
      publishedAt: review.publishTime,
      relativeTime: review.relativePublishTimeDescription,
      reviewUrl: review.googleMapsUri || ''
    }))
  };
}

const readState = async env => (await env.REVIEWS.get('state', 'json')) || {};
const writeState = async (env, changes) =>
  env.REVIEWS.put('state', JSON.stringify({ ...(await readState(env)), ...changes }));

export async function sync(env) {
  try {
    const data = { ...(await fromBusinessProfile(env)), updatedAt: new Date().toISOString() };
    await env.REVIEWS.put('data', JSON.stringify(data), { expirationTtl: MAX_AGE_SECONDS });
    await writeState(env, { lastSuccess: data.updatedAt, lastError: null });
    return true;
  } catch (error) {
    await writeState(env, { lastError: { at: new Date().toISOString(), message: error.message } });
    return false;
  }
}

export default {
  async scheduled(event, env) {
    if (env.PROVIDER !== 'business_profile') return;
    const { lastSuccess, lastError, hours = 6 } = await readState(env);
    const elapsed = Date.now() - Date.parse(lastSuccess || 0);
    // el cron corre cada hora; se respeta la frecuencia elegida (con 5 min de margen)
    if (!lastSuccess || lastError || elapsed >= hours * 3600e3 - 300e3) await sync(env);
  },

  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    const origin = env.ALLOWED_ORIGIN || 'https://winniethepopper.github.io';
    const headers = {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Headers': 'Authorization, Content-Type',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Cache-Control': 'no-store'
    };
    const json = (body, status = 200) => Response.json(body, { status, headers });
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });

    if (pathname === '/reviews' && request.method === 'GET') {
      if (env.PROVIDER === 'places') {
        try {
          return json({ ...(await fromPlaces(env)), updatedAt: new Date().toISOString() });
        } catch {
          return json({ error: 'Reseñas no disponibles' }, 502);
        }
      }
      let data = await env.REVIEWS.get('data', 'json');
      if (!data && await sync(env)) data = await env.REVIEWS.get('data', 'json');
      if (!data) return json({ error: 'Reseñas no disponibles' }, 503);
      const { lastError } = await readState(env);
      return json({ ...data, stale: Boolean(lastError) });
    }

    if (!env.ADMIN_TOKEN || request.headers.get('Authorization') !== `Bearer ${env.ADMIN_TOKEN}`) {
      return json({ error: 'No autorizado' }, 401);
    }
    if (pathname === '/sync' && request.method === 'POST') {
      if (env.PROVIDER === 'business_profile') await sync(env);
    } else if (pathname === '/config' && request.method === 'POST') {
      const { hours } = await request.json().catch(() => ({}));
      if (!ALLOWED_HOURS.includes(hours)) return json({ error: 'Frecuencia no válida' }, 400);
      await writeState(env, { hours });
    } else if (!(pathname === '/status' && request.method === 'GET')) {
      return json({ error: 'No encontrado' }, 404);
    }
    const { lastSuccess = null, lastError = null, hours = 6 } = await readState(env);
    return json({ provider: env.PROVIDER, lastSuccess, lastError, hours });
  }
};
