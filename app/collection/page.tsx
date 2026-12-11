import Link from "next/link";
import { redirect } from "next/navigation";
import CarteVignette from "@/components/CarteVignette";
import { getCollection } from "@/lib/collection";
import { createClient } from "@/lib/supabase/server";

export default async function PageCollection() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data) redirect("/connexion");

  const cartes = await getCollection();

  return (
    <main className="p-8">
      <Link href="/" className="text-blue-600 hover:underline">
        ← Accueil
      </Link>

      <h1 className="my-4 text-2xl font-bold">Ma collection</h1>
      <p className="mb-4 text-gray-600">{cartes.length} carte(s)</p>

      {cartes.length === 0 ? (
        <p>Votre collection est vide. Ouvrez une carte et cliquez sur « Ajouter à ma collection ».</p>
      ) : (
        <ul className="grid grid-cols-3 gap-4 md:grid-cols-6">
          {cartes.map((carte) => (
            <li key={carte.id}>
              <CarteVignette carte={carte} afficherNumero boutonRapide quantite={carte.quantite} />
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}