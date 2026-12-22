import { expect, test } from "@playwright/test";
import { reviews } from "../../src/content/familien";
import { proof } from "../../src/content/proof";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem("s4l-consent-analytics", "denied"),
  );
});

test("the promise switches between child and parents", async ({ page }) => {
  await page.goto("/familien");
  const section = page.locator("#versprechen");
  const child = section.getByText("Es hat wieder Freude am Lernen.");
  const parents = section.getByText(/mit Ihrem Kind auf Augenhöhe/);
  await expect(child).toBeVisible();
  await expect(parents).toBeHidden();
  await section.getByRole("tab", { name: "Sie als Eltern" }).click();
  await expect(parents).toBeVisible();
  await expect(child).toBeHidden();
  await section.getByRole("tab", { name: "Sie als Eltern" }).press("ArrowLeft");
  await expect(child).toBeVisible();
});

test("a parent's voice follows and leads to the assessment", async ({
  page,
}) => {
  for (const [path, id] of [
    ["/familien", "versprechen"],
    ["/familien/angebote", "angebote"],
    ["/familien/ansatz", "ansatz"],
  ] as const) {
    await page.goto(path);
    const bar = page.locator("[data-proof-bar]");
    await page.evaluate((target) => {
      document
        .getElementById(target)!
        .scrollIntoView({ behavior: "instant", block: "center" });
    }, id);
    await expect(bar).toHaveCSS("opacity", "1");
    await expect(bar).toContainText(proof.voices[id].quote);
    // Never under the WhatsApp button
    const barBox = (await bar.boundingBox())!;
    const whatsapp = (await page.locator("[data-whatsapp]").boundingBox())!;
    expect(
      barBox.x + barBox.width <= whatsapp.x ||
        barBox.y + barBox.height <= whatsapp.y,
    ).toBe(true);
  }

  await page.locator("[data-proof-bar]").click();
  await expect(page).toHaveURL(/\/familien\/eltern-check$/);
  await expect(page.locator("#standortbestimmung")).toBeInViewport();
});

test("every voice is a literal part of a real review", () => {
  const originals = [...reviews.strip.items, ...reviews.spotlight.items];
  for (const { quote } of Object.values(proof.voices)) {
    expect(
      originals.some((review) => review.quote.includes(quote)),
      quote,
    ).toBe(true);
  }
});
