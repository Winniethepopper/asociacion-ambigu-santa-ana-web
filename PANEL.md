# Panel de administración (CEO Control Center)

La web sigue siendo estática (GitHub Pages). Una web así **no puede proteger una contraseña ni guardar cambios por sí sola**, así que el panel usa **Supabase** (gratis): comprueba la contraseña, guarda la carta y las fotos, y guarda el historial. La contraseña **no está en ningún archivo de la web**: solo existe dentro de Supabase.

## Puesta en marcha (una sola vez, unos 10 minutos)
1. Crea una cuenta en https://supabase.com y un proyecto nuevo (región UE).
2. **SQL Editor → New query**: pega el contenido de `supabase/setup.sql` y pulsa **Run**.
3. **Authentication → Providers → Email**: desactiva **«Allow new users to sign up»** (imprescindible: así nadie más puede crear cuentas).
4. **Authentication → Users → Add user → Create new user**:
   - Email: `elrincondelinares@ambigu.app`
   - Password: la contraseña que quieras (aquí es donde se configura, y desde aquí se cambia).
   - Marca «Auto Confirm User».
   Entrarás en la web escribiendo el usuario `ELRINCONDELINARES` y esa contraseña.
   (Si prefieres otro usuario, cambia el correo aquí y en `es_admin()` de `setup.sql`.)
5. **Project Settings → API**: copia **Project URL** y la clave **anon / publishable**, y pégalas en `config.js`. Esa clave es pública por diseño; **no uses nunca la `service_role`**.
6. Sube `config.js` a GitHub. Listo: pulsa la tuerca de la web.

## Cómo funciona
- Tuerca arriba a la derecha → acceso → panel. Lo que editas es un **borrador**; **PREVISUALIZAR** muestra la web real con tus cambios y **PUBLICAR CAMBIOS** los publica para todo el mundo al instante (sin esperar a GitHub).
- Cada publicación queda en el **Historial** con su fecha y los cambios; **REVERTIR CAMBIO** carga una versión anterior como borrador.
- Las fotos se optimizan solas (WebP, máx. 1600 px) y se guardan en Supabase Storage.
- Seguridad: las reglas de la base de datos (RLS) solo dejan escribir al correo administrador; la web pública solo puede leer. Hay bloqueo progresivo tras 4 fallos, límite propio de Supabase en el servidor, sesión que caduca por inactividad (Configuración: 10 min – 2 h) y botón de cerrar sesión. La contraseña nunca se guarda en el navegador.
- Si Supabase no responde, la web muestra la última carta que el visitante ya había cargado o la carta de serie.

## Horario, alérgenos, visitas y aviso legal
- **Horario**: marca cada día como abierto o cerrado, con uno o dos tramos, y añade los festivos. La web muestra «Abierto ahora» o «Cerrado ahora» con la hora de Linares. Los días «Sin indicar» no se muestran.
- **Alérgenos**: se marcan al editar cada producto. El filtro de la carta aparece cuando hay al menos un producto con alérgenos y nunca enseña productos sin información.
- **Visitas** (en Estadísticas): si ya tenías Supabase configurado, **vuelve a ejecutar `supabase/setup.sql`** entero una vez para crear el contador. No borra nada. Es un total orientativo: al ser público, alguien podría inflarlo.
- **Aviso legal**: el nombre del titular, NIF y correo se escriben en «Personalizar web → Negocio».

## Seguridad: dos avisos
- Has escrito la contraseña en un chat: **ponle una distinta al crear el usuario** y no la repitas en otros sitios.
- Los textos del panel (precios, nombres, etc.) son públicos; no escribas nada privado en ellos.
