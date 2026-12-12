import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import BoutonDeconnexion from "./BoutonDeconnexion";
import Link from "next/link";
import ZoneDanger from "./ZoneDanger";
import LienRetour from "@/components/ui/LienRetour";

export default async function PageCompte() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  if (!data) redirect("/connexion");

  return (
    <main className="mx-auto max-w-md p-4 md:p-8">
      <LienRetour href="/">Toutes les extensions</LienRetour>
      <h1 className="my-4 text-2xl font-bold">Mon compte</h1>
      <p className="mb-6">
        Connecté en tant que <strong>{data.claims.email}</strong>
      </p>

      <Link
        href="/compte/nouveau-mot-de-passe"
        className="mb-4 inline-flex min-h-11 items-center text-accent underline"
      >
        Changer mon mot de passe
      </Link>

      <BoutonDeconnexion />

      <section className="mt-10">
        <h2 className="mb-2 text-lg font-semibold">Mes données</h2>
        <p className="mb-3 text-sm text-texte-doux">
          Téléchargez une copie de vos données (e-mail et collection) au format JSON.
        </p>
        <a
          href="/compte/export"
          download
          className="inline-flex min-h-11 items-center justify-center rounded-lg border border-champ bg-surface px-4 font-medium hover:bg-fond"
        >
          Télécharger mes données
        </a>
      </section>

      <ZoneDanger />
    </main>
  );
}
