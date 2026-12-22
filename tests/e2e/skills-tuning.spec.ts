import { expect, test } from "@playwright/test";
import { offerNames, seasonalNote } from "../../src/content/skills-tuning";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem("s4l-consent-analytics", "denied"),
  );
});

// Decision by Diego, 21 December 2026: booking comes after the Eltern-Check
test("an offer leads to the Eltern-Check", async ({ page }) => {
  await page.goto("/familien/angebote");
  const offers = page.locator("#angebote");
  await offers.getByRole("tab", { name: /Gymi/ }).click();
  await offers.getByRole("link", { name: "zu Skills Tuning Gymi" }).click();
  await expect(page).toHaveURL(/\/familien\/eltern-check$/);
  await expect(page.locator("#standortbestimmung")).toBeVisible();
});

test("offers: stations and swiping stay in step", async ({ page }) => {
  await page.goto("/familien/angebote");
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
  await page.goto("/familien/angebote");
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
  await page.goto("/familien/fragen");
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
  const html = await (await request.get("/familien/fragen")).text();
  for (const word of [
    "Nachhilfe in Mathe",
    "Gymivorbereitung in Zürich",
    "Lerncoaching",
    "Lernbegleitung",
    "Prüfungsangst",
    "Lehrabschlussprüfung",
  ]) {
    expect(html).toContain(word);
  }
});

// Decision by Diego, December 2026 (CLAUDE.md 10)
test("no prices, internal words or «du» to parents on the pages", async ({
  page,
}) => {
  for (const path of [
    "/",
    "/familien",
    "/familien/so-funktionierts",
    "/familien/angebote",
    "/familien/ansatz",
    "/familien/ueber-uns",
    "/familien/fragen",
    "/familien/eltern-check",
  ]) {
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
