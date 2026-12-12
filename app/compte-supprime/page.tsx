import Link from "next/link";

export const metadata = { title: "Compte supprimé – Cartection" };

export default function CompteSupprime() {
  return (
    <main className="mx-auto max-w-md p-4 text-center md:p-8">
      <h1 className="mb-4 text-2xl font-bold">Votre compte a été supprimé</h1>
      <p className="mb-6 text-texte-doux">Votre compte et votre collection ont été effacés définitivement.</p>
      <Link href="/" className="text-accent underline">
        Retour à l&apos;accueil
      </Link>
    </main>
  );
}
