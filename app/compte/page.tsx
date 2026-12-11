import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { deconnexion } from "../connexion/actions";

export default async function PageCompte() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  if (!data) redirect("/connexion");

  return (
    <main className="mx-auto max-w-sm p-8">
      <Link href="/" className="text-blue-600 hover:underline">
        ← Accueil
      </Link>
      <h1 className="my-4 text-2xl font-bold">Mon compte</h1>
      <p className="mb-6">Connecté en tant que {data.claims.email}</p>

      <form action={deconnexion}>
        <button className="rounded border px-4 py-2">Se déconnecter</button>
      </form>
    </main>
  );
}