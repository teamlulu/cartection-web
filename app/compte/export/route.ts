import { createClient } from "@/lib/supabase/server";
import { getCollection } from "@/lib/collection";

export async function GET() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data) return new Response("Non connecté", { status: 401 });

  const cartes = await getCollection();
  const contenu = {
    exporte_le: new Date().toISOString(),
    email: data.claims.email,
    collection: cartes.map((carte) => ({
      carte_id: carte.id,
      numero: carte.localId,
      nom: carte.name,
      quantite: carte.quantite,
    })),
  };

  return new Response(JSON.stringify(contenu, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": 'attachment; filename="cartection-mes-donnees.json"',
      "Cache-Control": "no-store",
    },
  });
}
