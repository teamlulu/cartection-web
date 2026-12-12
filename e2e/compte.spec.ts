import { expect, test } from "@playwright/test";

// Parcours complet : un compte jetable est créé, ses données sont exportées,
// puis le compte est supprimé. Il ne laisse rien derrière lui.
// Prérequis : la confirmation d'e-mail est désactivée dans Supabase
// et la fonction SQL supprimer_mon_compte() existe.
test("inscription, export des données, suppression du compte", async ({ page }, testInfo) => {
  test.skip(
    process.env.E2E_CONFIRMATION_EMAIL === "1",
    "Confirmation d'e-mail activée : le compte jetable ne peut pas se connecter sans le lien reçu.",
  );

  const email = `test-${testInfo.project.name}-${Date.now()}@example.com`;
  const motDePasse = "MotDePasseDeTest-123";

  await test.step("inscription", async () => {
    await page.goto("/connexion");
    await page.getByLabel("Email").fill(email);
    await page.getByLabel(/Mot de passe/).fill(motDePasse);
    await page.getByRole("button", { name: "Créer un compte" }).click();

    await expect(page).toHaveURL(/\/compte$/);
    await expect(page.getByRole("heading", { level: 1, name: "Mon compte" })).toBeVisible();
    await expect(page.getByText(email)).toBeVisible();
  });

  await test.step("export des données (portabilité)", async () => {
    const [telechargement] = await Promise.all([
      page.waitForEvent("download"),
      page.getByRole("link", { name: "Télécharger mes données" }).click(),
    ]);

    expect(telechargement.suggestedFilename()).toBe("cartection-mes-donnees.json");

    const flux = await telechargement.createReadStream();
    const morceaux: Buffer[] = [];
    for await (const morceau of flux) morceaux.push(Buffer.from(morceau));
    const contenu = JSON.parse(Buffer.concat(morceaux).toString("utf-8"));

    expect(contenu.email).toBe(email);
    expect(contenu.collection).toEqual([]);
  });

  await test.step("suppression du compte (droit à l'effacement)", async () => {
    const supprimer = page.getByRole("button", { name: "Supprimer définitivement mon compte" });
    await expect(supprimer).toBeDisabled();

    await page.getByLabel(/tapez SUPPRIMER/).fill("SUPPRIMER");
    await expect(supprimer).toBeEnabled();
    await supprimer.click();

    await expect(page).toHaveURL(/\/compte-supprime$/);
    await expect(
      page.getByRole("heading", { name: "Votre compte a été supprimé" }),
    ).toBeVisible();
  });

  await test.step("l'ancien compte ne peut plus se connecter", async () => {
    await page.goto("/connexion");
    await page.getByLabel("Email").fill(email);
    await page.getByLabel(/Mot de passe/).fill(motDePasse);
    await page.getByRole("button", { name: "Se connecter" }).click();

    await expect(page.locator('[role="alert"]:not(#__next-route-announcer__)')).toContainText("Email ou mot de passe incorrect");
  });
});
