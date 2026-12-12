import Alerte from "@/components/ui/Alerte";
import Bouton from "@/components/ui/Bouton";
import Champ from "@/components/ui/Champ";
import LienRetour from "@/components/ui/LienRetour";
import { demanderReinitialisation } from "./actions";

export const metadata = { title: "Mot de passe oublié – Cartection" };

interface Props {
  searchParams: Promise<{ erreur?: string; envoye?: string }>;
}

export default async function MotDePasseOublie({ searchParams }: Props) {
  const { erreur, envoye } = await searchParams;

  return (
    <main className="mx-auto max-w-sm p-4 md:p-8">
      <LienRetour href="/connexion">Connexion</LienRetour>
      <h1 className="my-4 text-2xl font-bold">Mot de passe oublié</h1>

      {erreur && <Alerte type="erreur">{erreur}</Alerte>}

      {envoye ? (
        <Alerte type="succes">
          Si cette adresse correspond à un compte, un e-mail avec un lien de réinitialisation vient d&apos;être
          envoyé. Pensez à vérifier vos courriers indésirables.
        </Alerte>
      ) : (
        <form action={demanderReinitialisation} className="flex flex-col gap-4">
          <p className="text-sm text-texte-doux">
            Saisissez l&apos;adresse de votre compte : vous recevrez un lien pour choisir un nouveau mot de
            passe.
          </p>
          <Champ label="Email" name="email" type="email" autoComplete="email" required />
          <Bouton>Envoyer le lien</Bouton>
        </form>
      )}
    </main>
  );
}
