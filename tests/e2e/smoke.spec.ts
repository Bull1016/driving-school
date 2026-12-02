import { expect, test } from "@playwright/test";

test.describe("locale routing", () => {
  for (const [acceptLanguage, locale] of [
    ["en-US,en;q=0.9", "en"],
    ["fr-FR,fr;q=0.9", "fr"],
    ["de-DE,de;q=0.9", "fr"],
  ]) {
    test(`/ redirects ${acceptLanguage} to /${locale}`, async ({ request }) => {
      const response = await request.get("/", {
        headers: { "Accept-Language": acceptLanguage },
        maxRedirects: 0,
      });
      expect(response.status()).toBe(307);
      expect(response.headers().location).toMatch(new RegExp(`/${locale}$`));
    });
  }
});

test.describe("home page", () => {
  test("renders in French", async ({ page }) => {
    await page.goto("/fr");
    await expect(page.locator("html")).toHaveAttribute("lang", "fr");
    await expect(page).toHaveTitle(/Auto-école/);
    await expect(
      page.getByRole("heading", {
        name: "Vous aider à devenir un meilleur conducteur",
      }),
    ).toBeVisible();
    await expect(page.locator(".driving-courses-section")).toContainText(
      "Permis A à F",
    );
  });

  test("renders in English", async ({ page }) => {
    await page.goto("/en");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(
      page.getByRole("heading", {
        name: "Helping You To Make Yourself An Expert Driver",
      }),
    ).toBeVisible();
    await expect(
      page.locator('link[rel="alternate"][hreflang="fr"]'),
    ).toHaveAttribute("href", /\/fr$/);
  });

  test("loads no jQuery or legacy script", async ({ page }) => {
    await page.goto("/fr");
    await expect(
      page.locator('script[src*="/js/"], script[src*="jquery"]'),
    ).toHaveCount(0);
  });
});

test.describe("booking form", () => {
  test("shows validation errors", async ({ page }) => {
    await page.goto("/fr");
    const form = page.locator(".consult-form form");
    await form.getByRole("button", { name: "S'inscrire" }).click();
    await expect(form.locator("#firstName-error")).toHaveText(
      "Ce champ est obligatoire.",
    );
    await expect(form.getByLabel("Email")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });

  test("sends a booking request", async ({ page }) => {
    await page.goto("/en");
    const form = page.locator(".consult-form form");
    await form.getByLabel("First Name").fill("Camille");
    await form.getByLabel("Last Name").fill("Martin");
    await form.getByLabel("Email").fill("camille@example.com");
    await form.getByLabel("Message").fill("Saturday lessons, please.");
    await form.getByRole("button", { name: "Get Enrolled" }).click();
    await expect(form.getByRole("status")).toContainText("Thank you!");
    await expect(form.getByLabel("First Name")).toHaveValue("");
  });
});

test("unknown pages return a translated 404", async ({ page }) => {
  const response = await page.goto("/fr/page-inexistante");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { name: "Oups ! Cette page est introuvable" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Retour à l'accueil" }).click();
  await expect(page).toHaveURL(/\/fr$/);
});
