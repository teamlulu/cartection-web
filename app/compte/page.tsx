import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import BoutonDeconnexion from "./BoutonDeconnexion";
import LienRetour from "@/components/ui/LienRetour";

export default async function PageCompte() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  if (!data) redirect("/connexion");

  return (
    <main className="mx-auto max-w-sm p-4 md:p-8">
      <LienRetour href="/">Toutes les extensions</LienRetour>
      <h1 className="my-4 text-2xl font-bold">Mon compte</h1>
      <p className="mb-6">
        Connecté en tant que <strong>{data.claims.email}</strong>
      </p>

      <BoutonDeconnexion />
    </main>
  );
}
