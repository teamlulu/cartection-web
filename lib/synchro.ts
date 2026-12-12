import { definirQuantite } from "./actionsCollection";
import { ecrireFile, lireFile, retirerSiInchangee } from "./fileAttente";

let enCours = false;

// Envoie les modifications en attente, une par une. S'arrête à la première erreur
// pour garder le reste dans la file.
export async function synchroniser(): Promise<"ok" | "erreur"> {
  if (enCours) return "ok"; // un envoi est déjà en route, il relira la file
  enCours = true;

  try {
    for (;;) {
      const fichier = lireFile();
      const premiere = fichier && Object.entries(fichier.modifications)[0];
      if (!premiere) {
        ecrireFile(null);
        return "ok";
      }

      const [carteId, modification] = premiere;
      try {
        await definirQuantite(modification.carte, modification.quantite);
      } catch {
        return "erreur";
      }
      retirerSiInchangee(carteId, modification.quantite);
    }
  } finally {
    enCours = false;
  }
}
