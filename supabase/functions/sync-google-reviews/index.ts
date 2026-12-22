// Edge Function: copia en Supabase la valoración y las reseñas REALES de Google (Places API New).
// Secretos necesarios (Supabase > Edge Functions > Secrets; NUNCA en la web):
//   GOOGLE_PLACES_API_KEY, GOOGLE_PLACE_ID, SYNC_SECRET
// SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY los inyecta Supabase automáticamente.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";

Deno.serve(async (req) => {
  if (req.headers.get("x-sync-secret") !== Deno.env.get("SYNC_SECRET")) {
    return new Response("No autorizado", { status: 401 });
  }
  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  try {
    const placeId = Deno.env.get("GOOGLE_PLACE_ID")!;
    const res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=es`, {
      headers: {
        "X-Goog-Api-Key": Deno.env.get("GOOGLE_PLACES_API_KEY")!,
        "X-Goog-FieldMask": "rating,userRatingCount,googleMapsUri,reviews",
      },
    });
    if (!res.ok) throw new Error(`Google respondió ${res.status}`);
    const place = await res.json();
    if (typeof place.userRatingCount !== "number") throw new Error("Google no devolvió el número de reseñas");
    const reviews = (place.reviews ?? []).map((r: any) => ({
      authorName: r.authorAttribution?.displayName ?? "Usuario de Google",
      authorUrl: r.authorAttribution?.uri,
      authorPhotoUrl: r.authorAttribution?.photoUri,
      rating: r.rating,
      text: r.originalText?.text ?? r.text?.text ?? "",
      publishedAt: r.publishTime,
      relativeTime: r.relativePublishTimeDescription,
      reviewUrl: r.googleMapsUri,
    })).filter((r: any) => r.rating >= 1 && r.rating <= 5);
    const { error } = await db.from("google_resenas").update({
      resumen: { rating: place.rating ?? null, reviewCount: place.userRatingCount, mapsUrl: place.googleMapsUri },
      resenas: reviews, actualizado: new Date().toISOString(), error: null,
    }).eq("id", 1);
    if (error) throw error;
    return Response.json({ ok: true, reviews: reviews.length, reviewCount: place.userRatingCount });
  } catch (e) {
    // Se conserva la última copia buena y se anota el fallo
    await db.from("google_resenas").update({ error: String(e?.message ?? e).slice(0, 300) }).eq("id", 1);
    return Response.json({ ok: false, error: String(e?.message ?? e) }, { status: 502 });
  }
});
