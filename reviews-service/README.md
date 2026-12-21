# Activar las reseñas automáticas de Google

La web está en GitHub Pages (archivos estáticos), así que las claves van en este pequeño servicio.

## Antes de empezar
Comprueba qué ficha de Google es la vuestra. El enlace «Localización», el mapa y el de reseñas de la web
apuntan a una ficha llamada **«El Rincón de Linares»**. Si no es la correcta, corrige los enlaces primero.

## Opción A (recomendada): Google Business Profile
1. Con la cuenta propietaria de la ficha, crea un proyecto en Google Cloud y solicita acceso a las
   Business Profile APIs (Google lo revisa; puede tardar días).
2. Activa la API, crea un cliente OAuth y obtén un *refresh token* con el permiso
   `https://www.googleapis.com/auth/business.manage`.
3. Apunta el ID de cuenta y el de ubicación.
4. En esta carpeta:
   ```
   npx wrangler kv namespace create REVIEWS      # pega el id en wrangler.toml
   npx wrangler secret put GOOGLE_CLIENT_ID
   npx wrangler secret put GOOGLE_CLIENT_SECRET
   npx wrangler secret put GOOGLE_REFRESH_TOKEN
   npx wrangler secret put GBP_ACCOUNT_ID
   npx wrangler secret put GBP_LOCATION_ID
   npx wrangler secret put ADMIN_TOKEN           # una contraseña larga inventada por ti
   npx wrangler deploy
   ```

## Opción B: Places API (más rápida, más limitada)
`PROVIDER = "places"`, secretos `PLACES_API_KEY`, `PLACE_ID` y `ADMIN_TOKEN`.
Máximo 5 reseñas, ordenadas por relevancia (no por fecha), sin copia de respaldo porque Google
no permite almacenarlas, y cada visita genera una consulta que puede facturarse.

## Conectar la web
En `index.html`:
```html
<meta name="google-reviews-endpoint" content="https://ambigu-resenas.TU-CUENTA.workers.dev/reviews" />
```
El estado, la última actualización, los errores y la frecuencia se gestionan desde la tuerca de la web,
apartado «Reseñas de Google», con el ADMIN_TOKEN.
