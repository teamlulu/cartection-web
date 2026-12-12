/* Liens <a> volontaires : cette page doit fonctionner sans JavaScript, hors connexion. */
/* eslint-disable @next/next/no-html-link-for-pages */
export const metadata = { title: "Hors connexion – Cartection" };

export default function HorsLigne() {
  return (
    <main className="mx-auto max-w-md p-4 text-center md:p-8">
      <h1 className="mb-4 text-2xl font-bold">Vous êtes hors connexion</h1>
      <p className="mb-6 text-texte-doux">
        Cette page n&apos;a pas encore été consultée avec du réseau, elle n&apos;est donc pas disponible hors
        ligne. Les pages que vous avez déjà ouvertes, comme votre collection, restent consultables.
      </p>
      <p className="flex flex-col gap-3">
        <a
          href="/collection"
          className="inline-flex min-h-11 items-center justify-center rounded-lg bg-accent px-4 font-medium text-accent-texte"
        >
          Ouvrir ma collection
        </a>
        <a
          href="/"
          className="inline-flex min-h-11 items-center justify-center rounded-lg border border-champ bg-surface px-4 font-medium"
        >
          Réessayer
        </a>
      </p>
    </main>
  );
}
