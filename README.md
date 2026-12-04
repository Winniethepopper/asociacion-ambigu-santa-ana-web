# Asociación Ambigú Santa Ana — Carta digital

Carta digital estática y adaptable a móvil, con una identidad visual propia en blanco, negro y amarillo. La web no necesita instalar dependencias.

## Archivos

- `index.html`: contenido y estructura.
- `styles.css`: diseño responsive, tarjetas de producto y galerías.
- `script.js`: datos de productos, especialidades, búsqueda, filtros y editor local de fotos.
- `assets/products/` y `assets/products/source/`: fuentes de producto conservadas, incluidas las nuevas imágenes entregadas para la carta.
- `assets/products/web/`: miniaturas cuadradas WebP de 768 px para cargar la carta con rapidez.
- `assets/products/4k/`: masters WebP cuadrados de 3840 × 3840 px para ampliar cada producto.
- `assets/interior/` y `assets/terrace/`: fuentes de las fotografías del local, conservadas sin sobrescribir.
- `assets/cover/source/` y `assets/cover/web/`: imagen de portada facilitada por el usuario y su derivado WebP.
- `assets/interior/web/`, `assets/terrace/web/` y `assets/cover/web/`: derivados WebP usados en la web.
- `assets/products/framed/`: recortes heredados que se conservan como referencia de encuadre; la carta pública ya no los carga.
- `tools/prepare_images.py`: prepara las versiones web y genera el inventario `image-audit.csv`.
- `assets/favicon.svg`: icono vectorial de la asociación.

## Actualizar la carta

Para hacer cambios que formen parte de la versión publicada, edita el array `menuItems` de `script.js` y vuelve a publicar el sitio. Las tarjetas destacadas usan los identificadores de los productos, por lo que conservan sus fotos aunque se cambie el nombre desde el editor.

La sección «Menú de la semana» permite cambiar el título, la fecha, el aviso y hasta dos fotos desde el editor de la página. Igual que el resto de ajustes, estos cambios se guardan en IndexedDB de ese navegador y dispositivo; para que aparezcan a todos los visitantes hay que publicarlos en el repositorio. Las fotos iniciales de las migas se encuentran en `assets/weekly/`.

Las imágenes de productos se pueden ampliar al pulsarlas. Si una foto de producto falta o no carga, su tarjeta muestra el aviso «Foto próximamente» en lugar de una imagen rota. Las categorías iniciales se definen en `menuItems`; las creadas desde el editor se guardan en el navegador.

El precio de la bollería casera aparece como «Consultar», ya que no se pudo leer en la carta original.

## Reseñas de Google

GitHub Pages solo sirve archivos estáticos y no puede guardar de forma segura una clave privada de Google. El resumen inicial muestra las cifras facilitadas por el propietario (39 reseñas, valoración de 5,0 y más de 8.000 visualizaciones); las visualizaciones no se cuentan automáticamente. Sin un endpoint, el panel muestra una síntesis editorial de los temas indicados por el propietario, no citas literales ni reseñas individuales, y conserva el enlace directo a Google.

Configura un endpoint HTTPS propio y añade su URL en `index.html`, en el atributo `content` de `<meta name="google-reviews-endpoint">`. El endpoint debe permitir CORS desde `https://winniethepopper.github.io` y devolver JSON con `rating` (número entre 0 y 5 o `null`), `reviewCount` (entero no negativo) y `reviews` (array ordenado de más reciente a más antigua). Cada reseña debe incluir `authorName` (texto), `rating` (número entre 1 y 5) y `text` (texto); `relativeTime` y `publishedAt` ISO son opcionales. La página muestra como máximo tres reseñas, anima el contador solo con valores recibidos y actualiza los datos al cargar, volver a la pestaña o cada 15 minutos.

El endpoint debe consultar Google desde el servidor y guardar allí cualquier credencial en variables secretas; no coloques API keys en `index.html`, `script.js` ni en variables frontend. GitHub Pages no ejecuta ese endpoint: puedes alojarlo como función serverless o servicio HTTPS independiente. También tendrás que configurar allí las credenciales de Google y los permisos de lectura necesarios. Los datos no se simulan ni se guardan en la web.

## Editar fotos desde la página

Pulsa la tuerca del encabezado para abrir el editor. Puedes editar nombre, descripción, precio y visibilidad de cada producto; cambiar su categoría y fotografía; restaurar, ocultar o encuadrar fotos; crear categorías y añadir productos con su foto; y ordenar la carta. También puedes cambiar la portada y las fotos de la terraza y el comedor. Las subidas conservan el original y crean una versión WebP de calidad 95 para la web; las fuentes pequeñas se amplían como máximo 3× (hasta 3840 px) y las fotos grandes mantienen su resolución. Ambas versiones se guardan en IndexedDB de ese navegador. No se sincronizan con otros dispositivos ni se publican automáticamente en GitHub Pages.

## Preparar y auditar imágenes

Las fotos de producto se recortan al centro en formato cuadrado. El proceso genera una miniatura WebP de 768 px y un master WebP de 3840 × 3840 px; conserva intactos los originales en `assets/products/source/`. El master se amplía con Lanczos y nitidez moderada cuando la fuente mide menos de 3840 px: sus dimensiones son 4K, pero el reescalado no inventa detalle ausente en la foto original. La carta carga la miniatura y usa el master al abrir la foto.

Para regenerar los derivados y el inventario de todas las imágenes:

```powershell
python -m pip install -r tools/requirements-image-processing.txt
python tools/prepare_images.py
```

`image-audit.csv` registra ruta, función, origen, dimensiones, formato, tamaño, compresión y uso de cada imagen. La carta carga los derivados de `assets/products/web/`, `assets/interior/web/`, `assets/terrace/web/` y `assets/cover/web/`; los masters 4K de productos están en `assets/products/4k/`.

## Vista previa

Abre `index.html` en un navegador o sirve la carpeta con cualquier servidor web estático.

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub y sube `index.html`, `styles.css`, `script.js` y toda la carpeta `assets`.
2. En **Settings → Pages**, elige **Deploy from a branch**, selecciona `main` y la carpeta `/root`, y pulsa **Save**.
3. GitHub te mostrará la dirección pública de la página en esa misma sección cuando termine de publicarla.
