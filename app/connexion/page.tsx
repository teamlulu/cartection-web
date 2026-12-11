import { connexion, inscription } from "./actions";

interface Props {
  searchParams: Promise<{ erreur?: string }>;
}

export default async function PageConnexion({ searchParams }: Props) {
  const { erreur } = await searchParams;

  return (
    <main className="mx-auto max-w-sm p-8">
      <h1 className="mb-6 text-2xl font-bold">Connexion</h1>

      {erreur && <p className="mb-4 rounded bg-red-100 p-3 text-red-700">{erreur}</p>}

      <form className="flex flex-col gap-3">
        <label>
          Email
          <input name="email" type="email" required className="block w-full rounded border px-3 py-2" />
        </label>
        <label>
          Mot de passe
          <input name="password" type="password" required minLength={6} className="block w-full rounded border px-3 py-2" />
        </label>

        <button formAction={connexion} className="rounded bg-blue-600 px-4 py-2 text-white">
          Se connecter
        </button>
        <button formAction={inscription} className="rounded border px-4 py-2">
          Créer un compte
        </button>
      </form>
    </main>
  );
}