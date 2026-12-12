import { expect, test } from "@playwright/test";

// Ajoute un exemplaire sans réseau, puis vérifie qu'il est envoyé au retour de la connexion.
test("modification hors ligne puis synchronisation", async ({ page, context }, testInfo) => {
  test.skip(
    process.env.E2E_CONFIRMATION_EMAIL === "1",
    "Confirmation d'e-mail activée : le compte jetable ne peut pas se connecter.",
  );

  const email = `hors-ligne-${testInfo.project.name}-${Date.now()}@example.com`;
  await page.goto("/connexion");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel(/Mot de passe/).fill("MotDePasseDeTest-123");
  await page.getByRole("button", { name: "Créer un compte" }).click();
  await expect(page).toHaveURL(/\/compte$/);

  await page.goto("/cartes/base1-4");
  await page.getByRole("button", { name: "Ajouter à ma collection" }).click();
  await expect(page.getByText(/^1 exemplaire$/)).toBeVisible();

  // Le navigateur apprend qui est connecté pendant qu'il a du réseau : on lui laisse ce temps.
  await expect.poll(() => page.evaluate(() => localStorage.getItem("cartection-uid"))).not.toBeNull();

  await context.setOffline(true);
  await expect(page.getByText(/Mode hors connexion/)).toBeVisible();

  await page.getByRole("button", { name: "Ajouter un exemplaire" }).click();
  await expect(page.getByText(/^2 exemplaires$/)).toBeVisible();
  await expect(page.getByText("En attente de synchronisation")).toBeVisible();

  await context.setOffline(false);
  await expect(page.getByText("En attente de synchronisation")).toBeHidden();
  await expect.poll(() => page.evaluate(() => localStorage.getItem("cartection-file-attente"))).toBeNull();

  await page.reload();
  await expect(page.getByText(/^2 exemplaires$/)).toBeVisible();

  // Nettoyage : suppression du compte jetable.
  await page.goto("/compte");
  await page.getByLabel(/tapez SUPPRIMER/).fill("SUPPRIMER");
  await page.getByRole("button", { name: "Supprimer définitivement mon compte" }).click();
  await expect(page).toHaveURL(/\/compte-supprime$/);
});
