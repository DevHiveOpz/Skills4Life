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
  const offers = page.locator("#angebote");
  await offers.getByRole("tab", { name: /Gymi/ }).click();
  await offers.getByRole("link", { name: "zu Skills Tuning Gymi" }).click();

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

test("offers: stations and swiping stay in step", async ({ page }) => {
  await page.goto("/familien");
  const offers = page.locator("#angebote");
  await offers.scrollIntoViewIfNeeded();
  const tab = (name: RegExp) => offers.getByRole("tab", { name });
  const card = (name: string) => offers.getByRole("tabpanel", { name });

  await expect(card("Primar")).toBeInViewport({ ratio: 0.5 });
  for (const [name, title] of [
    [/Lehre/, "Mit Ruhe und Vertrauen zum Abschluss."],
    [/Sek/, "Ihr Kind glaubt wieder an sich und bleibt dran."],
    [/Gymi/, "Ihr Kind geht mit Vertrauen statt Angst in die Prüfung."],
    [/Primar/, "Ihr Kind geht mit Selbstvertrauen in die Sek."],
  ] as const) {
    await tab(name).click();
    await expect(tab(name)).toHaveAttribute("aria-selected", "true");
    const heading = offers.getByRole("heading", { name: title });
    await expect(heading).toBeInViewport({ ratio: 1 });
    // Only the visible card can be used
    await expect(offers.locator("[role=tabpanel]:not([inert])")).toHaveCount(1);
  }

  // Swipe one card further
  const track = offers.getByRole("tabpanel").first().locator("..");
  await track.evaluate((element) => {
    element.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
    element.scrollBy({ left: element.clientWidth, behavior: "smooth" });
  });
  await expect(tab(/Sek/)).toHaveAttribute("aria-selected", "true");

  // Arrow keys
  await tab(/Sek/).press("ArrowRight");
  await expect(tab(/Gymi/)).toBeFocused();
  await expect(tab(/Gymi/)).toHaveAttribute("aria-selected", "true");
});

test("packages: the switch adds services step by step", async ({ page }) => {
  await page.goto("/familien");
  const section = page.locator("#pakete");
  const missing = section.getByText("(nicht enthalten)");

  // Starts with the recommendation
  await expect(section.getByRole("tab", { name: "Plus" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  const height = () =>
    section.evaluate((element) => Math.round(element.clientHeight));
  const before = await height();
  for (const [level, count] of [
    ["Focus", 6],
    ["Plus", 3],
    ["Pro", 0],
    ["Focus", 6],
  ] as const) {
    await section.getByRole("tab", { name: level }).click();
    await expect(missing).toHaveCount(count);
    await expect(
      section.getByRole("heading", { name: `Next Level ${level}` }),
    ).toBeVisible();
    expect(await height(), "nothing below jumps").toBe(before);
  }
});

test("questions: topics, opening and closing", async ({ page }) => {
  await page.goto("/familien");
  const faq = page.locator("#fragen");
  const question = faq.getByText("Ist Skills Tuning Nachhilfe?");
  const answer = faq.getByText("Wir machen die Stärke stark.");
  await expect(question).toBeHidden();
  await faq.getByRole("tab", { name: "Nachhilfe und Fächer" }).click();
  await expect(answer).toBeHidden();
  await question.click();
  await expect(answer).toBeVisible();
  await question.click();
  await expect(answer).toBeHidden();
});

test("search engines find the words parents look for", async ({ request }) => {
  const html = await (await request.get("/familien")).text();
  for (const word of [
    "Nachhilfe in Mathe",
    "Gymivorbereitung in Zürich",
    "Lerncoaching",
    "Lernbegleitung",
    "Prüfungsangst",
    "Lehrabschlussprüfung",
    "FAQPage",
  ]) {
    expect(html).toContain(word);
  }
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
