import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

// Règles WCAG 2.0 / 2.1 / 2.2 niveaux A et AA.
const REGLES = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const THEMES = ["light", "dark"] as const;

async function analyser(page: Page, chemin: string) {
  await page.goto(chemin);
  await expect(page.locator("main")).toBeVisible();

  const resultat = await new AxeBuilder({ page })
    .withTags(REGLES)
    .exclude("nextjs-portal") // surcouche de développement de Next.js
    .analyze();

  return resultat.violations.map(
    (v) =>
      `${v.id} (${v.impact}) sur ${chemin} : ${v.help}\n` +
      v.nodes.map((n) => `   - ${n.target.join(" ")}`).join("\n") +
      `\n   ${v.helpUrl}`,
  );
}

const PAGES_PUBLIQUES = [
  "/",
  "/recherche",
  "/connexion",
  "/mot-de-passe-oublie",
  "/inscription-envoyee",
  "/mentions-legales",
  "/confidentialite",
  "/hors-ligne",
  "/compte-supprime",
];

test.describe("Accessibilité (axe-core, WCAG 2.2 AA)", () => {
  for (const theme of THEMES) {
    test(`pages publiques, thème ${theme}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme });

      for (const chemin of PAGES_PUBLIQUES) {
        expect.soft(await analyser(page, chemin), `Problèmes sur ${chemin}`).toEqual([]);
      }
    });
  }

  // Pages privées : on crée un compte jetable, on analyse, puis on le supprime.
  test("pages privées, thèmes clair et sombre", async ({ page }, testInfo) => {
    test.skip(
      process.env.E2E_CONFIRMATION_EMAIL === "1",
      "Confirmation d'e-mail activée : le compte jetable ne peut pas se connecter.",
    );

    const email = `axe-${testInfo.project.name}-${Date.now()}@example.com`;
    await page.goto("/connexion");
    await page.getByLabel("Email").fill(email);
    await page.getByLabel(/Mot de passe/).fill("MotDePasseDeTest-123");
    await page.getByRole("button", { name: "Créer un compte" }).click();
    await expect(page).toHaveURL(/\/compte$/);

    for (const theme of THEMES) {
      await page.emulateMedia({ colorScheme: theme });
      for (const chemin of ["/compte", "/collection", "/compte/nouveau-mot-de-passe"]) {
        expect.soft(await analyser(page, chemin), `Problèmes sur ${chemin}`).toEqual([]);
      }
    }

    // Nettoyage : le compte jetable est supprimé même si une analyse a échoué.
    await page.goto("/compte");
    await page.getByLabel(/tapez SUPPRIMER/).fill("SUPPRIMER");
    await page.getByRole("button", { name: "Supprimer définitivement mon compte" }).click();
    await expect(page).toHaveURL(/\/compte-supprime$/);
  });
});
