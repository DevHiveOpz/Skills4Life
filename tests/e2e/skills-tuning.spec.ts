import { expect, test } from "@playwright/test";
import { offerNames, seasonalNote } from "../../src/content/skills-tuning";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem("s4l-consent-analytics", "denied"),
  );
});

test("an offer is selected in the booking form after a click", async ({
  page,
}) => {
  await page.route("**/api/calendar/available-slots**", (route) =>
    route.fulfill({
      json: {
        slots: [
          {
            start: "2030-01-02T07:00:00.000Z",
            end: "2030-01-02T08:30:00.000Z",
            time: "08:00",
          },
        ],
      },
    }),
  );
  let sent: Record<string, string> = {};
  await page.route("**/api/calendar/book", (route) => {
    sent = route.request().postDataJSON();
    return route.fulfill({ json: { success: true } });
  });

  await page.goto("/familien");
  await page
    .locator("#angebote")
    .getByRole("link", { name: "zu Skills Tuning Gymi" })
    .click();

  const booking = page.locator("#booking");
  await expect(booking).toBeInViewport();
  await booking.getByRole("button", { name: "Nächster Monat" }).click();
  await booking
    .locator("button:enabled")
    .filter({ hasText: /^(2|3)$/ })
    .first()
    .click();
  await booking.getByRole("button", { name: "08:00" }).click();
  await expect(booking.getByLabel(/Um welchen Schritt/)).toHaveValue(
    "Skills Tuning Gymi",
  );

  await booking.getByLabel(/^Name/).fill("Test");
  await booking.getByLabel(/^E-Mail/).fill("test@example.com");
  await booking.getByLabel(/^Telefon/).fill("0781234567");
  await booking.getByRole("button", { name: "Erstgespräch buchen" }).click();
  await expect(booking.getByText("Ihr Termin ist gebucht")).toBeVisible();
  expect(sent.offer).toBe("Skills Tuning Gymi");
});

test("questions open and close", async ({ page }) => {
  await page.goto("/familien");
  const faq = page.locator("#fragen");
  const answer = faq.getByText("Wir machen die Stärke stark.");
  await expect(answer).toBeHidden();
  await faq.getByText("Ist das Nachhilfe?").click();
  await expect(answer).toBeVisible();
  await faq.getByText("Ist das Nachhilfe?").click();
  await expect(answer).toBeHidden();
});

// Decision by Diego, December 2026 (CLAUDE.md 10)
test("no prices, internal words or «du» to parents on the pages", async ({
  page,
}) => {
  for (const path of ["/", "/familien"]) {
    await page.goto(path);
    const text = await page.locator("body").evaluate((body) => {
      // Reviews are quotes and stay as they were written
      body
        .querySelectorAll("#bewertungen, #stimmen, script, style")
        .forEach((element) => element.remove());
      return body.textContent ?? "";
    });
    expect(text).not.toMatch(/CHF|Franken|Semester|Scorecard|Kompass/);
    expect(text).not.toMatch(/\b([Dd]ein(e|en|em|er|es)?|[Dd]ich|[Dd]ir)\b/);
  }
});

test("the season decides which note is shown", () => {
  expect(seasonalNote(12)).toContain("Zwischenzeugnis");
  expect(seasonalNote(3)).toBeUndefined();
  expect(seasonalNote(9)).toContain("Gymiprüfung");
  expect(seasonalNote(11)).toContain("Lehrabschluss");
  expect(offerNames).toHaveLength(4);
});
