import Link from "next/link";
import { redirect } from "next/navigation";
import CarteVignette from "@/components/CarteVignette";
import LienRetour from "@/components/ui/LienRetour";
import { getCollection } from "@/lib/collection";
import { createClient } from "@/lib/supabase/server";

export default async function PageCollection() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data) redirect("/connexion");

  const cartes = await getCollection();
  const totalExemplaires = cartes.reduce((somme, carte) => somme + carte.quantite, 0);

  return (
    <main className="p-4 md:p-8">
      <LienRetour href="/">Toutes les extensions</LienRetour>

      <h1 className="my-4 text-2xl font-bold">Ma collection</h1>
      <p className="mb-4 text-texte-doux">
        {cartes.length} carte(s) différente(s) · {totalExemplaires} exemplaire(s) au total
      </p>

      {cartes.length === 0 ? (
        <p>
          Votre collection est vide.{" "}
          <Link href="/" className="text-accent underline">
            Parcourez les extensions
          </Link>{" "}
          et ajoutez vos cartes avec le bouton +.
        </p>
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
