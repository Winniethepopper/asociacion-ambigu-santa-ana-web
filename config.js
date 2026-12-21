// Conexión con Supabase (ver PANEL.md). La clave "anon / publishable" es pública por diseño:
// la seguridad la ponen las reglas de supabase/setup.sql. NUNCA pongas aquí contraseñas
// ni la clave "service_role". La contraseña del panel solo existe dentro de Supabase.
window.SANTA_ANA_CONFIG = {
  supabaseUrl: '',      // p. ej. https://abcdefgh.supabase.co
  supabaseKey: '',      // clave anon / publishable
  loginDomain: 'ambigu.app' // el usuario ELRINCONDELINARES entra como elrincondelinares@ambigu.app
};
