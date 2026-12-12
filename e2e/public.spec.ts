import { expect, test } from "@playwright/test";

test.describe("Pages publiques et protection des pages privées", () => {
  test("les mentions légales s'affichent avec le contact", async ({ page }) => {
    await page.goto("/mentions-legales");
    await expect(page.getByRole("heading", { level: 1, name: "Mentions légales" })).toBeVisible();
    await expect(page.getByRole("link", { name: /@gmail\.com$/ })).toBeVisible();
  });

  test("la politique de confidentialité s'affiche", async ({ page }) => {
    await page.goto("/confidentialite");
    await expect(
      page.getByRole("heading", { level: 1, name: "Politique de confidentialité" }),
    ).toBeVisible();
  });

  test("le pied de page mène aux pages légales", async ({ page }) => {
    await page.goto("/connexion");
    const pied = page.getByRole("navigation", { name: "Informations légales" });

    await pied.getByRole("link", { name: "Mentions légales" }).click();
    await expect(page).toHaveURL(/\/mentions-legales$/);

    await pied.getByRole("link", { name: "Politique de confidentialité" }).click();
    await expect(page).toHaveURL(/\/confidentialite$/);
  });

  test("la collection est réservée aux personnes connectées", async ({ page }) => {
    await page.goto("/collection");
    await expect(page).toHaveURL(/\/connexion$/);
  });

  test("le compte est réservé aux personnes connectées", async ({ page }) => {
    await page.goto("/compte");
    await expect(page).toHaveURL(/\/connexion$/);
  });

  test("l'export de données refuse une personne non connectée", async ({ request }) => {
    const reponse = await request.get("/compte/export");
    expect(reponse.status()).toBe(401);
  });

  test("un lien de confirmation invalide renvoie vers la connexion avec une erreur", async ({ page }) => {
    await page.goto("/auth/confirm?token_hash=invalide&type=email");
    await expect(page).toHaveURL(/\/connexion\?erreur=/);
    await expect(page.locator('[role="alert"]:not(#__next-route-announcer__)')).toContainText(
      "Lien invalide ou expiré",
    );
  });

  test("la page d'attente de confirmation s'affiche", async ({ page }) => {
    await page.goto("/inscription-envoyee");
    await expect(page.getByRole("heading", { level: 1, name: "Vérifiez votre boîte mail" })).toBeVisible();
  });

  test("la page mot de passe oublié est accessible depuis la connexion", async ({ page }) => {
    await page.goto("/connexion");
    await page.getByRole("link", { name: "Mot de passe oublié ?" }).click();
    await expect(page).toHaveURL(/\/mot-de-passe-oublie$/);
    await expect(page.getByRole("heading", { level: 1, name: "Mot de passe oublié" })).toBeVisible();
    // Next garde la page précédente (cachée) dans le DOM : on cible le formulaire visible.
    const formulaire = page.locator("form").filter({
      has: page.getByRole("button", { name: "Envoyer le lien" }),
    });
    await expect(formulaire.getByLabel("Email")).toBeVisible();
  });

  test("le changement de mot de passe est réservé aux personnes connectées", async ({ page }) => {
    await page.goto("/compte/nouveau-mot-de-passe");
    await expect(page).toHaveURL(/\/connexion$/);
  });

  test("un mauvais mot de passe affiche une erreur", async ({ page }) => {
    await page.goto("/connexion");
    await page.getByLabel("Email").fill("personne-inconnue@example.com");
    await page.getByLabel(/Mot de passe/).fill("mauvais-mot-de-passe");
    await page.getByRole("button", { name: "Se connecter" }).click();

    await expect(page.locator('[role="alert"]:not(#__next-route-announcer__)')).toContainText("Email ou mot de passe incorrect");
  });
});
