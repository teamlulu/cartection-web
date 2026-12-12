import LienRetour from "@/components/ui/LienRetour";
import { SITE } from "@/lib/siteInfo";

export const metadata = { title: "Politique de confidentialité – Cartection" };

export default function Confidentialite() {
  return (
    <main className="mx-auto max-w-3xl space-y-4 p-4 md:p-8">
      <LienRetour href="/">Accueil</LienRetour>
      <h1 className="text-3xl font-bold">Politique de confidentialité</h1>
      <p className="text-sm text-texte-doux">Dernière mise à jour : {SITE.miseAJour}</p>

      <h2 className="pt-2 text-xl font-semibold">Qui est responsable de vos données ?</h2>
      <p>
        {SITE.nom}, site personnel non commercial. Contact :{" "}
        <a href={`mailto:${SITE.contact}`} className="text-accent underline">{SITE.contact}</a>.
      </p>

      <h2 className="pt-2 text-xl font-semibold">Quelles données sont collectées ?</h2>
      <ul className="list-disc space-y-1 pl-6">
        <li>
          <strong>Votre adresse e-mail et votre mot de passe</strong>, pour créer votre compte. Le mot de
          passe est stocké sous forme chiffrée (hachée) : personne, y compris l&apos;éditeur, ne peut le lire.
        </li>
        <li>
          <strong>Votre collection</strong> : les cartes que vous ajoutez, leur quantité et la date
          d&apos;ajout.
        </li>
        <li>
          <strong>Des données techniques</strong> (adresse IP, type de navigateur) traitées par
          l&apos;hébergeur pour faire fonctionner et sécuriser le site.
        </li>
      </ul>
      <p>Aucune autre donnée n&apos;est collectée. Il n&apos;y a ni publicité, ni outil de mesure d&apos;audience.</p>

      <h2 className="pt-2 text-xl font-semibold">Pourquoi ?</h2>
      <p>
        Uniquement pour vous fournir le service : vous connecter et enregistrer votre collection. La base
        légale est l&apos;exécution du service que vous demandez en créant un compte. Vos données ne sont ni
        vendues ni utilisées à d&apos;autres fins.
      </p>

      <h2 className="pt-2 text-xl font-semibold">Combien de temps ?</h2>
      <p>
        Tant que votre compte existe. Quand vous le supprimez, votre compte et votre collection sont effacés
        immédiatement et définitivement. Les journaux techniques de l&apos;hébergeur suivent ses propres durées
        de conservation, limitées.
      </p>

      <h2 className="pt-2 text-xl font-semibold">Cookies et stockage sur votre appareil</h2>
      <ul className="list-disc space-y-1 pl-6">
        <li>
          Un <strong>cookie de session</strong>, strictement nécessaire, vous garde connecté. Il ne sert à
          aucun suivi, et ne nécessite donc pas de consentement.
        </li>
        <li>
          Pour le <strong>mode hors ligne</strong>, l&apos;application garde sur votre appareil une copie des
          pages consultées et des images de cartes. Cette copie est supprimée quand vous vous déconnectez.
        </li>
      </ul>

      <h2 className="pt-2 text-xl font-semibold">Qui reçoit des données ?</h2>
      <ul className="list-disc space-y-1 pl-6">
        <li>
          <strong>Vercel</strong> (hébergement du site, États-Unis) : reçoit les requêtes techniques.
        </li>
        <li>
          <strong>Supabase</strong> (comptes et base de données) : les données sont hébergées dans l&apos;Union
          européenne.
        </li>
        <li>
          <strong>TCGdex</strong> (données et images des cartes) : votre navigateur charge directement les
          images depuis leurs serveurs, qui reçoivent donc votre adresse IP, sans lien avec votre compte.
        </li>
      </ul>
      <p>
        Vercel et Supabase sont des sociétés américaines : certaines de leurs opérations peuvent impliquer un
        transfert de données hors de l&apos;Union européenne, encadré par les mécanismes prévus par le RGPD
        (clauses contractuelles types, cadre de protection des données UE–États-Unis).
      </p>

      <h2 className="pt-2 text-xl font-semibold">Vos droits</h2>
      <p>
        Vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement, de portabilité,
        d&apos;opposition et de limitation. Depuis la page{" "}
        <a href="/compte" className="text-accent underline">Mon compte</a>, vous pouvez :
      </p>
      <ul className="list-disc space-y-1 pl-6">
        <li>
          <strong>télécharger vos données</strong> (fichier JSON) ;
        </li>
        <li>
          <strong>supprimer votre compte</strong> et toutes vos données.
        </li>
      </ul>
      <p>
        Pour toute autre demande, écrivez à{" "}
        <a href={`mailto:${SITE.contact}`} className="text-accent underline">{SITE.contact}</a>. Si vous
        estimez que vos droits ne sont pas respectés, vous pouvez introduire une réclamation auprès de la CNIL
        (cnil.fr).
      </p>
    </main>
  );
}
