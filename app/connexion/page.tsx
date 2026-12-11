import { connexion, inscription } from "./actions";
import Bouton from "@/components/ui/Bouton";
import Champ from "@/components/ui/Champ";
import Alerte from "@/components/ui/Alerte";

interface Props {
  searchParams: Promise<{ erreur?: string }>;
}

export default async function PageConnexion({ searchParams }: Props) {
  const { erreur } = await searchParams;

  return (
    <main className="mx-auto max-w-sm p-4 md:p-8">
      <h1 className="mb-6 text-2xl font-bold">Connexion</h1>

      {erreur && <Alerte type="erreur">{erreur}</Alerte>}

      <form className="flex flex-col gap-4">
        <Champ label="Email" name="email" type="email" autoComplete="email" required />
        <Champ
          label="Mot de passe (6 caractères minimum)"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          minLength={6}
        />

        <Bouton formAction={connexion}>Se connecter</Bouton>
        <Bouton formAction={inscription} variante="secondaire">
          Créer un compte
        </Bouton>
      </form>
    </main>
  );
}
