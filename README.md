# Asociación Ambigú Santa Ana — Carta digital

Carta digital estática y adaptable a móvil, con una identidad visual propia en blanco, negro y amarillo. La web no necesita instalar dependencias.

## Archivos

- `index.html`: contenido y estructura.
- `styles.css`: diseño responsive, tarjetas de producto y galerías.
- `script.js`: carta de serie, búsqueda, filtros, horario, reseñas y carga de lo publicado desde el panel.
- `assets/products/` y `assets/products/source/`: fuentes de producto conservadas, incluidas las nuevas imágenes entregadas para la carta.
- `assets/products/web/`: miniaturas cuadradas WebP de 768 px para cargar la carta con rapidez.
- `assets/products/4k/`: masters WebP cuadrados de 3840 × 3840 px para ampliar cada producto.
- `assets/interior/` y `assets/terrace/`: fuentes de las fotografías del local, conservadas sin sobrescribir.
- `assets/cover/source/` y `assets/cover/web/`: imagen de portada facilitada por el usuario y su derivado WebP.
- `assets/interior/web/`, `assets/terrace/web/` y `assets/cover/web/`: derivados WebP usados en la web.
- `assets/products/framed/`: recortes heredados que se conservan como referencia de encuadre; la carta pública ya no los carga.
- `tools/prepare_images.py`: prepara las versiones web y genera el inventario `image-audit.csv`.
- `experience.js`: puertas de la portada, apariciones y contadores (opcional para que la carta funcione).
- `carta.js`: marca la categoría que se está leyendo en la pizarra de la carta.
- `admin.js` y `admin.css`: panel de administración (ver `PANEL.md`).
- `config.js`: conexión con Supabase. `supabase/setup.sql`: tablas y permisos.
- `assets/fonts/`: tipografías Caveat Brush (títulos y precios), Figtree (textos) y Fraunces (panel), servidas desde la propia web.
- `404.html` y `manifest.webmanifest`: página de error e instalación en el móvil.
- `assets/products/web-sm/`: miniaturas de 600 px que carga la carta.
- `assets/favicon.svg`: icono vectorial de la asociación.

## Actualizar la carta

Carta, precios, alérgenos, fotos, horario, menú semanal y textos se cambian desde el panel (tuerca de la cabecera) y se publican al momento para todo el mundo. Ver `PANEL.md`.

El array `menuItems` de `script.js` es la carta de serie: solo se ve mientras no haya nada publicado o si Supabase no responde y el visitante no tiene una copia anterior.

## Reseñas de Google

Ver `GOOGLE.md`. La web lee el servicio indicado en `<meta name="google-reviews-endpoint">`; si no responde, muestra las cifras guardadas en el panel. No se simulan reseñas.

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

1. Crea un repositorio en GitHub y sube todos los archivos.
2. En **Settings → Pages**, elige **Deploy from a branch**, selecciona `main` y la carpeta `/root`, y pulsa **Save**.
3. GitHub te mostrará la dirección pública de la página en esa misma sección cuando termine de publicarla.
