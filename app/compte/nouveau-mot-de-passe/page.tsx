import Link from "next/link";
import { redirect } from "next/navigation";
import Alerte from "@/components/ui/Alerte";
import Bouton from "@/components/ui/Bouton";
import Champ from "@/components/ui/Champ";
import LienRetour from "@/components/ui/LienRetour";
import { createClient } from "@/lib/supabase/server";
import { changerMotDePasse } from "./actions";

export const metadata = { title: "Nouveau mot de passe – Cartection" };

interface Props {
  searchParams: Promise<{ erreur?: string; ok?: string }>;
}

export default async function NouveauMotDePasse({ searchParams }: Props) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data) redirect("/connexion");

  const { erreur, ok } = await searchParams;

  return (
    <main className="mx-auto max-w-sm p-4 md:p-8">
      <LienRetour href="/compte">Mon compte</LienRetour>
      <h1 className="my-4 text-2xl font-bold">Nouveau mot de passe</h1>

      {erreur && <Alerte type="erreur">{erreur}</Alerte>}

      {ok ? (
        <>
          <Alerte type="succes">Votre mot de passe a été modifié.</Alerte>
          <Link href="/compte" className="inline-flex min-h-11 items-center text-accent underline">
            Retour à mon compte
          </Link>
        </>
      ) : (
        <form action={changerMotDePasse} className="flex flex-col gap-4">
          <Champ
            label="Nouveau mot de passe (6 caractères minimum)"
            name="password"
            type="password"
            autoComplete="new-password"
            required
            minLength={6}
          />
          <Champ
            label="Confirmer le mot de passe"
            name="confirmation"
            type="password"
            autoComplete="new-password"
            required
            minLength={6}
          />
          <Bouton>Enregistrer</Bouton>
        </form>
      )}
    </main>
  );
}
