# Reseñas reales de Google

> **Qué usa la web ahora:** la función `super-handler` de Supabase (`<meta name="google-reviews-endpoint">` en `index.html`). Su código no está en este repositorio; conviene guardar una copia en `supabase/functions/super-handler/`. Debe responder `{ rating, userRatingCount, updatedAt, reviews: [{ author: { name, photoUri, uri }, text, rating, publishTime, relativePublishTimeDescription, googleMapsUri }] }`.
>
> Lo que sigue describe la alternativa `sync-google-reviews`, que guarda en la tabla `google_resenas`. La web **no** lee esa tabla.

Arquitectura: Google Places API → función `sync-google-reviews` (Supabase Edge Function) → tabla `google_resenas` → web.
La clave de Google vive solo como secreto de Supabase. La web únicamente **lee** la tabla (RLS: nadie puede escribir desde el navegador, tampoco el panel CEO).

## Lo que ya está hecho
- Tabla `google_resenas` y sus reglas (`supabase/setup.sql`; vuelve a ejecutarlo entero, es repetible).
- Función `supabase/functions/sync-google-reviews/index.ts`.
- La web muestra puntuación, número, reseñas (nombre, estrellas, texto, fecha, foto, enlace) en un carrusel vertical, y añade `AggregateRating` a los datos estructurados **solo** cuando llegan datos de Google.
- Mientras la tabla esté vacía, la web mantiene las cifras de la ficha (5,0 · 43) y no muestra reseñas: no se inventa nada.

## Lo que tienes que configurar tú
1. **Google Cloud**: crea un proyecto, activa **Places API (New)**, activa la facturación (Google da crédito mensual gratuito) y crea una clave de API restringida a «Places API (New)».
2. **Place ID**: el de la ficha es `ChIJGYVIThmbbg0RukiRY7LbsbM` (el de tus enlaces de Google Maps).
3. **Supabase → Edge Functions → Secrets**: `GOOGLE_PLACES_API_KEY`, `GOOGLE_PLACE_ID`, `SYNC_SECRET` (una frase larga inventada por ti).
4. Despliega la función (`supabase functions deploy sync-google-reviews --no-verify-jwt`) o crea una función con ese nombre en el panel y pega el código.
5. Programa la sincronización (SQL Editor; cada 6 horas):
   ```sql
   select cron.schedule('google-resenas', '0 */6 * * *', $$
     select net.http_post('https://TU-PROYECTO.supabase.co/functions/v1/sync-google-reviews',
       headers := '{"x-sync-secret":"TU_SYNC_SECRET"}'::jsonb) $$);
   ```
   (activa antes las extensiones `pg_cron` y `pg_net`).

## Avisos
- Places API devuelve como máximo **5 reseñas** por consulta, elegidas por Google (relevancia), y la puntuación/número reales.
- Los términos de Google Maps Platform limitan guardar contenido de Places más allá de breves periodos de caché; revisa que te encaje antes de dejar la sincronización activa. La alternativa para el titular de la ficha es la API de Business Profile (todas las reseñas, requiere OAuth), que ya contemplaba `reviews-service/`.
